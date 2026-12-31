/**
 * ZAS Library Data, Accounts, Book Search API & Google Drive Service
 * ------------------------------------------------------------------
 * Standard script (not type="module") so Local Preview Mode works cleanly
 * on both http://localhost and file://. When Firebase credentials are set
 * in config.js, Firebase v10 modular ESM is loaded dynamically.
 */

(function () {
    'use strict';

    const STORAGE_KEYS = {
        books: 'zas_demo_books',
        deletedStaticBooks: 'zas_demo_deleted_static_books',
        reviews: 'zas_demo_reviews',
        deletedStaticReviews: 'zas_demo_deleted_static_reviews',
        suggestions: 'zas_demo_suggestions',
        users: 'zas_demo_users',
        adminSession: 'zas_demo_admin_session',
        homepageOrder: 'zas_demo_homepage_order',
        continueReading: 'zas_continue_reading',
        visitorFallback: 'zas_visitor_count_fallback',
        activityLogs: 'zas_demo_activity_logs'
    };

    const HISTORICAL_VISITOR_BASE = 142;
    const HISTORICAL_WEEK_KEY = '2026-W53';
    const HISTORICAL_WEEK_BASE = 23;
    const VISIT_SESSION_KEY = 'zas_visit_counted';
    const MAX_ACTIVITY_LOGS = 300;

    const FIREBASE_VERSION = '10.14.1';

    function normalizeTitle(title) {
        return String(title || '')
            .toLowerCase()
            .replace(/[^a-z0-9]+/g, ' ')
            .trim();
    }

    function normalizeEmail(email) {
        return String(email || '').trim().toLowerCase();
    }

    function getAdminEmails() {
        const list = (window.ZAS_CONFIG && Array.isArray(window.ZAS_CONFIG.adminEmails))
            ? window.ZAS_CONFIG.adminEmails
            : [];
        return list.map(normalizeEmail).filter(Boolean);
    }

    function isAdminEmail(email) {
        const norm = normalizeEmail(email);
        return Boolean(norm && getAdminEmails().includes(norm));
    }

    function getStaticBooks() {
        if (typeof books !== 'undefined' && Array.isArray(books)) {
            return books;
        }
        return [];
    }

    function getStaticReviews() {
        if (typeof initialReviews !== 'undefined' && Array.isArray(initialReviews)) {
            return initialReviews;
        }
        return [];
    }

    function safeJsonParse(raw, fallback) {
        try {
            const parsed = JSON.parse(raw);
            return parsed ?? fallback;
        } catch {
            return fallback;
        }
    }

    function readLocal(key, fallback) {
        try {
            const raw = window.localStorage.getItem(key);
            if (raw === null) return fallback;
            return safeJsonParse(raw, fallback);
        } catch {
            return fallback;
        }
    }

    function writeLocal(key, value) {
        try {
            window.localStorage.setItem(key, JSON.stringify(value));
            return true;
        } catch {
            return false;
        }
    }

    function createId(prefix) {
        if (window.crypto && typeof window.crypto.randomUUID === 'function') {
            return `${prefix}-${window.crypto.randomUUID()}`;
        }
        return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
    }

    function isValidHttpUrl(url) {
        if (!url || typeof url !== 'string') return false;
        try {
            const parsed = new URL(url.trim());
            return parsed.protocol === 'https:' || parsed.protocol === 'http:';
        } catch {
            return false;
        }
    }

    function sanitizeCoverUrl(url) {
        const trimmed = String(url || '').trim();
        if (!trimmed) return '';
        if (/^images\/[^<>"]+$/i.test(trimmed)) return trimmed;
        if (isValidHttpUrl(trimmed)) {
            return trimmed.replace(/^http:\/\//i, 'https://');
        }
        return '';
    }

    function toTimestampMs(value) {
        if (!value) return 0;
        if (typeof value === 'number') return value;
        if (typeof value === 'string') {
            const parsed = Date.parse(value);
            return Number.isNaN(parsed) ? 0 : parsed;
        }
        if (typeof value.toMillis === 'function') return value.toMillis();
        if (typeof value.seconds === 'number') return value.seconds * 1000;
        return 0;
    }

    function findCoverForBook(bookTitle, bookList) {
        const target = normalizeTitle(bookTitle);
        if (!target) return '';
        const list = bookList || getStaticBooks();
        const exact = list.find((b) => normalizeTitle(b.title) === target);
        if (exact && exact.coverImage) return exact.coverImage;
        const partial = list.find((b) => {
            const norm = normalizeTitle(b.title);
            return norm && (norm.includes(target) || target.includes(norm));
        });
        if (partial && partial.coverImage) return partial.coverImage;

        // Also match covers already used in existing student reviews
        const reviewList = getStaticReviews();
        const exactReview = reviewList.find((r) => normalizeTitle(r.bookTitle) === target && r.coverImage);
        return exactReview ? exactReview.coverImage : '';
    }

    // =========================================================================
    // Shared Book Search API (Google Books + automatic Open Library fallback)
    // =========================================================================
    function filterNoisySubjects(subjects) {
        if (!Array.isArray(subjects)) return '';
        const noise = /(nyt:|translations? into|reading level|large type|accessible book|protected daisy|lending library|in library|open_syllabus|bestseller|fiction,\s*general)/i;
        const clean = subjects
            .map((s) => String(s || '').trim())
            .filter((s) => s && s.length <= 28 && !noise.test(s) && !s.includes('/'));
        return [...new Set(clean)].slice(0, 3).join(', ');
    }

    async function fetchWithTimeout(url, timeoutMs) {
        if (typeof AbortController === 'undefined') {
            return fetch(url);
        }
        const controller = new AbortController();
        const timer = setTimeout(() => controller.abort(), timeoutMs);
        try {
            return await fetch(url, { signal: controller.signal });
        } finally {
            clearTimeout(timer);
        }
    }

    async function fetchGoogleBooks(query, maxResults) {
        const url = `https://www.googleapis.com/books/v1/volumes?q=${encodeURIComponent(query)}&maxResults=${maxResults}`;
        const res = await fetchWithTimeout(url, 3500);
        if (!res.ok) throw new Error(`Google Books HTTP ${res.status}`);
        const data = await res.json();
        const items = Array.isArray(data.items) ? data.items : [];
        return items.map((item) => {
            const info = item.volumeInfo || {};
            const rawThumb = (info.imageLinks && (info.imageLinks.thumbnail || info.imageLinks.smallThumbnail)) || '';
            const coverImage = rawThumb
                ? rawThumb.replace(/^http:\/\//i, 'https://').replace(/&edge=curl/gi, '')
                : '';
            return {
                title: info.title || 'Untitled',
                author: Array.isArray(info.authors) ? info.authors.join(', ') : 'Unknown',
                genre: Array.isArray(info.categories) ? info.categories.join(', ') : '',
                description: info.description || '',
                coverImage,
                detailsUrl: info.infoLink || info.canonicalVolumeLink || '',
                year: info.publishedDate ? String(info.publishedDate).slice(0, 4) : ''
            };
        });
    }

    async function fetchOpenLibrary(query, maxResults) {
        const fields = 'key,title,author_name,cover_i,first_publish_year,subject,first_sentence,editions,editions.key,editions.title,editions.language';
        const url = `https://openlibrary.org/search.json?q=${encodeURIComponent(query)}&language=eng&fields=${fields}&limit=${maxResults}`;
        const res = await fetchWithTimeout(url, 6000);
        if (!res.ok) throw new Error(`Open Library HTTP ${res.status}`);
        const data = await res.json();
        const docs = Array.isArray(data.docs) ? data.docs : [];
        return docs.map((doc) => {
            const coverImage = doc.cover_i
                ? `https://covers.openlibrary.org/b/id/${doc.cover_i}-M.jpg`
                : '';
            const editionDocs = (doc.editions && Array.isArray(doc.editions.docs)) ? doc.editions.docs : [];
            const engEdition = editionDocs.find((ed) => {
                if (!ed || !/^\/books\/OL\d+M$/i.test(ed.key || '')) return false;
                if (Array.isArray(ed.language) && ed.language.length > 0) {
                    return ed.language.includes('eng');
                }
                return true;
            });
            const detailsUrl = engEdition
                ? `https://openlibrary.org${engEdition.key}`
                : `https://openlibrary.org/search?q=${encodeURIComponent(doc.title || query)}&language=eng`;
            return {
                title: doc.title || 'Untitled',
                author: Array.isArray(doc.author_name) ? doc.author_name.slice(0, 2).join(', ') : 'Unknown',
                genre: filterNoisySubjects(doc.subject),
                description: doc.first_sentence
                    ? (Array.isArray(doc.first_sentence) ? doc.first_sentence[0] : String(doc.first_sentence))
                    : '',
                coverImage,
                detailsUrl,
                year: doc.first_publish_year ? String(doc.first_publish_year) : ''
            };
        });
    }

    const ZASBooksAPI = {
        async searchBooks(query, options = {}) {
            const cleanQuery = String(query || '').trim();
            const maxResults = Math.min(12, Math.max(1, Number(options.maxResults) || 6));
            if (!cleanQuery) return { source: 'none', results: [] };

            try {
                const googleResults = await fetchGoogleBooks(cleanQuery, maxResults);
                if (googleResults.length > 0) {
                    return { source: 'Google Books', results: googleResults };
                }
            } catch (err) {
                console.warn('Google Books unavailable, falling back to Open Library:', err.message);
            }

            const openLibraryResults = await fetchOpenLibrary(cleanQuery, maxResults);
            return { source: 'Open Library', results: openLibraryResults };
        }
    };

    // =========================================================================
    // Google Drive & PDF URL Helpers
    // =========================================================================
    const ZASDrive = {
        extractDriveFileId(url) {
            if (!url || typeof url !== 'string') return null;
            const trimmed = url.trim();
            if (!trimmed) return null;

            const filePathMatch = trimmed.match(/drive\.google\.com\/file\/d\/([a-zA-Z0-9_-]{10,})/);
            if (filePathMatch) return filePathMatch[1];

            const queryIdMatch = trimmed.match(/drive\.google\.com\/(?:uc|open|thumbnail|file\/u\/\d+\/uc)[^#]*[?&]id=([a-zA-Z0-9_-]{10,})/);
            if (queryIdMatch) return queryIdMatch[1];

            const genericIdMatch = trimmed.match(/[?&]id=([a-zA-Z0-9_-]{20,})/);
            if (genericIdMatch && trimmed.includes('google.com')) return genericIdMatch[1];

            return null;
        },

        getPreviewUrl(url, page) {
            if (!url || typeof url !== 'string') return '';
            const trimmed = url.trim();
            if (!trimmed) return '';
            const fileId = this.extractDriveFileId(trimmed);
            const numericPage = Math.floor(Number(page) || 0);
            const hash = numericPage > 1 ? `#page=${numericPage}` : '';
            if (fileId) {
                return `https://drive.google.com/file/d/${fileId}/preview${hash}`;
            }
            if (!isValidHttpUrl(trimmed)) return '';
            const base = trimmed.split('#')[0];
            return `${base}${hash}`;
        },

        getDownloadUrl(url) {
            if (!url || typeof url !== 'string') return '';
            const trimmed = url.trim();
            if (!trimmed) return '';
            const fileId = this.extractDriveFileId(trimmed);
            if (fileId) {
                return `https://drive.google.com/uc?export=download&id=${fileId}`;
            }
            return isValidHttpUrl(trimmed) ? trimmed : '';
        },

        getOpenUrl(url) {
            if (!url || typeof url !== 'string') return '';
            const trimmed = url.trim();
            if (!trimmed) return '';
            const fileId = this.extractDriveFileId(trimmed);
            if (fileId) {
                return `https://drive.google.com/file/d/${fileId}/view`;
            }
            return isValidHttpUrl(trimmed) ? trimmed : '';
        },

        getDirectPdfStreamUrl(url) {
            if (!url || typeof url !== 'string') return '';
            const trimmed = url.trim();
            if (!trimmed) return '';
            const fileId = this.extractDriveFileId(trimmed);
            if (fileId) {
                const apiKey = window.ZAS_CONFIG
                    && window.ZAS_CONFIG.firebase
                    && String(window.ZAS_CONFIG.firebase.apiKey || '').trim();
                if (apiKey) {
                    return `https://www.googleapis.com/drive/v3/files/${encodeURIComponent(fileId)}?alt=media&key=${encodeURIComponent(apiKey)}`;
                }
                return `https://drive.usercontent.google.com/download?id=${fileId}&export=download&confirm=t`;
            }
            return isValidHttpUrl(trimmed) ? trimmed : '';
        },

        isReadable(url) {
            return Boolean(this.getPreviewUrl(url));
        }
    };

    // =========================================================================
    // Firebase Lazy Loader
    // =========================================================================
    let firebaseBundlePromise = null;
    let currentAuthState = {
        authenticated: false,
        uid: '',
        email: '',
        name: '',
        grade: '',
        isAdmin: false,
        isDemo: true
    };

    function isLiveFirebase() {
        const cfg = window.ZAS_CONFIG && window.ZAS_CONFIG.firebase;
        return Boolean(cfg && String(cfg.apiKey || '').trim() && String(cfg.projectId || '').trim());
    }

    async function getFirebase() {
        if (!isLiveFirebase()) return null;
        if (!firebaseBundlePromise) {
            firebaseBundlePromise = (async () => {
                const base = `https://www.gstatic.com/firebasejs/${FIREBASE_VERSION}`;
                const [appMod, authMod, fsMod] = await Promise.all([
                    import(`${base}/firebase-app.js`),
                    import(`${base}/firebase-auth.js`),
                    import(`${base}/firebase-firestore.js`)
                ]);
                const app = appMod.getApps().length > 0
                    ? appMod.getApp()
                    : appMod.initializeApp(window.ZAS_CONFIG.firebase);
                const auth = authMod.getAuth(app);
                const db = fsMod.getFirestore(app);
                return { app, auth, db, authMod, fsMod };
            })();
        }
        return firebaseBundlePromise;
    }

    const demoAuthListeners = new Set();

    function getDemoAuthState() {
        const session = readLocal(STORAGE_KEYS.adminSession, null);
        if (session && session.authenticated && session.email) {
            const email = normalizeEmail(session.email);
            const state = {
                authenticated: true,
                uid: session.uid || `demo-${email}`,
                email,
                name: session.name || email.split('@')[0],
                grade: session.grade || '',
                isAdmin: isAdminEmail(email),
                isDemo: true
            };
            currentAuthState = state;
            return state;
        }
        currentAuthState = {
            authenticated: false,
            uid: '',
            email: '',
            name: '',
            grade: '',
            isAdmin: false,
            isDemo: true
        };
        return currentAuthState;
    }

    function notifyDemoAuthListeners() {
        const state = getDemoAuthState();
        demoAuthListeners.forEach((cb) => {
            try {
                cb(state);
            } catch (err) {
                console.error('Auth listener error:', err);
            }
        });
    }

    function applyCustomOrderWithinGroup(group, rankMap) {
        if (rankMap.size === 0) return group;
        const ordered = [];
        const unranked = [];
        group.forEach((book) => {
            const key = normalizeTitle(book.title);
            if (rankMap.has(key)) {
                ordered.push({ book, rank: rankMap.get(key) });
            } else {
                unranked.push(book);
            }
        });
        ordered.sort((a, b) => a.rank - b.rank);
        return [...ordered.map((x) => x.book), ...unranked];
    }

    function mergeBooksList(dynamicBooks, deletedStaticKeys, customOrder) {
        const deletedSet = new Set((deletedStaticKeys || []).map(normalizeTitle));

        // Keep newest dynamic entry per normalized title, tracking stable index
        const dynamicByTitle = new Map();
        dynamicBooks
            .map((item, rawIdx) => ({
                ...item,
                source: 'dynamic',
                createdAtMs: toTimestampMs(item.createdAt),
                pdfAddedAtMs: toTimestampMs(item.pdfAddedAt),
                _rawIdx: rawIdx
            }))
            .sort((a, b) => (b.createdAtMs - a.createdAtMs) || (b._rawIdx - a._rawIdx))
            .forEach((book) => {
                const key = normalizeTitle(book.title);
                if (key && !dynamicByTitle.has(key)) {
                    dynamicByTitle.set(key, book);
                }
            });

        const basePdf = [];
        const newlyAddedPdf = [];
        const baseNonPdf = [];
        const newlyAddedNonPdf = [];
        const consumedDynamic = new Set();

        const staticList = getStaticBooks();
        staticList.forEach((item, index) => {
            const key = normalizeTitle(item.title);
            if (!key || deletedSet.has(key)) return;
            const staticHadPdf = ZASDrive.isReadable(item.downloadUrl);

            if (dynamicByTitle.has(key)) {
                const override = dynamicByTitle.get(key);
                const nowHasPdf = ZASDrive.isReadable(override.downloadUrl);
                const overrideUrl = String(override.detailsUrl || '').trim();
                const staticUrl = String(item.detailsUrl || '').trim();
                const staticIsBetter = /^https?:\/\/(en\.wikipedia\.org\/wiki\/|openlibrary\.org\/books\/)/i.test(staticUrl);
                const overrideNeedsUpgrade = !overrideUrl || /openlibrary\.org\/works\//i.test(overrideUrl);
                const entry = {
                    ...override,
                    detailsUrl: (overrideNeedsUpgrade && staticIsBetter) ? staticUrl : (overrideUrl || staticUrl),
                    source: 'dynamic',
                    isStaticOverride: true
                };
                delete entry._rawIdx;

                if (nowHasPdf) {
                    if (staticHadPdf) {
                        basePdf.push(entry);
                    } else {
                        // Existing non-PDF book that just received a PDF -> goes to END of PDFs
                        newlyAddedPdf.push(entry);
                    }
                } else {
                    baseNonPdf.push(entry);
                }
                consumedDynamic.add(key);
            } else {
                const entry = {
                    ...item,
                    id: `static-book-${index + 1}`,
                    source: 'static',
                    isStaticOverride: false,
                    createdAtMs: 0,
                    pdfAddedAtMs: 0
                };
                if (staticHadPdf) {
                    basePdf.push(entry);
                } else {
                    baseNonPdf.push(entry);
                }
            }
        });

        // Handle genuinely brand-new dashboard-added books
        dynamicByTitle.forEach((book, key) => {
            if (consumedDynamic.has(key)) return;
            const entry = {
                ...book,
                source: 'dynamic',
                isStaticOverride: false
            };
            delete entry._rawIdx;
            if (ZASDrive.isReadable(entry.downloadUrl)) {
                newlyAddedPdf.push(entry);
            } else {
                newlyAddedNonPdf.push(entry);
            }
        });

        // Oldest -> newest so the MOST RECENTLY added PDF is ALWAYS the very last PDF book
        const sortChronological = (a, b) => {
            const aTime = a.pdfAddedAtMs || a.createdAtMs || 0;
            const bTime = b.pdfAddedAtMs || b.createdAtMs || 0;
            return aTime - bTime;
        };
        newlyAddedPdf.sort(sortChronological);
        newlyAddedNonPdf.sort((a, b) => (a.createdAtMs || 0) - (b.createdAtMs || 0));

        const pdfGroup = [...basePdf, ...newlyAddedPdf];
        const nonPdfGroup = [...baseNonPdf, ...newlyAddedNonPdf];

        const rankMap = new Map();
        (Array.isArray(customOrder) ? customOrder : []).forEach((title) => {
            const key = normalizeTitle(title);
            if (key && !rankMap.has(key)) {
                rankMap.set(key, rankMap.size);
            }
        });

        // Single unified listing: all PDF books first, then all non-PDF books
        return [
            ...applyCustomOrderWithinGroup(pdfGroup, rankMap),
            ...applyCustomOrderWithinGroup(nonPdfGroup, rankMap)
        ];
    }

    function mergeReviewsList(dynamicReviews, deletedStaticIds) {
        const deletedSet = new Set(deletedStaticIds || []);
        const normalizedDynamic = dynamicReviews
            .map((item) => ({
                ...item,
                source: 'dynamic',
                createdAtMs: toTimestampMs(item.createdAt)
            }))
            .sort((a, b) => b.createdAtMs - a.createdAtMs);

        const staticList = getStaticReviews()
            .filter((item) => !deletedSet.has(item.id))
            .map((item) => ({
                ...item,
                source: 'static',
                createdAtMs: 0
            }));

        return [...normalizedDynamic, ...staticList];
    }

    async function getFirestoreDeletedStatic(fb) {
        try {
            const ref = fb.fsMod.doc(fb.db, 'settings', 'deleted_static');
            const snap = await fb.fsMod.getDoc(ref);
            if (!snap.exists()) return { books: [], reviews: [] };
            const data = snap.data() || {};
            return {
                books: Array.isArray(data.books) ? data.books : [],
                reviews: Array.isArray(data.reviews) ? data.reviews : []
            };
        } catch {
            return { books: [], reviews: [] };
        }
    }

    async function addFirestoreDeletedStatic(fb, field, value) {
        const ref = fb.fsMod.doc(fb.db, 'settings', 'deleted_static');
        await fb.fsMod.setDoc(
            ref,
            { [field]: fb.fsMod.arrayUnion(value) },
            { merge: true }
        );
    }

    async function getFirestoreHomepageOrder(fb) {
        try {
            const ref = fb.fsMod.doc(fb.db, 'settings', 'homepage_order');
            const snap = await fb.fsMod.getDoc(ref);
            if (!snap.exists()) return [];
            const data = snap.data() || {};
            return Array.isArray(data.order) ? data.order : [];
        } catch {
            return [];
        }
    }

    async function saveFirestoreHomepageOrder(fb, order) {
        const ref = fb.fsMod.doc(fb.db, 'settings', 'homepage_order');
        await fb.fsMod.setDoc(ref, {
            order,
            updatedAt: fb.fsMod.serverTimestamp()
        });
    }

    async function checkFirebaseIsAdmin(fb) {
        try {
            // Only accounts permitted by Firestore Security Rules can read `suggestions`
            const q = fb.fsMod.query(fb.fsMod.collection(fb.db, 'suggestions'), fb.fsMod.limit(1));
            await fb.fsMod.getDocs(q);
            return true;
        } catch {
            return false;
        }
    }

    async function buildFirebaseAuthState(fb, user) {
        if (!user) {
            return {
                authenticated: false,
                uid: '',
                email: '',
                name: '',
                grade: '',
                isAdmin: false,
                isDemo: false
            };
        }
        let profile = {};
        const [profileRes, isAdmin] = await Promise.all([
            fb.fsMod.getDoc(fb.fsMod.doc(fb.db, 'users', user.uid)).catch(() => null),
            checkFirebaseIsAdmin(fb)
        ]);
        if (profileRes && profileRes.exists()) {
            profile = profileRes.data() || {};
        }
        const email = normalizeEmail(user.email);
        return {
            authenticated: true,
            uid: user.uid,
            email,
            name: profile.name || user.displayName || email.split('@')[0],
            grade: profile.grade || '',
            isAdmin,
            isDemo: false
        };
    }

    function mergeContinueLists(cloudList, localList) {
        const byKey = new Map();
        const ingest = (list) => {
            if (!Array.isArray(list)) return;
            list.forEach((item) => {
                if (!item || !item.title) return;
                const key = normalizeTitle(item.title);
                if (!key) return;
                const entry = {
                    key,
                    title: String(item.title).trim(),
                    author: String(item.author || '').trim(),
                    coverImage: sanitizeCoverUrl(item.coverImage),
                    downloadUrl: isValidHttpUrl(item.downloadUrl) ? String(item.downloadUrl).trim() : '',
                    detailsUrl: isValidHttpUrl(item.detailsUrl) ? String(item.detailsUrl).trim() : '',
                    page: Math.max(1, Math.floor(Number(item.page) || 1)),
                    updatedAt: Number(item.updatedAt) || 0
                };
                const existing = byKey.get(key);
                if (!existing || entry.updatedAt >= existing.updatedAt) {
                    byKey.set(key, entry);
                }
            });
        };
        ingest(localList);
        ingest(cloudList);
        return [...byKey.values()]
            .sort((a, b) => (b.updatedAt || 0) - (a.updatedAt || 0))
            .slice(0, 12);
    }

    function readSessionFlag(key) {
        try {
            return window.sessionStorage && window.sessionStorage.getItem(key) === '1';
        } catch {
            return false;
        }
    }

    function writeSessionFlag(key) {
        try {
            if (window.sessionStorage) window.sessionStorage.setItem(key, '1');
        } catch {
            // Ignore storage errors
        }
    }

    function getIsoWeekKey(dateInput) {
        const src = dateInput instanceof Date ? dateInput : new Date(dateInput || Date.now());
        const d = new Date(Date.UTC(src.getUTCFullYear(), src.getUTCMonth(), src.getUTCDate()));
        const dayNum = d.getUTCDay() || 7;
        d.setUTCDate(d.getUTCDate() + 4 - dayNum);
        const yearStart = new Date(Date.UTC(d.getUTCFullYear(), 0, 1));
        const weekNo = Math.ceil((((d - yearStart) / 86400000) + 1) / 7);
        return `${d.getUTCFullYear()}-W${String(weekNo).padStart(2, '0')}`;
    }

    function getActorInfo() {
        const user = isLiveFirebase() ? currentAuthState : getDemoAuthState();
        return {
            actorEmail: (user && user.email) ? user.email : 'unknown',
            actorName: (user && user.name) ? user.name : ((user && user.email) ? user.email.split('@')[0] : 'Admin')
        };
    }

    // =========================================================================
    // Public Data API
    // =========================================================================
    const ZASData = {
        normalizeTitle,
        findCoverForBook,
        isLiveFirebase,
        isAdminEmail,

        getMode() {
            return isLiveFirebase() ? 'firebase' : 'demo';
        },

        getCurrentUser() {
            return isLiveFirebase() ? currentAuthState : getDemoAuthState();
        },

        // ---------- Custom Homepage Book Order ----------
        async getHomepageOrder() {
            if (isLiveFirebase()) {
                try {
                    const fb = await getFirebase();
                    return await getFirestoreHomepageOrder(fb);
                } catch (err) {
                    console.warn('Could not load homepage order:', err);
                    return [];
                }
            }
            const stored = readLocal(STORAGE_KEYS.homepageOrder, []);
            return Array.isArray(stored) ? stored : [];
        },

        async setHomepageOrder(titles, options = {}) {
            const seen = new Set();
            const clean = [];
            (Array.isArray(titles) ? titles : []).forEach((t) => {
                const trimmed = String(t || '').trim();
                const key = normalizeTitle(trimmed);
                if (!trimmed || !key || seen.has(key)) return;
                seen.add(key);
                clean.push(trimmed);
            });

            if (isLiveFirebase()) {
                const fb = await getFirebase();
                await saveFirestoreHomepageOrder(fb, clean);
            } else {
                writeLocal(STORAGE_KEYS.homepageOrder, clean);
            }
            if (!options.silentLog) {
                await this.logActivity({
                    action: 'homepage_order_updated',
                    targetTitle: 'Homepage Book Order',
                    details: clean.length > 0 ? `Updated custom order (${clean.length} books)` : 'Reset to default catalogue order'
                });
            }
            return clean;
        },

        // ---------- Books ----------
        async getBooks() {
            if (isLiveFirebase()) {
                try {
                    const fb = await getFirebase();
                    const [snap, deleted, customOrder] = await Promise.all([
                        fb.fsMod.getDocs(fb.fsMod.collection(fb.db, 'books')),
                        getFirestoreDeletedStatic(fb),
                        getFirestoreHomepageOrder(fb)
                    ]);
                    const dynamicBooks = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
                    return mergeBooksList(dynamicBooks, deleted.books, customOrder);
                } catch (err) {
                    console.warn('Falling back to static books:', err);
                    return mergeBooksList([], [], []);
                }
            }
            const dynamicBooks = readLocal(STORAGE_KEYS.books, []);
            const deletedStatic = readLocal(STORAGE_KEYS.deletedStaticBooks, []);
            const customOrder = readLocal(STORAGE_KEYS.homepageOrder, []);
            return mergeBooksList(dynamicBooks, deletedStatic, customOrder);
        },

        async addBook(bookObj, options = {}) {
            const cleanDownload = isValidHttpUrl(bookObj.downloadUrl) ? String(bookObj.downloadUrl).trim() : '';
            const nowMs = Date.now();
            const record = {
                title: String(bookObj.title || '').trim(),
                author: String(bookObj.author || 'Unknown').trim() || 'Unknown',
                genre: String(bookObj.genre || 'Fiction').trim() || 'Fiction',
                description: String(bookObj.description || '').trim(),
                coverImage: sanitizeCoverUrl(bookObj.coverImage),
                detailsUrl: isValidHttpUrl(bookObj.detailsUrl) ? String(bookObj.detailsUrl).trim() : '',
                downloadUrl: cleanDownload,
                pdfAddedAt: ZASDrive.isReadable(cleanDownload) ? nowMs : 0,
                createdAt: new Date(nowMs).toISOString()
            };

            if (!record.title) throw new Error('Book title is required.');

            let saved;
            if (isLiveFirebase()) {
                const fb = await getFirebase();
                const ref = await fb.fsMod.addDoc(fb.fsMod.collection(fb.db, 'books'), {
                    ...record,
                    createdAt: fb.fsMod.serverTimestamp()
                });
                saved = { id: ref.id, ...record, source: 'dynamic', createdAtMs: nowMs, pdfAddedAtMs: record.pdfAddedAt };
            } else {
                const existing = readLocal(STORAGE_KEYS.books, []);
                const entry = { id: createId('book'), ...record };
                existing.unshift(entry);
                writeLocal(STORAGE_KEYS.books, existing);
                saved = { ...entry, source: 'dynamic', createdAtMs: nowMs, pdfAddedAtMs: record.pdfAddedAt };
            }

            if (!options.silentLog) {
                await this.logActivity({
                    action: 'book_added',
                    targetTitle: record.title,
                    details: ZASDrive.isReadable(cleanDownload)
                        ? `Added by ${record.author} with PDF link`
                        : `Added by ${record.author} (physical copy)`
                });
            }
            return saved;
        },

        async updateBook(id, updates) {
            const cleanDownload = isValidHttpUrl(updates.downloadUrl) ? String(updates.downloadUrl).trim() : '';
            const nowHasPdf = ZASDrive.isReadable(cleanDownload);
            const cleanUpdates = {
                title: String(updates.title || '').trim(),
                author: String(updates.author || 'Unknown').trim() || 'Unknown',
                genre: String(updates.genre || 'Fiction').trim() || 'Fiction',
                description: String(updates.description || '').trim(),
                coverImage: sanitizeCoverUrl(updates.coverImage),
                detailsUrl: isValidHttpUrl(updates.detailsUrl) ? String(updates.detailsUrl).trim() : '',
                downloadUrl: cleanDownload
            };
            if (!cleanUpdates.title) throw new Error('Book title is required.');

            // Determine whether this book previously had a PDF
            let previouslyHadPdf = false;
            if (String(id).startsWith('static-book-')) {
                const staticIdx = Number(String(id).replace('static-book-', '')) - 1;
                const staticBook = getStaticBooks()[staticIdx];
                previouslyHadPdf = Boolean(staticBook && ZASDrive.isReadable(staticBook.downloadUrl));
            } else if (!isLiveFirebase()) {
                const localMatch = readLocal(STORAGE_KEYS.books, []).find((b) => b.id === id);
                previouslyHadPdf = Boolean(localMatch && ZASDrive.isReadable(localMatch.downloadUrl));
            }

            const justAddedPdf = nowHasPdf && !previouslyHadPdf;
            if (justAddedPdf) {
                // Remove from saved custom order so the newly PDF'd book automatically
                // lands as the VERY LAST PDF book right before the non-PDF books.
                try {
                    const savedOrder = await this.getHomepageOrder();
                    if (savedOrder.length > 0) {
                        const targetKey = normalizeTitle(cleanUpdates.title);
                        const filtered = savedOrder.filter((t) => normalizeTitle(t) !== targetKey);
                        if (filtered.length !== savedOrder.length) {
                            await this.setHomepageOrder(filtered, { silentLog: true });
                        }
                    }
                } catch {
                    // Best-effort cleanup
                }
            }

            if (String(id).startsWith('static-book-')) {
                const saved = await this.addBook(cleanUpdates, { silentLog: true });
                await this.logActivity({
                    action: justAddedPdf ? 'pdf_added' : 'book_updated',
                    targetTitle: cleanUpdates.title,
                    details: justAddedPdf ? 'Attached PDF link to existing book' : 'Updated book details'
                });
                return saved;
            }

            if (isLiveFirebase()) {
                const fb = await getFirebase();
                const docRef = fb.fsMod.doc(fb.db, 'books', id);
                const snap = await fb.fsMod.getDoc(docRef);
                const prevData = snap.exists() ? snap.data() || {} : {};
                const prevHad = ZASDrive.isReadable(prevData.downloadUrl);
                const liveJustAddedPdf = nowHasPdf && !prevHad;
                if (liveJustAddedPdf) {
                    cleanUpdates.pdfAddedAt = Date.now();
                    try {
                        const savedOrder = await this.getHomepageOrder();
                        if (savedOrder.length > 0) {
                            const targetKey = normalizeTitle(cleanUpdates.title);
                            const filtered = savedOrder.filter((t) => normalizeTitle(t) !== targetKey);
                            if (filtered.length !== savedOrder.length) {
                                await this.setHomepageOrder(filtered, { silentLog: true });
                            }
                        }
                    } catch {
                        // Best-effort cleanup
                    }
                }
                await fb.fsMod.updateDoc(docRef, cleanUpdates);
                await this.logActivity({
                    action: liveJustAddedPdf ? 'pdf_added' : 'book_updated',
                    targetTitle: cleanUpdates.title,
                    details: liveJustAddedPdf ? 'Attached PDF link to existing book' : 'Updated book details'
                });
                return { id, ...cleanUpdates, source: 'dynamic' };
            }

            const existing = readLocal(STORAGE_KEYS.books, []);
            const idx = existing.findIndex((b) => b.id === id);
            if (idx === -1) throw new Error('Book not found.');
            if (justAddedPdf) {
                cleanUpdates.pdfAddedAt = Date.now();
            }
            existing[idx] = { ...existing[idx], ...cleanUpdates };
            writeLocal(STORAGE_KEYS.books, existing);
            await this.logActivity({
                action: justAddedPdf ? 'pdf_added' : 'book_updated',
                targetTitle: cleanUpdates.title,
                details: justAddedPdf ? 'Attached PDF link to existing book' : 'Updated book details'
            });
            return { ...existing[idx], source: 'dynamic' };
        },

        async deleteBook(id, bookTitle) {
            const isStatic = String(id).startsWith('static-book-');

            if (isLiveFirebase()) {
                const fb = await getFirebase();
                if (isStatic) {
                    await addFirestoreDeletedStatic(fb, 'books', normalizeTitle(bookTitle));
                } else {
                    await fb.fsMod.deleteDoc(fb.fsMod.doc(fb.db, 'books', id));
                }
            } else if (isStatic) {
                const deleted = readLocal(STORAGE_KEYS.deletedStaticBooks, []);
                const norm = normalizeTitle(bookTitle);
                if (norm && !deleted.includes(norm)) {
                    deleted.push(norm);
                    writeLocal(STORAGE_KEYS.deletedStaticBooks, deleted);
                }
            } else {
                const existing = readLocal(STORAGE_KEYS.books, []);
                writeLocal(STORAGE_KEYS.books, existing.filter((b) => b.id !== id));
            }

            await this.logActivity({
                action: 'book_deleted',
                targetTitle: bookTitle || id,
                details: isStatic ? 'Removed archive book from catalogue' : 'Deleted dashboard book'
            });
            return true;
        },

        // ---------- Reviews ----------
        async getApprovedReviews() {
            if (isLiveFirebase()) {
                try {
                    const fb = await getFirebase();
                    const q = fb.fsMod.query(
                        fb.fsMod.collection(fb.db, 'reviews'),
                        fb.fsMod.where('status', '==', 'approved')
                    );
                    const [snap, deleted] = await Promise.all([
                        fb.fsMod.getDocs(q),
                        getFirestoreDeletedStatic(fb)
                    ]);
                    const dynamicApproved = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
                    return mergeReviewsList(dynamicApproved, deleted.reviews);
                } catch (err) {
                    console.warn('Falling back to static reviews:', err);
                    return mergeReviewsList([], []);
                }
            }
            const dynamic = readLocal(STORAGE_KEYS.reviews, []).filter((r) => r.status === 'approved');
            const deletedStatic = readLocal(STORAGE_KEYS.deletedStaticReviews, []);
            return mergeReviewsList(dynamic, deletedStatic);
        },

        async getUserReviews(user) {
            const active = user || this.getCurrentUser();
            if (!active || !active.authenticated) return [];

            if (isLiveFirebase()) {
                try {
                    const fb = await getFirebase();
                    const q = fb.fsMod.query(
                        fb.fsMod.collection(fb.db, 'reviews'),
                        fb.fsMod.where('userId', '==', active.uid)
                    );
                    const snap = await fb.fsMod.getDocs(q);
                    return snap.docs
                        .map((d) => ({ id: d.id, ...d.data(), createdAtMs: toTimestampMs(d.data().createdAt) }))
                        .sort((a, b) => b.createdAtMs - a.createdAtMs);
                } catch (err) {
                    console.warn('Could not load user reviews:', err);
                    return [];
                }
            }

            const email = normalizeEmail(active.email);
            return readLocal(STORAGE_KEYS.reviews, [])
                .filter((r) => (r.userId && r.userId === active.uid) || (email && normalizeEmail(r.userEmail) === email))
                .map((r) => ({ ...r, createdAtMs: toTimestampMs(r.createdAt) }))
                .sort((a, b) => b.createdAtMs - a.createdAtMs);
        },

        async getAllReviews() {
            let dynamic = [];
            let deletedStatic = [];

            if (isLiveFirebase()) {
                const fb = await getFirebase();
                const [snap, deleted] = await Promise.all([
                    fb.fsMod.getDocs(fb.fsMod.collection(fb.db, 'reviews')),
                    getFirestoreDeletedStatic(fb)
                ]);
                dynamic = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
                deletedStatic = deleted.reviews;
            } else {
                dynamic = readLocal(STORAGE_KEYS.reviews, []);
                deletedStatic = readLocal(STORAGE_KEYS.deletedStaticReviews, []);
            }

            const sortNewest = (a, b) => toTimestampMs(b.createdAt) - toTimestampMs(a.createdAt);
            const pending = dynamic
                .filter((r) => r.status === 'pending')
                .map((r) => ({ ...r, source: 'dynamic', createdAtMs: toTimestampMs(r.createdAt) }))
                .sort(sortNewest);
            const rejected = dynamic
                .filter((r) => r.status === 'rejected')
                .map((r) => ({ ...r, source: 'dynamic', createdAtMs: toTimestampMs(r.createdAt) }))
                .sort(sortNewest);
            const approvedDynamic = dynamic.filter((r) => r.status === 'approved');
            const approved = mergeReviewsList(approvedDynamic, deletedStatic);

            return { pending, approved, rejected };
        },

        async submitReview({ bookTitle, bookAuthor, coverImage, rating, studentName, grade, quote }) {
            const cleanTitle = String(bookTitle || '').trim();
            const cleanName = String(studentName || '').trim();
            const cleanGrade = String(grade || '').trim();
            const cleanQuote = String(quote || '').trim();
            const numericRating = Math.min(5, Math.max(1, Number(rating) || 5));

            if (!cleanTitle || !cleanName || !cleanQuote) {
                throw new Error('Please fill in the book title, your name, and your review.');
            }
            if (cleanQuote.length < 20) {
                throw new Error('Please write at least 20 characters for your review.');
            }

            const allBooks = await this.getBooks().catch(() => getStaticBooks());
            const autoCover = sanitizeCoverUrl(coverImage) || findCoverForBook(cleanTitle, allBooks);
            const year = new Date().getFullYear();
            const displayStudent = cleanGrade
                ? `${cleanName} – ${cleanGrade} (${year})`
                : `${cleanName} (${year})`;

            const user = this.getCurrentUser();

            const record = {
                bookTitle: cleanTitle,
                bookAuthor: String(bookAuthor || '').trim(),
                coverImage: autoCover,
                rating: numericRating,
                studentName: displayStudent,
                icon: cleanGrade.toLowerCase().includes('graduate') ? 'graduate' : 'book',
                quote: cleanQuote,
                userId: user && user.authenticated ? user.uid : null,
                userEmail: user && user.authenticated ? user.email : null,
                status: 'pending',
                createdAt: new Date().toISOString()
            };

            if (isLiveFirebase()) {
                const fb = await getFirebase();
                const ref = await fb.fsMod.addDoc(fb.fsMod.collection(fb.db, 'reviews'), {
                    ...record,
                    createdAt: fb.fsMod.serverTimestamp()
                });
                return { id: ref.id, ...record, source: 'dynamic' };
            }

            const existing = readLocal(STORAGE_KEYS.reviews, []);
            const entry = { id: createId('review'), ...record };
            existing.unshift(entry);
            writeLocal(STORAGE_KEYS.reviews, existing);
            return { ...entry, source: 'dynamic' };
        },

        async updateReview(id, updates) {
            const cleanUpdates = {
                bookTitle: String(updates.bookTitle || '').trim(),
                coverImage: sanitizeCoverUrl(updates.coverImage),
                rating: Math.min(5, Math.max(1, Number(updates.rating) || 5)),
                studentName: String(updates.studentName || '').trim(),
                quote: String(updates.quote || '').trim()
            };
            if (!cleanUpdates.bookTitle || !cleanUpdates.studentName || !cleanUpdates.quote) {
                throw new Error('Book title, student name, and review text are required.');
            }

            let result;
            if (String(id).startsWith('static-')) {
                const newEntry = {
                    ...cleanUpdates,
                    icon: updates.icon === 'graduate' ? 'graduate' : 'book',
                    status: updates.status || 'approved',
                    createdAt: new Date().toISOString()
                };
                if (isLiveFirebase()) {
                    const fb = await getFirebase();
                    const ref = await fb.fsMod.addDoc(fb.fsMod.collection(fb.db, 'reviews'), {
                        ...newEntry,
                        createdAt: fb.fsMod.serverTimestamp()
                    });
                    await addFirestoreDeletedStatic(fb, 'reviews', id);
                    result = { id: ref.id, ...newEntry, source: 'dynamic' };
                } else {
                    const existing = readLocal(STORAGE_KEYS.reviews, []);
                    const entry = { id: createId('review'), ...newEntry };
                    existing.unshift(entry);
                    writeLocal(STORAGE_KEYS.reviews, existing);
                    const deleted = readLocal(STORAGE_KEYS.deletedStaticReviews, []);
                    if (!deleted.includes(id)) {
                        deleted.push(id);
                        writeLocal(STORAGE_KEYS.deletedStaticReviews, deleted);
                    }
                    result = { ...entry, source: 'dynamic' };
                }
            } else if (isLiveFirebase()) {
                const fb = await getFirebase();
                await fb.fsMod.updateDoc(fb.fsMod.doc(fb.db, 'reviews', id), cleanUpdates);
                result = { id, ...cleanUpdates };
            } else {
                const existing = readLocal(STORAGE_KEYS.reviews, []);
                const idx = existing.findIndex((r) => r.id === id);
                if (idx === -1) throw new Error('Review not found.');
                existing[idx] = { ...existing[idx], ...cleanUpdates };
                writeLocal(STORAGE_KEYS.reviews, existing);
                result = existing[idx];
            }

            await this.logActivity({
                action: 'review_updated',
                targetTitle: cleanUpdates.bookTitle,
                details: `Edited review by ${cleanUpdates.studentName}`
            });
            return result;
        },

        async setReviewStatus(id, status, meta = {}) {
            if (!['pending', 'approved', 'rejected'].includes(status)) {
                throw new Error('Invalid review status.');
            }

            const actor = getActorInfo();
            const nowIso = new Date().toISOString();
            let targetTitle = meta.bookTitle || '';
            let studentName = meta.studentName || '';

            if (String(id).startsWith('static-')) {
                if (status === 'approved') return true;
                const staticReview = getStaticReviews().find((r) => r.id === id);
                if (!staticReview) return false;
                targetTitle = targetTitle || staticReview.bookTitle;
                studentName = studentName || staticReview.studentName;
                const migrated = {
                    bookTitle: staticReview.bookTitle,
                    coverImage: staticReview.coverImage,
                    rating: staticReview.rating,
                    studentName: staticReview.studentName,
                    icon: staticReview.icon || 'book',
                    quote: staticReview.quote,
                    status,
                    moderatedBy: actor.actorEmail,
                    moderatedAt: nowIso,
                    createdAt: nowIso
                };
                if (isLiveFirebase()) {
                    const fb = await getFirebase();
                    await fb.fsMod.addDoc(fb.fsMod.collection(fb.db, 'reviews'), {
                        ...migrated,
                        moderatedAt: fb.fsMod.serverTimestamp(),
                        createdAt: fb.fsMod.serverTimestamp()
                    });
                    await addFirestoreDeletedStatic(fb, 'reviews', id);
                } else {
                    const existing = readLocal(STORAGE_KEYS.reviews, []);
                    existing.unshift({ id: createId('review'), ...migrated });
                    writeLocal(STORAGE_KEYS.reviews, existing);
                    const deleted = readLocal(STORAGE_KEYS.deletedStaticReviews, []);
                    if (!deleted.includes(id)) {
                        deleted.push(id);
                        writeLocal(STORAGE_KEYS.deletedStaticReviews, deleted);
                    }
                }
            } else if (isLiveFirebase()) {
                const fb = await getFirebase();
                await fb.fsMod.updateDoc(fb.fsMod.doc(fb.db, 'reviews', id), {
                    status,
                    moderatedBy: actor.actorEmail,
                    moderatedAt: fb.fsMod.serverTimestamp()
                });
            } else {
                const existing = readLocal(STORAGE_KEYS.reviews, []);
                const idx = existing.findIndex((r) => r.id === id);
                if (idx === -1) throw new Error('Review not found.');
                existing[idx].status = status;
                existing[idx].moderatedBy = actor.actorEmail;
                existing[idx].moderatedAt = nowIso;
                targetTitle = targetTitle || existing[idx].bookTitle || '';
                studentName = studentName || existing[idx].studentName || '';
                writeLocal(STORAGE_KEYS.reviews, existing);
            }

            const actionMap = {
                approved: 'review_approved',
                rejected: 'review_rejected',
                pending: 'review_pending'
            };
            const verbMap = {
                approved: 'Approved & published',
                rejected: 'Rejected',
                pending: 'Moved back to pending'
            };
            await this.logActivity({
                action: actionMap[status],
                targetTitle: targetTitle || id,
                details: studentName ? `${verbMap[status]} review by ${studentName}` : verbMap[status]
            });
            return true;
        },

        async deleteReview(id, meta = {}) {
            if (isLiveFirebase()) {
                const fb = await getFirebase();
                if (String(id).startsWith('static-')) {
                    await addFirestoreDeletedStatic(fb, 'reviews', id);
                } else {
                    await fb.fsMod.deleteDoc(fb.fsMod.doc(fb.db, 'reviews', id));
                }
            } else if (String(id).startsWith('static-')) {
                const deleted = readLocal(STORAGE_KEYS.deletedStaticReviews, []);
                if (!deleted.includes(id)) {
                    deleted.push(id);
                    writeLocal(STORAGE_KEYS.deletedStaticReviews, deleted);
                }
            } else {
                const existing = readLocal(STORAGE_KEYS.reviews, []);
                writeLocal(STORAGE_KEYS.reviews, existing.filter((r) => r.id !== id));
            }

            await this.logActivity({
                action: 'review_deleted',
                targetTitle: meta.bookTitle || id,
                details: meta.studentName ? `Deleted review by ${meta.studentName}` : 'Deleted review'
            });
            return true;
        },

        // ---------- Book Suggestions ----------
        async submitSuggestion({ title, author, studentName, notes }) {
            const cleanTitle = String(title || '').trim();
            if (!cleanTitle) throw new Error('Please enter the book title.');

            const record = {
                title: cleanTitle,
                author: String(author || '').trim(),
                studentName: String(studentName || '').trim(),
                notes: String(notes || '').trim(),
                status: 'pending',
                createdAt: new Date().toISOString()
            };

            if (isLiveFirebase()) {
                const fb = await getFirebase();
                const ref = await fb.fsMod.addDoc(fb.fsMod.collection(fb.db, 'suggestions'), {
                    ...record,
                    createdAt: fb.fsMod.serverTimestamp()
                });
                return { id: ref.id, ...record };
            }

            const existing = readLocal(STORAGE_KEYS.suggestions, []);
            const entry = { id: createId('suggestion'), ...record };
            existing.unshift(entry);
            writeLocal(STORAGE_KEYS.suggestions, existing);
            return entry;
        },

        async getSuggestions() {
            let list = [];
            if (isLiveFirebase()) {
                const fb = await getFirebase();
                const snap = await fb.fsMod.getDocs(fb.fsMod.collection(fb.db, 'suggestions'));
                list = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
            } else {
                list = readLocal(STORAGE_KEYS.suggestions, []);
            }
            return list
                .map((s) => ({ ...s, createdAtMs: toTimestampMs(s.createdAt) }))
                .sort((a, b) => b.createdAtMs - a.createdAtMs);
        },

        async setSuggestionStatus(id, status, meta = {}) {
            if (!['pending', 'added', 'dismissed'].includes(status)) {
                throw new Error('Invalid suggestion status.');
            }
            let targetTitle = meta.title || '';
            if (isLiveFirebase()) {
                const fb = await getFirebase();
                await fb.fsMod.updateDoc(fb.fsMod.doc(fb.db, 'suggestions', id), { status });
            } else {
                const existing = readLocal(STORAGE_KEYS.suggestions, []);
                const idx = existing.findIndex((s) => s.id === id);
                if (idx === -1) throw new Error('Suggestion not found.');
                existing[idx].status = status;
                targetTitle = targetTitle || existing[idx].title || '';
                writeLocal(STORAGE_KEYS.suggestions, existing);
            }
            await this.logActivity({
                action: `suggestion_${status}`,
                targetTitle: targetTitle || id,
                details: status === 'added'
                    ? 'Marked suggestion as added to library'
                    : (status === 'dismissed' ? 'Dismissed book suggestion' : 'Restored suggestion to pending')
            });
            return true;
        },

        async deleteSuggestion(id, meta = {}) {
            let targetTitle = meta.title || '';
            if (isLiveFirebase()) {
                const fb = await getFirebase();
                await fb.fsMod.deleteDoc(fb.fsMod.doc(fb.db, 'suggestions', id));
            } else {
                const existing = readLocal(STORAGE_KEYS.suggestions, []);
                const found = existing.find((s) => s.id === id);
                if (found && !targetTitle) targetTitle = found.title || '';
                writeLocal(STORAGE_KEYS.suggestions, existing.filter((s) => s.id !== id));
            }
            await this.logActivity({
                action: 'suggestion_deleted',
                targetTitle: targetTitle || id,
                details: 'Deleted book suggestion'
            });
            return true;
        },

        // ---------- Admin Activity Logs & Pending Counts ----------
        async logActivity({ action, targetTitle, details } = {}) {
            try {
                const actor = getActorInfo();
                const entry = {
                    action: String(action || 'action').trim(),
                    targetTitle: String(targetTitle || '').trim(),
                    details: String(details || '').trim(),
                    actorEmail: actor.actorEmail,
                    actorName: actor.actorName,
                    createdAt: new Date().toISOString()
                };

                if (isLiveFirebase()) {
                    const fb = await getFirebase();
                    await fb.fsMod.addDoc(fb.fsMod.collection(fb.db, 'activity_logs'), {
                        ...entry,
                        createdAt: fb.fsMod.serverTimestamp()
                    });
                    return entry;
                }

                const existing = readLocal(STORAGE_KEYS.activityLogs, []);
                const localEntry = { id: createId('log'), ...entry };
                existing.unshift(localEntry);
                writeLocal(STORAGE_KEYS.activityLogs, existing.slice(0, MAX_ACTIVITY_LOGS));
                return localEntry;
            } catch (err) {
                console.warn('Activity log write skipped:', err.message);
                return null;
            }
        },

        async getActivityLogs() {
            let list = [];
            if (isLiveFirebase()) {
                try {
                    const fb = await getFirebase();
                    const snap = await fb.fsMod.getDocs(fb.fsMod.collection(fb.db, 'activity_logs'));
                    list = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
                } catch (err) {
                    console.warn('Could not load activity logs:', err.message);
                    return [];
                }
            } else {
                list = readLocal(STORAGE_KEYS.activityLogs, []);
            }
            return list
                .map((entry) => ({ ...entry, createdAtMs: toTimestampMs(entry.createdAt) }))
                .sort((a, b) => b.createdAtMs - a.createdAtMs)
                .slice(0, MAX_ACTIVITY_LOGS);
        },

        async getPendingCounts() {
            if (isLiveFirebase()) {
                try {
                    const fb = await getFirebase();
                    const revQ = fb.fsMod.query(
                        fb.fsMod.collection(fb.db, 'reviews'),
                        fb.fsMod.where('status', '==', 'pending')
                    );
                    const sugQ = fb.fsMod.query(
                        fb.fsMod.collection(fb.db, 'suggestions'),
                        fb.fsMod.where('status', '==', 'pending')
                    );
                    const [revSnap, sugSnap] = await Promise.all([
                        fb.fsMod.getDocs(revQ),
                        fb.fsMod.getDocs(sugQ)
                    ]);
                    const pendingReviews = revSnap.size;
                    const pendingSuggestions = sugSnap.size;
                    return {
                        pendingReviews,
                        pendingSuggestions,
                        total: pendingReviews + pendingSuggestions
                    };
                } catch {
                    return { pendingReviews: 0, pendingSuggestions: 0, total: 0 };
                }
            }

            const pendingReviews = readLocal(STORAGE_KEYS.reviews, []).filter((r) => r.status === 'pending').length;
            const pendingSuggestions = readLocal(STORAGE_KEYS.suggestions, []).filter((s) => s.status === 'pending').length;
            return {
                pendingReviews,
                pendingSuggestions,
                total: pendingReviews + pendingSuggestions
            };
        },

        // ---------- Accounts & Auth ----------
        async signUp({ name, grade, email, password }) {
            const cleanName = String(name || '').trim();
            const cleanGrade = String(grade || '').trim();
            const cleanEmail = normalizeEmail(email);
            const cleanPassword = String(password || '');

            if (!cleanName) throw new Error('Please enter your full name.');
            if (!cleanEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
                throw new Error('Please enter a valid email address.');
            }
            if (cleanPassword.length < 6) {
                throw new Error('Password must be at least 6 characters.');
            }

            if (isLiveFirebase()) {
                const fb = await getFirebase();
                const cred = await fb.authMod.createUserWithEmailAndPassword(fb.auth, cleanEmail, cleanPassword);
                if (typeof fb.authMod.updateProfile === 'function') {
                    await fb.authMod.updateProfile(cred.user, { displayName: cleanName });
                }
                await fb.fsMod.setDoc(fb.fsMod.doc(fb.db, 'users', cred.user.uid), {
                    name: cleanName,
                    grade: cleanGrade,
                    email: cleanEmail,
                    createdAt: fb.fsMod.serverTimestamp()
                });
                currentAuthState = {
                    authenticated: true,
                    uid: cred.user.uid,
                    email: cleanEmail,
                    name: cleanName,
                    grade: cleanGrade,
                    isAdmin: await checkFirebaseIsAdmin(fb),
                    isDemo: false
                };
                return currentAuthState;
            }

            const users = readLocal(STORAGE_KEYS.users, []);
            if (users.some((u) => normalizeEmail(u.email) === cleanEmail)) {
                throw new Error('An account with this email already exists. Try signing in instead.');
            }

            const uid = createId('user');
            const newUser = {
                uid,
                name: cleanName,
                grade: cleanGrade,
                email: cleanEmail,
                password: cleanPassword,
                createdAt: new Date().toISOString()
            };
            users.push(newUser);
            writeLocal(STORAGE_KEYS.users, users);

            const session = {
                authenticated: true,
                uid,
                email: cleanEmail,
                name: cleanName,
                grade: cleanGrade,
                isAdmin: isAdminEmail(cleanEmail),
                isDemo: true
            };
            writeLocal(STORAGE_KEYS.adminSession, session);
            notifyDemoAuthListeners();
            return session;
        },

        async signIn(email, password) {
            const cleanEmail = normalizeEmail(email);
            const cleanPassword = String(password || '');
            if (!cleanEmail) throw new Error('Please enter your email address.');

            if (isLiveFirebase()) {
                const fb = await getFirebase();
                const cred = await fb.authMod.signInWithEmailAndPassword(fb.auth, cleanEmail, cleanPassword);
                currentAuthState = await buildFirebaseAuthState(fb, cred.user);
                return currentAuthState;
            }

            const users = readLocal(STORAGE_KEYS.users, []);
            const found = users.find((u) => normalizeEmail(u.email) === cleanEmail);

            if (found) {
                if (found.password !== cleanPassword) {
                    throw new Error('Incorrect password. Please try again.');
                }
                const session = {
                    authenticated: true,
                    uid: found.uid,
                    email: cleanEmail,
                    name: found.name,
                    grade: found.grade || '',
                    isAdmin: isAdminEmail(cleanEmail),
                    isDemo: true
                };
                writeLocal(STORAGE_KEYS.adminSession, session);
                notifyDemoAuthListeners();
                return session;
            }

            // Local Preview convenience: allow configured admin emails to enter without pre-registering
            if (isAdminEmail(cleanEmail)) {
                const session = {
                    authenticated: true,
                    uid: `demo-admin-${cleanEmail}`,
                    email: cleanEmail,
                    name: cleanEmail.split('@')[0],
                    grade: 'Admin',
                    isAdmin: true,
                    isDemo: true
                };
                writeLocal(STORAGE_KEYS.adminSession, session);
                notifyDemoAuthListeners();
                return session;
            }

            throw new Error('No account found for that email. Click "Create Account" to sign up!');
        },

        async signOut() {
            if (isLiveFirebase()) {
                const fb = await getFirebase();
                await fb.authMod.signOut(fb.auth);
                return;
            }
            writeLocal(STORAGE_KEYS.adminSession, null);
            notifyDemoAuthListeners();
        },

        onAuthChange(callback) {
            if (isLiveFirebase()) {
                let unsubscribe = () => {};
                let cancelled = false;
                getFirebase()
                    .then((fb) => {
                        if (cancelled) return;
                        unsubscribe = fb.authMod.onAuthStateChanged(fb.auth, async (user) => {
                            currentAuthState = await buildFirebaseAuthState(fb, user);
                            callback(currentAuthState);
                        });
                    })
                    .catch((err) => {
                        console.error('Firebase auth init error:', err);
                        callback({
                            authenticated: false,
                            uid: '',
                            email: '',
                            name: '',
                            grade: '',
                            isAdmin: false,
                            isDemo: false,
                            error: err
                        });
                    });
                return () => {
                    cancelled = true;
                    unsubscribe();
                };
            }

            demoAuthListeners.add(callback);
            callback(getDemoAuthState());
            return () => demoAuthListeners.delete(callback);
        },

        // ---------- Online Bookmarks / Continue Reading ----------
        async getContinueReading(user) {
            const active = user || this.getCurrentUser();
            const localList = mergeContinueLists([], readLocal(STORAGE_KEYS.continueReading, []));

            if (isLiveFirebase() && active && active.authenticated && active.uid) {
                try {
                    const fb = await getFirebase();
                    const ref = fb.fsMod.doc(fb.db, 'users', active.uid);
                    const snap = await fb.fsMod.getDoc(ref);
                    const cloudList = snap.exists() && Array.isArray(snap.data()?.continueReading)
                        ? snap.data().continueReading
                        : [];
                    const merged = mergeContinueLists(cloudList, localList);
                    writeLocal(STORAGE_KEYS.continueReading, merged);

                    // Sync back if local guest items were added or newer
                    const cloudSig = JSON.stringify(mergeContinueLists(cloudList, []).map((i) => `${i.key}:${i.page}:${i.updatedAt}`));
                    const mergedSig = JSON.stringify(merged.map((i) => `${i.key}:${i.page}:${i.updatedAt}`));
                    if (cloudSig !== mergedSig) {
                        await fb.fsMod.setDoc(ref, { continueReading: merged }, { merge: true });
                    }
                    return merged;
                } catch (err) {
                    console.warn('Could not sync Continue Reading from cloud:', err);
                }
            }
            return localList;
        },

        async saveReadingProgress(book, page, user) {
            if (!book || !book.title) return [];
            const active = user || this.getCurrentUser();
            const cleanPage = Math.max(1, Math.min(9999, Math.floor(Number(page) || 1)));
            const entry = {
                key: normalizeTitle(book.title),
                title: String(book.title).trim(),
                author: String(book.author || '').trim(),
                coverImage: sanitizeCoverUrl(book.coverImage),
                downloadUrl: isValidHttpUrl(book.downloadUrl) ? String(book.downloadUrl).trim() : '',
                detailsUrl: isValidHttpUrl(book.detailsUrl) ? String(book.detailsUrl).trim() : '',
                page: cleanPage,
                updatedAt: Date.now()
            };

            const current = readLocal(STORAGE_KEYS.continueReading, []);
            const nextList = mergeContinueLists([entry], current);
            writeLocal(STORAGE_KEYS.continueReading, nextList);

            if (isLiveFirebase() && active && active.authenticated && active.uid) {
                try {
                    const fb = await getFirebase();
                    await fb.fsMod.setDoc(
                        fb.fsMod.doc(fb.db, 'users', active.uid),
                        { continueReading: nextList },
                        { merge: true }
                    );
                } catch (err) {
                    console.warn('Could not save Continue Reading to cloud:', err);
                }
            }
            return nextList;
        },

        async removeContinueReading(bookTitle, user) {
            const active = user || this.getCurrentUser();
            const targetKey = normalizeTitle(bookTitle);
            const current = readLocal(STORAGE_KEYS.continueReading, []);
            const nextList = current.filter((item) => normalizeTitle(item.title) !== targetKey);
            writeLocal(STORAGE_KEYS.continueReading, nextList);

            if (isLiveFirebase() && active && active.authenticated && active.uid) {
                try {
                    const fb = await getFirebase();
                    await fb.fsMod.setDoc(
                        fb.fsMod.doc(fb.db, 'users', active.uid),
                        { continueReading: nextList },
                        { merge: true }
                    );
                } catch (err) {
                    console.warn('Could not remove Continue Reading from cloud:', err);
                }
            }
            return nextList;
        },

        // ---------- Native Visitor Counter (continues from Elfsight 142 total / 23 week 2026-W53) ----------
        getIsoWeekKey,

        async trackAndGetVisitors(dateOverride) {
            const alreadyCounted = readSessionFlag(VISIT_SESSION_KEY);
            const weekKey = getIsoWeekKey(dateOverride || new Date());
            const weekBase = weekKey === HISTORICAL_WEEK_KEY ? HISTORICAL_WEEK_BASE : 0;

            if (isLiveFirebase()) {
                try {
                    const fb = await getFirebase();
                    const ref = fb.fsMod.doc(fb.db, 'stats', 'visitors');
                    const snap = await fb.fsMod.getDoc(ref);

                    if (!alreadyCounted) {
                        if (!snap.exists()) {
                            const startCount = HISTORICAL_VISITOR_BASE + 1;
                            const startWeek = weekBase + 1;
                            await fb.fsMod.setDoc(ref, {
                                count: startCount,
                                weekKey,
                                weekCount: startWeek,
                                updatedAt: fb.fsMod.serverTimestamp()
                            });
                            writeSessionFlag(VISIT_SESSION_KEY);
                            writeLocal(STORAGE_KEYS.visitorFallback, { count: startCount, weekKey, weekCount: startWeek });
                            return { count: startCount, weekCount: startWeek, weekKey, base: HISTORICAL_VISITOR_BASE, synced: true };
                        }
                        const data = snap.data() || {};
                        const currentCount = Math.max(HISTORICAL_VISITOR_BASE, Number(data.count) || HISTORICAL_VISITOR_BASE);
                        const sameWeek = data.weekKey === weekKey;
                        const nextCount = currentCount + 1;
                        let nextWeekCount;

                        if (sameWeek) {
                            const currentWeek = Math.max(weekBase, Number(data.weekCount) || weekBase);
                            nextWeekCount = currentWeek + 1;
                            await fb.fsMod.updateDoc(ref, {
                                count: fb.fsMod.increment(1),
                                weekCount: fb.fsMod.increment(1),
                                updatedAt: fb.fsMod.serverTimestamp()
                            });
                        } else {
                            // Week rolled over (or upgrading legacy doc without weekKey)
                            nextWeekCount = weekBase + 1;
                            await fb.fsMod.updateDoc(ref, {
                                count: fb.fsMod.increment(1),
                                weekKey,
                                weekCount: nextWeekCount,
                                updatedAt: fb.fsMod.serverTimestamp()
                            });
                        }
                        writeSessionFlag(VISIT_SESSION_KEY);
                        writeLocal(STORAGE_KEYS.visitorFallback, { count: nextCount, weekKey, weekCount: nextWeekCount });
                        return { count: nextCount, weekCount: nextWeekCount, weekKey, base: HISTORICAL_VISITOR_BASE, synced: true };
                    }

                    const data = snap.exists() ? (snap.data() || {}) : {};
                    const liveCount = Math.max(HISTORICAL_VISITOR_BASE, Number(data.count) || HISTORICAL_VISITOR_BASE);
                    const liveWeekCount = data.weekKey === weekKey
                        ? Math.max(weekBase, Number(data.weekCount) || weekBase)
                        : weekBase;
                    writeLocal(STORAGE_KEYS.visitorFallback, { count: liveCount, weekKey, weekCount: liveWeekCount });
                    return { count: liveCount, weekCount: liveWeekCount, weekKey, base: HISTORICAL_VISITOR_BASE, synced: true };
                } catch (err) {
                    console.warn('Visitor counter cloud fallback:', err.message);
                }
            }

            const rawFallback = readLocal(STORAGE_KEYS.visitorFallback, null);
            let localCount = HISTORICAL_VISITOR_BASE;
            let localWeekCount = weekBase;
            let storedWeekKey = '';

            if (rawFallback && typeof rawFallback === 'object') {
                localCount = Math.max(HISTORICAL_VISITOR_BASE, Number(rawFallback.count) || HISTORICAL_VISITOR_BASE);
                storedWeekKey = String(rawFallback.weekKey || '');
                localWeekCount = storedWeekKey === weekKey
                    ? Math.max(weekBase, Number(rawFallback.weekCount) || weekBase)
                    : weekBase;
            } else if (typeof rawFallback === 'number' && Number.isFinite(rawFallback)) {
                localCount = Math.max(HISTORICAL_VISITOR_BASE, rawFallback);
                localWeekCount = weekBase;
            }

            if (!alreadyCounted) {
                localCount += 1;
                localWeekCount += 1;
                writeLocal(STORAGE_KEYS.visitorFallback, {
                    count: localCount,
                    weekKey,
                    weekCount: localWeekCount
                });
                writeSessionFlag(VISIT_SESSION_KEY);
            }
            return {
                count: localCount,
                weekCount: localWeekCount,
                weekKey,
                base: HISTORICAL_VISITOR_BASE,
                synced: false
            };
        }
    };

    window.ZASBooksAPI = ZASBooksAPI;
    window.ZASDrive = ZASDrive;
    window.ZASData = ZASData;
})();
