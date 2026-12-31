/* ==========================================================================
   ZAS Library Catalogue — Main Client Logic
   Lazy rendering, live search/filters, Drive PDF reader, student accounts,
   hidden admin access, and interactive API book picker for reviews
   ========================================================================== */

(function () {
    'use strict';

    const INITIAL_BOOKS = 16;
    const BOOKS_STEP = 24;
    const INITIAL_REVIEWS = 9;
    const REVIEWS_STEP = 12;
    const RULES_AGREED_KEY = 'zas_rules_agreed_v2';

    const FALLBACK_COVER_SVG = `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(
        `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 300">
            <defs>
                <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stop-color="#1e3a8a"/>
                    <stop offset="100%" stop-color="#0f172a"/>
                </linearGradient>
            </defs>
            <rect width="200" height="300" fill="url(#g)"/>
            <rect x="20" y="20" width="160" height="260" rx="8" fill="none" stroke="rgba(147,197,253,0.4)" stroke-width="2"/>
            <text x="100" y="142" text-anchor="middle" fill="#93c5fd" font-family="Arial, sans-serif" font-size="38">📖</text>
            <text x="100" y="182" text-anchor="middle" fill="#cbd5e1" font-family="Arial, sans-serif" font-size="13" font-weight="bold">ZAS Library</text>
        </svg>`
    )}`;

    const CATEGORY_ALIASES = {
        reference: ['reference', 'education', 'educational', 'academic', 'textbook'],
        self: ['self-help', 'self help', 'self', 'motivation', 'personal development', 'inspirational'],
        ps: ['psychology', 'ps'],
        memoir: ['memoir', 'biography', 'autobiography'],
        mystery: ['mystery', 'thriller'],
        children: ['children', "children's"]
    };

    const state = {
        allBooks: [],
        filteredBooks: [],
        shownBooks: INITIAL_BOOKS,
        allReviews: [],
        filteredReviews: [],
        shownReviews: INITIAL_REVIEWS,
        currentUser: { authenticated: false, isAdmin: false },
        continueReading: [],
        activeReaderBook: null
    };

    let modalManager = null;
    let rulesGateActive = false;

    document.addEventListener('DOMContentLoaded', () => {
        setupMobileNav();
        modalManager = setupModals();
        setupPdfReaderControls();
        setupCatalogueEvents();
        setupReviewEvents();
        setupAccountModal();
        setupReviewBookPicker();
        setupReviewForm();
        setupSuggestForm();

        // Instant first paint from bundled static data
        const staticBooks = (typeof books !== 'undefined' && Array.isArray(books))
            ? books.map((b, i) => ({ ...b, id: `static-book-${i + 1}`, source: 'static', createdAtMs: 0 }))
            : [];
        const staticReviews = (typeof initialReviews !== 'undefined' && Array.isArray(initialReviews))
            ? initialReviews.map((r) => ({ ...r, source: 'static', createdAtMs: 0 }))
            : [];

        state.allBooks = staticBooks;
        state.allReviews = staticReviews;
        updateHeroStats();
        applyBookFilters(true);
        applyReviewFilter(true);

        if (window.ZASData) {
            window.ZASData.onAuthChange(handleAuthChange);
        }

        hydrateLiveData();
        loadContinueReading();
        initVisitorCounter();
        setupFirstVisitRulesGate();
    });

    async function hydrateLiveData() {
        if (!window.ZASData) return;
        try {
            const [mergedBooks, mergedReviews] = await Promise.all([
                window.ZASData.getBooks(),
                window.ZASData.getApprovedReviews()
            ]);
            state.allBooks = mergedBooks;
            state.allReviews = mergedReviews;
            updateHeroStats();
            applyBookFilters(false);
            applyReviewFilter(false);
        } catch (err) {
            console.warn('Could not load dynamic library updates:', err);
        }
    }

    function updateHeroStats() {
        const booksCountEl = document.getElementById('stat-books');
        const ebooksCountEl = document.getElementById('stat-ebooks');
        const reviewsCountEl = document.getElementById('stat-reviews');

        if (booksCountEl) booksCountEl.textContent = String(state.allBooks.length);
        if (ebooksCountEl) {
            const count = state.allBooks.filter((b) => window.ZASDrive && window.ZASDrive.isReadable(b.downloadUrl)).length;
            ebooksCountEl.textContent = String(count);
        }
        if (reviewsCountEl) reviewsCountEl.textContent = String(state.allReviews.length);
    }

    function attachImageFallback(img, src) {
        img.loading = 'lazy';
        img.decoding = 'async';
        img.src = src || FALLBACK_COVER_SVG;
        img.addEventListener('error', () => {
            if (img.src !== FALLBACK_COVER_SVG) {
                img.src = FALLBACK_COVER_SVG;
            }
        }, { once: true });
    }

    // =========================================================================
    // Accounts, Auth State, Secret Admin Dashboard & Pending Notification Badge
    // =========================================================================
    async function refreshAdminNotifications() {
        const navBadge = document.getElementById('nav-admin-badge');
        const profileBadge = document.getElementById('profile-admin-badge-count');
        const adminLink = document.querySelector('#nav-admin-item a.nav-admin-link');

        if (!state.currentUser || !state.currentUser.isAdmin || !window.ZASData || typeof window.ZASData.getPendingCounts !== 'function') {
            if (navBadge) navBadge.hidden = true;
            if (profileBadge) profileBadge.hidden = true;
            return;
        }

        try {
            const counts = await window.ZASData.getPendingCounts();
            const total = Number(counts?.total) || 0;
            const pendingReviews = Number(counts?.pendingReviews) || 0;
            const pendingSuggestions = Number(counts?.pendingSuggestions) || 0;
            const parts = [];
            if (pendingReviews > 0) parts.push(`${pendingReviews} pending ${pendingReviews === 1 ? 'review' : 'reviews'}`);
            if (pendingSuggestions > 0) parts.push(`${pendingSuggestions} ${pendingSuggestions === 1 ? 'suggestion' : 'suggestions'}`);
            const label = total > 0 ? `Admin Dashboard (${parts.join(', ')})` : 'Admin Dashboard';

            [navBadge, profileBadge].forEach((badge) => {
                if (!badge) return;
                badge.textContent = total > 99 ? '99+' : String(total);
                badge.hidden = total === 0;
                badge.title = label;
            });
            if (adminLink) {
                adminLink.title = label;
                adminLink.setAttribute('aria-label', label);
            }
        } catch (err) {
            console.warn('Could not load admin notification counts:', err);
        }
    }

    function handleAuthChange(user) {
        state.currentUser = user || { authenticated: false, isAdmin: false };
        const adminNavItem = document.getElementById('nav-admin-item');
        const accountLabel = document.getElementById('nav-account-label');
        const loggedOut = document.getElementById('account-logged-out');
        const loggedIn = document.getElementById('account-logged-in');
        const reviewAccountHint = document.getElementById('review-account-hint');
        const profileName = document.getElementById('profile-name');
        const profileMeta = document.getElementById('profile-meta');
        const profileAdminBadge = document.getElementById('profile-admin-badge');
        const profileAdminBar = document.getElementById('profile-admin-bar');

        const isAuth = Boolean(state.currentUser.authenticated);
        const isAdmin = Boolean(isAuth && state.currentUser.isAdmin);

        // Secret admin dashboard link only appears for signed-in admins
        if (adminNavItem) adminNavItem.hidden = !isAdmin;

        if (accountLabel) {
            if (isAuth) {
                const firstName = String(state.currentUser.name || state.currentUser.email || 'Account').split(/\s+/)[0];
                accountLabel.textContent = firstName;
            } else {
                accountLabel.textContent = 'Sign In';
            }
        }

        if (reviewAccountHint) reviewAccountHint.hidden = isAuth;

        if (loggedOut && loggedIn) {
            loggedOut.hidden = isAuth;
            loggedIn.hidden = !isAuth;
        }

        if (isAuth) {
            if (profileName) profileName.textContent = state.currentUser.name || state.currentUser.email;
            if (profileMeta) {
                profileMeta.textContent = [state.currentUser.grade, state.currentUser.email].filter(Boolean).join(' • ');
            }
            if (profileAdminBadge) profileAdminBadge.hidden = !isAdmin;
            if (profileAdminBar) profileAdminBar.hidden = !isAdmin;

            // Convenience: pre-fill name & grade inside Write a Review if blank
            const nameInput = document.getElementById('review-student-name');
            const gradeInput = document.getElementById('review-student-grade');
            if (nameInput && !nameInput.value && state.currentUser.name) {
                nameInput.value = state.currentUser.name;
            }
            if (gradeInput && !gradeInput.value && state.currentUser.grade && state.currentUser.grade !== 'Admin') {
                gradeInput.value = state.currentUser.grade;
            }

            renderMyReviews();
        }

        // Sync or switch Continue Reading list when auth state changes
        loadContinueReading();
        refreshAdminNotifications();
    }

    function setupAccountModal() {
        const tabs = [...document.querySelectorAll('[data-auth-tab]')];
        const signInForm = document.getElementById('account-signin-form');
        const signUpForm = document.getElementById('account-signup-form');
        const signInFeedback = document.getElementById('signin-feedback');
        const signUpFeedback = document.getElementById('signup-feedback');
        const signInBtn = document.getElementById('signin-submit-btn');
        const signUpBtn = document.getElementById('signup-submit-btn');
        const signOutBtn = document.getElementById('account-signout-btn');

        if (!signInForm || !signUpForm) return;

        tabs.forEach((tab) => {
            tab.addEventListener('click', () => {
                const mode = tab.dataset.authTab;
                tabs.forEach((t) => {
                    const active = t === tab;
                    t.classList.toggle('active', active);
                    t.setAttribute('aria-selected', String(active));
                });
                signInForm.hidden = mode !== 'signin';
                signUpForm.hidden = mode !== 'signup';
                signInFeedback.hidden = true;
                signUpFeedback.hidden = true;
            });
        });

        signInForm.addEventListener('submit', async (event) => {
            event.preventDefault();
            signInFeedback.hidden = true;
            const email = document.getElementById('signin-email').value.trim();
            const password = document.getElementById('signin-password').value;

            signInBtn.disabled = true;
            signInBtn.innerHTML = '<i class="fas fa-spinner fa-spin" aria-hidden="true"></i> Signing in...';
            try {
                await window.ZASData.signIn(email, password);
                signInForm.reset();
            } catch (err) {
                showFeedback(signInFeedback, 'error', err.message || 'Could not sign in.');
            } finally {
                signInBtn.disabled = false;
                signInBtn.innerHTML = '<i class="fas fa-right-to-bracket" aria-hidden="true"></i> Sign In';
            }
        });

        signUpForm.addEventListener('submit', async (event) => {
            event.preventDefault();
            signUpFeedback.hidden = true;
            const name = document.getElementById('signup-name').value.trim();
            const grade = document.getElementById('signup-grade').value.trim();
            const email = document.getElementById('signup-email').value.trim();
            const password = document.getElementById('signup-password').value;

            signUpBtn.disabled = true;
            signUpBtn.innerHTML = '<i class="fas fa-spinner fa-spin" aria-hidden="true"></i> Creating...';
            try {
                await window.ZASData.signUp({ name, grade, email, password });
                signUpForm.reset();
            } catch (err) {
                showFeedback(signUpFeedback, 'error', err.message || 'Could not create account.');
            } finally {
                signUpBtn.disabled = false;
                signUpBtn.innerHTML = '<i class="fas fa-user-plus" aria-hidden="true"></i> Create Account';
            }
        });

        if (signOutBtn) {
            signOutBtn.addEventListener('click', async () => {
                await window.ZASData.signOut();
            });
        }
    }

    async function renderMyReviews() {
        const container = document.getElementById('my-reviews-list');
        if (!container || !window.ZASData) return;

        container.replaceChildren();
        const loading = document.createElement('p');
        loading.className = 'my-reviews-empty';
        loading.textContent = 'Loading your reviews...';
        container.append(loading);

        const reviews = await window.ZASData.getUserReviews(state.currentUser);
        if (reviews.length === 0) {
            const empty = document.createElement('div');
            empty.className = 'my-reviews-empty';
            empty.textContent = "You haven't logged any reviews yet. Click 'Write a Review' to add your first one!";
            container.replaceChildren(empty);
            return;
        }

        const fragment = document.createDocumentFragment();
        const labelMap = {
            pending: 'Pending Approval',
            approved: 'Published',
            rejected: 'Rejected'
        };

        reviews.forEach((rev) => {
            const item = document.createElement('article');
            item.className = 'my-review-item';

            const img = document.createElement('img');
            img.alt = '';
            attachImageFallback(img, rev.coverImage || window.ZASData.findCoverForBook(rev.bookTitle, state.allBooks));

            const body = document.createElement('div');
            body.className = 'my-review-body';

            const top = document.createElement('div');
            top.className = 'my-review-top';
            const title = document.createElement('strong');
            title.textContent = rev.bookTitle;
            const pill = document.createElement('span');
            const status = rev.status || 'pending';
            pill.className = `status-pill ${status}`;
            pill.textContent = labelMap[status] || status;
            top.append(title, pill);

            const stars = document.createElement('div');
            stars.className = 'my-review-stars';
            stars.textContent = `${'★'.repeat(Math.floor(Number(rev.rating) || 0))} (${rev.rating}/5)`;

            const quote = document.createElement('p');
            quote.className = 'my-review-quote';
            quote.textContent = rev.quote;

            body.append(top, stars, quote);
            item.append(img, body);
            fragment.append(item);
        });

        container.replaceChildren(fragment);
    }

    // =========================================================================
    // Mobile Navigation
    // =========================================================================
    function setupMobileNav() {
        const toggle = document.getElementById('nav-toggle');
        const nav = document.getElementById('main-nav');
        if (!toggle || !nav) return;

        const closeNav = () => {
            nav.classList.remove('open');
            toggle.setAttribute('aria-expanded', 'false');
            const icon = toggle.querySelector('i');
            if (icon) icon.className = 'fas fa-bars';
        };

        toggle.addEventListener('click', () => {
            const isOpen = nav.classList.toggle('open');
            toggle.setAttribute('aria-expanded', String(isOpen));
            const icon = toggle.querySelector('i');
            if (icon) icon.className = isOpen ? 'fas fa-times' : 'fas fa-bars';
        });

        nav.querySelectorAll('a, button').forEach((item) => {
            item.addEventListener('click', () => {
                if (window.innerWidth <= 1140) closeNav();
            });
        });

        window.addEventListener('resize', () => {
            if (window.innerWidth > 1140) closeNav();
        });
    }

    // =========================================================================
    // Book Catalogue: Live Search, Filter, Sort & Incremental Rendering
    // =========================================================================
    function setupCatalogueEvents() {
        const form = document.getElementById('search-form');
        const input = document.getElementById('search-input');
        const category = document.getElementById('category-filter');
        const format = document.getElementById('format-filter');
        const sort = document.getElementById('sort-filter');
        const clearBtn = document.getElementById('clear-search');
        const collectionSection = document.getElementById('book-collection');

        let debounceTimer = null;

        form.addEventListener('submit', (event) => {
            event.preventDefault();
            clearTimeout(debounceTimer);
            applyBookFilters(true);
            const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
            collectionSection.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
        });

        input.addEventListener('input', () => {
            clearTimeout(debounceTimer);
            debounceTimer = setTimeout(() => applyBookFilters(true), 180);
        });

        [category, format, sort].forEach((el) => {
            el.addEventListener('change', () => applyBookFilters(true));
        });

        clearBtn.addEventListener('click', () => {
            form.reset();
            applyBookFilters(true);
            input.focus();
        });
    }

    function matchesCategory(bookGenre, selectedCategory) {
        if (!selectedCategory) return true;
        const lowerGenre = String(bookGenre || '').toLowerCase();
        const terms = CATEGORY_ALIASES[selectedCategory] || [selectedCategory];
        return terms.some((term) => lowerGenre.includes(term));
    }

    function applyBookFilters(resetCount) {
        const input = document.getElementById('search-input');
        const category = document.getElementById('category-filter');
        const format = document.getElementById('format-filter');
        const sort = document.getElementById('sort-filter');
        const clearBtn = document.getElementById('clear-search');
        const titleEl = document.getElementById('collection-title');
        const statusEl = document.getElementById('search-status');

        const query = input.value.trim().toLowerCase();
        const selectedCategory = category.value.toLowerCase();
        const selectedFormat = format.value;
        const selectedSort = sort.value;

        const hasFilter = Boolean(query || selectedCategory || selectedFormat !== 'all' || selectedSort !== 'featured');
        clearBtn.hidden = !hasFilter;

        let filtered = state.allBooks.filter((book) => {
            const searchable = `${book.title || ''} ${book.author || ''} ${book.genre || ''}`.toLowerCase();
            if (query && !searchable.includes(query)) return false;
            if (!matchesCategory(book.genre, selectedCategory)) return false;
            const readable = window.ZASDrive ? window.ZASDrive.isReadable(book.downloadUrl) : Boolean(book.downloadUrl);
            if (selectedFormat === 'pdf' && !readable) return false;
            if (selectedFormat === 'print' && readable) return false;
            return true;
        });

        if (selectedSort === 'title-asc') {
            filtered = [...filtered].sort((a, b) => String(a.title || '').localeCompare(String(b.title || '')));
        } else if (selectedSort === 'author-asc') {
            filtered = [...filtered].sort((a, b) => String(a.author || '').localeCompare(String(b.author || '')));
        } else if (selectedSort === 'newest') {
            filtered = [...filtered].sort((a, b) => {
                if ((b.createdAtMs || 0) !== (a.createdAtMs || 0)) {
                    return (b.createdAtMs || 0) - (a.createdAtMs || 0);
                }
                if (a.source === 'dynamic' && b.source !== 'dynamic') return -1;
                if (b.source === 'dynamic' && a.source !== 'dynamic') return 1;
                return 0;
            });
        }

        state.filteredBooks = filtered;
        if (resetCount) {
            state.shownBooks = INITIAL_BOOKS;
        }

        const isSearching = Boolean(query || selectedCategory || selectedFormat !== 'all');
        titleEl.textContent = isSearching ? 'Search Results' : 'Library Book Collection';

        const showingNow = Math.min(state.shownBooks, filtered.length);
        if (filtered.length === 0) {
            statusEl.textContent = 'No books match your filters.';
        } else if (isSearching) {
            statusEl.textContent = `Showing ${showingNow} of ${filtered.length} matching ${filtered.length === 1 ? 'book' : 'books'}.`;
        } else {
            statusEl.textContent = `Showing ${showingNow} of ${filtered.length} books.`;
        }

        renderBooksGrid(filtered.slice(0, state.shownBooks));
        renderBooksPagination();
    }

    function renderBooksGrid(bookList) {
        const grid = document.getElementById('collection-grid');
        if (!grid) return;

        if (bookList.length === 0) {
            const empty = document.createElement('div');
            empty.className = 'empty-state';
            const icon = document.createElement('i');
            icon.className = 'fas fa-book-open';
            icon.setAttribute('aria-hidden', 'true');
            const msg = document.createElement('p');
            msg.textContent = 'No books match your search. Try another title, author, or category.';
            empty.append(icon, msg);
            grid.replaceChildren(empty);
            return;
        }

        const fragment = document.createDocumentFragment();
        bookList.forEach((book) => fragment.append(createBookCard(book)));
        grid.replaceChildren(fragment);
    }

    function appendMoreBooks(count) {
        const grid = document.getElementById('collection-grid');
        if (!grid) return;
        const start = state.shownBooks;
        const nextEnd = count === Infinity
            ? state.filteredBooks.length
            : Math.min(start + count, state.filteredBooks.length);
        if (nextEnd <= start) return;

        const fragment = document.createDocumentFragment();
        state.filteredBooks.slice(start, nextEnd).forEach((book) => fragment.append(createBookCard(book)));
        grid.append(fragment);
        state.shownBooks = nextEnd;

        const statusEl = document.getElementById('search-status');
        if (statusEl) {
            statusEl.textContent = `Showing ${state.shownBooks} of ${state.filteredBooks.length} books.`;
        }
        renderBooksPagination();
    }

    function renderBooksPagination() {
        const container = document.getElementById('books-pagination');
        if (!container) return;
        container.replaceChildren();

        const remaining = state.filteredBooks.length - state.shownBooks;
        if (remaining > 0) {
            const loadMoreBtn = document.createElement('button');
            loadMoreBtn.type = 'button';
            loadMoreBtn.className = 'see-more-btn';
            const nextBatch = Math.min(BOOKS_STEP, remaining);
            loadMoreBtn.innerHTML = `<i class="fas fa-chevron-down" aria-hidden="true"></i> Load ${nextBatch} More Books (${remaining} left)`;
            loadMoreBtn.addEventListener('click', () => appendMoreBooks(BOOKS_STEP));
            container.append(loadMoreBtn);

            if (remaining > BOOKS_STEP) {
                const showAllBtn = document.createElement('button');
                showAllBtn.type = 'button';
                showAllBtn.className = 'see-more-btn ghost';
                showAllBtn.textContent = `Show All (${state.filteredBooks.length})`;
                showAllBtn.addEventListener('click', () => appendMoreBooks(Infinity));
                container.append(showAllBtn);
            }
        } else if (state.filteredBooks.length > INITIAL_BOOKS) {
            const collapseBtn = document.createElement('button');
            collapseBtn.type = 'button';
            collapseBtn.className = 'see-more-btn ghost';
            collapseBtn.innerHTML = '<i class="fas fa-chevron-up" aria-hidden="true"></i> Show Fewer Books';
            collapseBtn.addEventListener('click', () => {
                state.shownBooks = INITIAL_BOOKS;
                applyBookFilters(false);
                document.getElementById('book-collection').scrollIntoView({ behavior: 'smooth', block: 'start' });
            });
            container.append(collapseBtn);
        }
    }

    function createBookCard(book) {
        const card = document.createElement('article');
        card.className = 'book-card';

        const readable = window.ZASDrive ? window.ZASDrive.isReadable(book.downloadUrl) : false;

        const cover = document.createElement('div');
        cover.className = 'book-cover';

        const image = document.createElement('img');
        image.alt = `Cover of ${book.title}`;
        attachImageFallback(image, book.coverImage);
        cover.append(image);

        if (readable) {
            const pdfBadge = document.createElement('span');
            pdfBadge.className = 'pdf-badge';
            pdfBadge.innerHTML = '<i class="fas fa-file-pdf" aria-hidden="true"></i> PDF';
            cover.append(pdfBadge);
        }

        if (book.source === 'dynamic' && !book.isStaticOverride) {
            const newBadge = document.createElement('span');
            newBadge.className = 'new-badge';
            newBadge.textContent = 'New';
            cover.append(newBadge);
        }

        const descHint = document.createElement('span');
        descHint.className = 'desc-hint';
        descHint.setAttribute('aria-hidden', 'true');
        descHint.innerHTML = '<i class="fas fa-info"></i>';
        cover.append(descHint);

        const descOverlay = document.createElement('div');
        descOverlay.className = 'book-description';
        const descText = document.createElement('p');
        descText.textContent = book.description || 'No description available for this book yet.';
        descOverlay.append(descText);
        cover.append(descOverlay);

        const descToggle = document.createElement('button');
        descToggle.type = 'button';
        descToggle.className = 'book-description-toggle';
        descToggle.setAttribute('aria-label', `Show description of ${book.title}`);
        descToggle.setAttribute('aria-expanded', 'false');
        descToggle.addEventListener('click', () => {
            const isOpen = descToggle.getAttribute('aria-expanded') === 'true';
            descToggle.setAttribute('aria-expanded', String(!isOpen));
            descToggle.setAttribute('aria-label', `${isOpen ? 'Show' : 'Hide'} description of ${book.title}`);
            cover.classList.toggle('description-open', !isOpen);
        });
        cover.append(descToggle);

        const info = document.createElement('div');
        info.className = 'book-info';

        const titleEl = document.createElement('h3');
        titleEl.textContent = book.title;
        titleEl.title = book.title;

        const authorEl = document.createElement('p');
        authorEl.className = 'author';
        authorEl.textContent = book.author || 'Unknown Author';

        info.append(titleEl, authorEl);

        const tags = String(book.genre || '')
            .split(',')
            .map((g) => g.trim())
            .filter(Boolean)
            .slice(0, 2);
        if (tags.length > 0) {
            const tagsWrap = document.createElement('div');
            tagsWrap.className = 'genre-tags';
            tags.forEach((tag) => {
                const chip = document.createElement('span');
                chip.className = 'genre-tag';
                chip.textContent = tag;
                tagsWrap.append(chip);
            });
            info.append(tagsWrap);
        }

        const actions = document.createElement('div');
        actions.className = 'book-actions';

        if (readable) {
            const readBtn = document.createElement('button');
            readBtn.type = 'button';
            readBtn.className = 'action-btn read-online-btn';
            readBtn.innerHTML = '<i class="fas fa-book-open" aria-hidden="true"></i> Read Online';
            readBtn.addEventListener('click', () => openPdfReader(book, readBtn));
            actions.append(readBtn);
        }

        const secondaryRow = document.createElement('div');
        secondaryRow.className = 'book-actions-secondary';

        if (book.detailsUrl) {
            const detailsLink = document.createElement('a');
            detailsLink.className = 'action-btn view-details-btn';
            detailsLink.href = book.detailsUrl;
            detailsLink.target = '_blank';
            detailsLink.rel = 'noopener noreferrer';
            detailsLink.innerHTML = '<i class="fas fa-circle-info" aria-hidden="true"></i> Details';
            secondaryRow.append(detailsLink);
        }

        if (readable) {
            const dlUrl = window.ZASDrive.getDownloadUrl(book.downloadUrl);
            const downloadLink = document.createElement('a');
            downloadLink.className = 'action-btn download-btn';
            downloadLink.href = dlUrl;
            downloadLink.target = '_blank';
            downloadLink.rel = 'noopener noreferrer';
            downloadLink.innerHTML = '<i class="fas fa-download" aria-hidden="true"></i> PDF';
            downloadLink.title = 'Download PDF';
            secondaryRow.append(downloadLink);
        }

        if (secondaryRow.children.length > 0) {
            actions.append(secondaryRow);
        }

        info.append(actions);
        card.append(cover, info);
        return card;
    }

    // =========================================================================
    // Continue Reading (Online Bookmarks) & Visitor Counter
    // =========================================================================
    async function loadContinueReading() {
        if (!window.ZASData || typeof window.ZASData.getContinueReading !== 'function') return;
        try {
            state.continueReading = await window.ZASData.getContinueReading(state.currentUser);
            renderContinueReading();
        } catch (err) {
            console.warn('Could not load Continue Reading:', err);
        }
    }

    function renderContinueReading() {
        const section = document.getElementById('continue-reading-section');
        const grid = document.getElementById('continue-reading-grid');
        const badge = document.getElementById('continue-sync-badge');
        if (!section || !grid) return;

        const list = state.continueReading || [];
        if (list.length === 0) {
            section.hidden = true;
            grid.replaceChildren();
            return;
        }

        section.hidden = false;

        if (badge) {
            badge.replaceChildren();
            if (state.currentUser && state.currentUser.authenticated) {
                badge.className = 'continue-sync-badge synced';
                const icon = document.createElement('i');
                icon.className = 'fas fa-cloud-arrow-up';
                icon.setAttribute('aria-hidden', 'true');
                badge.append(icon, document.createTextNode(' Synced to your account'));
            } else {
                badge.className = 'continue-sync-badge';
                const icon = document.createElement('i');
                icon.className = 'fas fa-laptop';
                icon.setAttribute('aria-hidden', 'true');
                const signInBtn = document.createElement('button');
                signInBtn.type = 'button';
                signInBtn.textContent = 'Sign in to sync';
                signInBtn.addEventListener('click', () => modalManager.open('accountModal', signInBtn));
                badge.append(icon, document.createTextNode(' Saved on this device · '), signInBtn);
            }
        }

        const fragment = document.createDocumentFragment();
        list.forEach((item) => {
            const card = document.createElement('article');
            card.className = 'continue-card';

            const removeBtn = document.createElement('button');
            removeBtn.type = 'button';
            removeBtn.className = 'continue-remove-btn';
            removeBtn.setAttribute('aria-label', `Remove ${item.title} from Continue Reading`);
            removeBtn.title = 'Remove from Continue Reading';
            removeBtn.innerHTML = '<i class="fas fa-times" aria-hidden="true"></i>';
            removeBtn.addEventListener('click', async (e) => {
                e.stopPropagation();
                state.continueReading = await window.ZASData.removeContinueReading(item.title, state.currentUser);
                renderContinueReading();
            });

            const cover = document.createElement('img');
            cover.className = 'continue-card-cover';
            cover.alt = `Cover of ${item.title}`;
            attachImageFallback(cover, item.coverImage || window.ZASData.findCoverForBook(item.title, state.allBooks));

            const body = document.createElement('div');
            body.className = 'continue-card-body';

            const titleEl = document.createElement('h3');
            titleEl.textContent = item.title;
            titleEl.title = item.title;

            const authorEl = document.createElement('p');
            authorEl.className = 'continue-card-author';
            authorEl.textContent = item.author || 'Unknown Author';

            const pagePill = document.createElement('span');
            pagePill.className = 'continue-page-pill';
            const bmIcon = document.createElement('i');
            bmIcon.className = 'fas fa-bookmark';
            bmIcon.setAttribute('aria-hidden', 'true');
            const pageNum = Math.max(1, Math.floor(Number(item.page) || 1));
            pagePill.append(bmIcon, document.createTextNode(` Page ${pageNum}`));

            const resumeBtn = document.createElement('button');
            resumeBtn.type = 'button';
            resumeBtn.className = 'action-btn read-online-btn continue-resume-btn';
            resumeBtn.innerHTML = `<i class="fas fa-book-open" aria-hidden="true"></i> Continue · p.${pageNum}`;
            resumeBtn.addEventListener('click', () => openPdfReader(item, resumeBtn, pageNum));

            body.append(titleEl, authorEl, pagePill, resumeBtn);
            card.append(removeBtn, cover, body);
            fragment.append(card);
        });

        grid.replaceChildren(fragment);
    }

    async function initVisitorCounter() {
        const countEl = document.getElementById('visitor-count');
        const weekEl = document.getElementById('visitor-week-count');
        if (!countEl || !window.ZASData || typeof window.ZASData.trackAndGetVisitors !== 'function') return;
        try {
            const res = await window.ZASData.trackAndGetVisitors();
            if (res && typeof res.count === 'number') {
                countEl.textContent = res.count.toLocaleString();
            }
            if (weekEl && res && typeof res.weekCount === 'number') {
                weekEl.textContent = res.weekCount.toLocaleString();
            }
        } catch (err) {
            console.warn('Could not update visitor count:', err);
        }
    }

    // =========================================================================
    // In-Browser Continuous-Scroll PDF.js Reader + Drive Preview Fallback & Auto-Bookmark
    // =========================================================================
    const PDFJS_VERSION = '3.11.174';
    const PDFJS_LIB_URL = `https://cdnjs.cloudflare.com/ajax/libs/pdf.js/${PDFJS_VERSION}/pdf.min.js`;
    const PDFJS_WORKER_URL = `https://cdnjs.cloudflare.com/ajax/libs/pdf.js/${PDFJS_VERSION}/pdf.worker.min.js`;
    const MAX_RENDERED_DISTANCE = 10;

    let pdfJsPromise = null;
    let bookmarkSaveTimer = null;
    let jumpReleaseTimer = null;
    let scrollRafId = 0;

    const pdfState = {
        doc: null,
        page: 1,
        numPages: 0,
        scale: 1.0,
        fitWidth: true,
        mode: 'native',
        loadToken: 0,
        observer: null,
        renderedPages: new Set(),
        renderingPages: new Set(),
        renderTasks: new Map(),
        baseViewport: null,
        isJumping: false
    };

    function loadPdfJs() {
        if (window.pdfjsLib) {
            window.pdfjsLib.GlobalWorkerOptions.workerSrc = PDFJS_WORKER_URL;
            return Promise.resolve(window.pdfjsLib);
        }
        if (!pdfJsPromise) {
            pdfJsPromise = new Promise((resolve, reject) => {
                const script = document.createElement('script');
                script.src = PDFJS_LIB_URL;
                script.async = true;
                script.onload = () => {
                    if (window.pdfjsLib) {
                        window.pdfjsLib.GlobalWorkerOptions.workerSrc = PDFJS_WORKER_URL;
                        resolve(window.pdfjsLib);
                    } else {
                        reject(new Error('PDF.js failed to initialize'));
                    }
                };
                script.onerror = () => {
                    pdfJsPromise = null;
                    reject(new Error('Could not load PDF.js library'));
                };
                document.head.append(script);
            });
        }
        return pdfJsPromise;
    }

    function getSanitizedBookmarkPage() {
        const input = document.getElementById('pdf-bookmark-page');
        const val = Math.floor(Number(input ? input.value : 1) || 1);
        const maxPage = pdfState.numPages > 0 ? pdfState.numPages : 9999;
        return Math.max(1, Math.min(maxPage, val));
    }

    function updateReaderStatusText(text) {
        const statusEl = document.getElementById('pdf-bookmark-status');
        if (statusEl) statusEl.textContent = text;
    }

    function updatePageNavControls(pageNum) {
        const pageInput = document.getElementById('pdf-bookmark-page');
        const minusBtn = document.getElementById('pdf-page-minus');
        const plusBtn = document.getElementById('pdf-page-plus');
        if (pageInput) pageInput.value = String(pageNum);
        if (pdfState.mode === 'native' && pdfState.numPages > 0) {
            if (minusBtn) minusBtn.disabled = pageNum <= 1;
            if (plusBtn) plusBtn.disabled = pageNum >= pdfState.numPages;
        } else {
            if (minusBtn) minusBtn.disabled = pageNum <= 1;
            if (plusBtn) plusBtn.disabled = false;
        }
    }

    async function persistActiveBookmark(showSavedText, isAuto) {
        const book = state.activeReaderBook;
        if (!book || !window.ZASData) return;

        const page = getSanitizedBookmarkPage();
        const input = document.getElementById('pdf-bookmark-page');
        if (input) input.value = String(page);

        try {
            state.continueReading = await window.ZASData.saveReadingProgress(book, page, state.currentUser);
            renderContinueReading();
            if (showSavedText) {
                const synced = Boolean(state.currentUser && state.currentUser.authenticated);
                if (isAuto) {
                    updateReaderStatusText(synced ? `● Auto-saved Page ${page} (synced)` : `● Auto-saved Page ${page}`);
                } else {
                    updateReaderStatusText(synced ? `✓ Saved Page ${page} (synced)` : `✓ Saved Page ${page}`);
                }
            }
        } catch (err) {
            console.warn('Could not save bookmark:', err);
        }
    }

    function scheduleAutoSave(isAuto) {
        clearTimeout(bookmarkSaveTimer);
        bookmarkSaveTimer = setTimeout(() => persistActiveBookmark(true, isAuto), 300);
    }

    function updateModeToggleUI() {
        const switchBtn = document.getElementById('pdf-switch-mode-btn');
        const zoomControls = document.getElementById('pdf-zoom-controls');
        const saveBtn = document.getElementById('pdf-save-bookmark-btn');
        if (switchBtn) {
            const label = pdfState.mode === 'native' ? 'Drive View' : 'Reader Mode';
            switchBtn.innerHTML = `<i class="fas fa-repeat" aria-hidden="true"></i> <span>${label}</span>`;
        }
        if (zoomControls) {
            zoomControls.hidden = pdfState.mode !== 'native' || !pdfState.doc;
        }
        if (saveBtn) {
            saveBtn.hidden = pdfState.mode !== 'iframe';
        }
    }

    function cancelAllRenderTasks() {
        pdfState.renderTasks.forEach((task) => {
            if (task && typeof task.cancel === 'function') {
                try { task.cancel(); } catch { /* ignore */ }
            }
        });
        pdfState.renderTasks.clear();
        pdfState.renderingPages.clear();
    }

    function destroyActivePdfDoc() {
        pdfState.loadToken += 1;
        clearTimeout(jumpReleaseTimer);
        if (scrollRafId) {
            cancelAnimationFrame(scrollRafId);
            scrollRafId = 0;
        }
        if (pdfState.observer) {
            pdfState.observer.disconnect();
            pdfState.observer = null;
        }
        cancelAllRenderTasks();
        pdfState.renderedPages.clear();
        const container = document.getElementById('pdf-pages-container');
        if (container) container.replaceChildren();
        if (pdfState.doc && typeof pdfState.doc.destroy === 'function') {
            try { pdfState.doc.destroy(); } catch { /* ignore */ }
        }
        pdfState.doc = null;
        pdfState.numPages = 0;
        pdfState.baseViewport = null;
        pdfState.isJumping = false;
    }

    function computeEffectiveScale(stage) {
        if (!pdfState.baseViewport) return pdfState.scale;
        const availWidth = Math.max(260, (stage ? stage.clientWidth : 800) - 36);
        if (pdfState.fitWidth) {
            return Math.min(2.4, Math.max(0.45, availWidth / pdfState.baseViewport.width));
        }
        return pdfState.scale;
    }

    function updateZoomLabel() {
        const zoomLabel = document.getElementById('pdf-zoom-label');
        if (zoomLabel) {
            zoomLabel.textContent = pdfState.fitWidth ? 'Fit' : `${Math.round(pdfState.scale * 100)}%`;
        }
    }

    function getSlotElement(pageNum) {
        const container = document.getElementById('pdf-pages-container');
        if (!container) return null;
        return container.querySelector(`.pdf-page-slot[data-page="${pageNum}"]`);
    }

    function getSlotOffsetInStage(slot, stage) {
        return slot.getBoundingClientRect().top - stage.getBoundingClientRect().top + stage.scrollTop;
    }

    function buildPageSlots(container, numPages, baseViewport, scale) {
        const w = Math.floor(baseViewport.width * scale);
        const h = Math.floor(baseViewport.height * scale);
        const fragment = document.createDocumentFragment();
        for (let p = 1; p <= numPages; p += 1) {
            const slot = document.createElement('div');
            slot.className = 'pdf-page-slot';
            slot.dataset.page = String(p);
            slot.style.width = `${w}px`;
            slot.style.height = `${h}px`;

            const badge = document.createElement('span');
            badge.className = 'pdf-page-badge';
            badge.textContent = `Page ${p}`;
            slot.append(badge);

            fragment.append(slot);
        }
        container.replaceChildren(fragment);
    }

    function pruneDistantSlots(centerPage) {
        for (const p of [...pdfState.renderedPages]) {
            if (Math.abs(p - centerPage) <= MAX_RENDERED_DISTANCE) continue;
            const slot = getSlotElement(p);
            if (slot) {
                const canvas = slot.querySelector('canvas');
                if (canvas) canvas.remove();
                slot.classList.remove('rendered');
            }
            pdfState.renderedPages.delete(p);
        }
    }

    async function renderSlot(pageNum, token) {
        if (!pdfState.doc || token !== pdfState.loadToken) return;
        if (pageNum < 1 || pageNum > pdfState.numPages) return;
        if (pdfState.renderedPages.has(pageNum) || pdfState.renderingPages.has(pageNum)) return;

        const slot = getSlotElement(pageNum);
        if (!slot) return;

        pdfState.renderingPages.add(pageNum);
        try {
            const page = await pdfState.doc.getPage(pageNum);
            if (!pdfState.doc || token !== pdfState.loadToken) return;

            const viewport = page.getViewport({ scale: pdfState.scale });
            const dpr = Math.min(window.devicePixelRatio || 1, 2);

            slot.style.width = `${Math.floor(viewport.width)}px`;
            slot.style.height = `${Math.floor(viewport.height)}px`;

            let canvas = slot.querySelector('canvas');
            if (!canvas) {
                canvas = document.createElement('canvas');
                slot.insertBefore(canvas, slot.firstChild);
            }
            canvas.width = Math.floor(viewport.width * dpr);
            canvas.height = Math.floor(viewport.height * dpr);
            canvas.style.width = `${Math.floor(viewport.width)}px`;
            canvas.style.height = `${Math.floor(viewport.height)}px`;

            const ctx = canvas.getContext('2d');
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

            const task = page.render({ canvasContext: ctx, viewport });
            pdfState.renderTasks.set(pageNum, task);
            await task.promise;
            pdfState.renderTasks.delete(pageNum);

            if (token === pdfState.loadToken) {
                slot.classList.add('rendered');
                pdfState.renderedPages.add(pageNum);
            }
        } catch (err) {
            pdfState.renderTasks.delete(pageNum);
            if (err && err.name !== 'RenderingCancelledException') {
                console.warn(`PDF page ${pageNum} render warning:`, err);
            }
        } finally {
            pdfState.renderingPages.delete(pageNum);
        }
    }

    function renderNeighborhood(centerPage, token) {
        renderSlot(centerPage, token);
        renderSlot(centerPage - 1, token);
        renderSlot(centerPage + 1, token);
        pruneDistantSlots(centerPage);
    }

    function jumpToNativePage(pageNum, smooth) {
        const stage = document.getElementById('pdf-canvas-stage');
        if (!pdfState.doc || !stage) return;

        const target = Math.max(1, Math.min(pdfState.numPages, Math.floor(Number(pageNum) || 1)));
        const slot = getSlotElement(target);
        if (!slot) return;

        pdfState.page = target;
        pdfState.isJumping = true;
        clearTimeout(jumpReleaseTimer);
        updatePageNavControls(target);

        const targetTop = Math.max(0, getSlotOffsetInStage(slot, stage) - 12);
        stage.scrollTo({ top: targetTop, behavior: smooth ? 'smooth' : 'auto' });

        renderNeighborhood(target, pdfState.loadToken);
        jumpReleaseTimer = setTimeout(() => {
            pdfState.isJumping = false;
        }, smooth ? 450 : 150);

        scheduleAutoSave(true);
    }

    function relayoutNativePages(preservePage) {
        const stage = document.getElementById('pdf-canvas-stage');
        const container = document.getElementById('pdf-pages-container');
        if (!pdfState.doc || !pdfState.baseViewport || !stage || !container) return;

        const targetPage = Math.max(1, Math.min(pdfState.numPages, preservePage || pdfState.page || 1));
        cancelAllRenderTasks();
        pdfState.renderedPages.clear();

        pdfState.scale = computeEffectiveScale(stage);
        updateZoomLabel();

        const w = Math.floor(pdfState.baseViewport.width * pdfState.scale);
        const h = Math.floor(pdfState.baseViewport.height * pdfState.scale);
        container.querySelectorAll('.pdf-page-slot').forEach((slot) => {
            const canvas = slot.querySelector('canvas');
            if (canvas) canvas.remove();
            slot.classList.remove('rendered');
            slot.style.width = `${w}px`;
            slot.style.height = `${h}px`;
        });

        const slot = getSlotElement(targetPage);
        if (slot) {
            pdfState.isJumping = true;
            clearTimeout(jumpReleaseTimer);
            stage.scrollTop = Math.max(0, getSlotOffsetInStage(slot, stage) - 12);
            jumpReleaseTimer = setTimeout(() => {
                pdfState.isJumping = false;
            }, 150);
        }
        renderNeighborhood(targetPage, pdfState.loadToken);
    }

    function attachSlotObserver(stage, token) {
        if (pdfState.observer) {
            pdfState.observer.disconnect();
            pdfState.observer = null;
        }
        if (typeof IntersectionObserver === 'undefined') return;

        pdfState.observer = new IntersectionObserver((entries) => {
            if (token !== pdfState.loadToken || !pdfState.doc) return;
            entries.forEach((entry) => {
                if (!entry.isIntersecting) return;
                const p = Number(entry.target.dataset.page);
                if (p >= 1) renderSlot(p, token);
            });
        }, {
            root: stage,
            rootMargin: '500px 0px'
        });

        const container = document.getElementById('pdf-pages-container');
        if (container) {
            container.querySelectorAll('.pdf-page-slot').forEach((slot) => {
                pdfState.observer.observe(slot);
            });
        }
    }

    function handleStageScroll() {
        if (pdfState.mode !== 'native' || !pdfState.doc || pdfState.isJumping) return;
        if (scrollRafId) return;

        scrollRafId = requestAnimationFrame(() => {
            scrollRafId = 0;
            const stage = document.getElementById('pdf-canvas-stage');
            const container = document.getElementById('pdf-pages-container');
            if (!stage || !container || pdfState.mode !== 'native' || !pdfState.doc || pdfState.isJumping) return;

            const stageRect = stage.getBoundingClientRect();
            const anchorClientY = stageRect.top + stage.clientHeight * 0.35;
            const slots = container.querySelectorAll('.pdf-page-slot');
            if (slots.length === 0) return;

            let bestPage = pdfState.page;
            let bestDist = Infinity;

            for (let i = 0; i < slots.length; i += 1) {
                const rect = slots[i].getBoundingClientRect();
                if (rect.top <= anchorClientY && rect.bottom >= anchorClientY) {
                    bestPage = Number(slots[i].dataset.page);
                    break;
                }
                const dist = Math.min(Math.abs(rect.top - anchorClientY), Math.abs(rect.bottom - anchorClientY));
                if (dist < bestDist) {
                    bestDist = dist;
                    bestPage = Number(slots[i].dataset.page);
                }
            }

            if (bestPage >= 1 && bestPage !== pdfState.page) {
                pdfState.page = bestPage;
                updatePageNavControls(bestPage);
                pruneDistantSlots(bestPage);
                scheduleAutoSave(true);
            }
        });
    }

    function activateIframeFallback(book, startPage, reasonText) {
        const frame = document.getElementById('pdf-reader-frame');
        const stage = document.getElementById('pdf-canvas-stage');
        const loading = document.getElementById('pdf-loading');
        const totalEl = document.getElementById('pdf-total-pages');

        destroyActivePdfDoc();
        pdfState.mode = 'iframe';
        pdfState.page = Math.max(1, startPage);
        if (stage) stage.hidden = true;
        if (totalEl) totalEl.textContent = '?';
        updatePageNavControls(pdfState.page);
        if (loading) loading.hidden = false;
        if (frame) {
            frame.hidden = false;
            frame.src = window.ZASDrive.getPreviewUrl(book.downloadUrl, pdfState.page);
        }
        updateModeToggleUI();
        updateReaderStatusText(reasonText || 'Drive preview (click Save Page to bookmark)');
        persistActiveBookmark(false, false);
    }

    async function tryOpenNativePdf(book, startPage) {
        const frame = document.getElementById('pdf-reader-frame');
        const stage = document.getElementById('pdf-canvas-stage');
        const container = document.getElementById('pdf-pages-container');
        const loading = document.getElementById('pdf-loading');
        const loadingText = document.getElementById('pdf-loading-text');
        const totalEl = document.getElementById('pdf-total-pages');

        const streamUrl = window.ZASDrive.getDirectPdfStreamUrl(book.downloadUrl);
        if (!streamUrl || !stage || !container) {
            activateIframeFallback(book, startPage, 'Drive preview (click Save Page)');
            return;
        }

        destroyActivePdfDoc();
        const myToken = pdfState.loadToken;
        pdfState.mode = 'native';

        if (frame) {
            frame.src = 'about:blank';
            frame.hidden = true;
        }
        stage.hidden = true;
        if (loading) loading.hidden = false;
        if (loadingText) loadingText.textContent = 'Loading book reader (auto-bookmark enabled)...';
        updateModeToggleUI();

        try {
            const pdfjsLib = await loadPdfJs();
            if (myToken !== pdfState.loadToken) return;

            const loadingTask = pdfjsLib.getDocument({
                url: streamUrl,
                withCredentials: false
            });

            const doc = await loadingTask.promise;
            if (myToken !== pdfState.loadToken) {
                try { doc.destroy(); } catch { /* ignore */ }
                return;
            }

            const firstPage = await doc.getPage(1);
            if (myToken !== pdfState.loadToken) {
                try { doc.destroy(); } catch { /* ignore */ }
                return;
            }

            pdfState.doc = doc;
            pdfState.numPages = doc.numPages;
            pdfState.baseViewport = firstPage.getViewport({ scale: 1 });
            pdfState.fitWidth = true;

            const clampedStart = Math.max(1, Math.min(doc.numPages, startPage));
            pdfState.page = clampedStart;

            if (totalEl) totalEl.textContent = String(doc.numPages);
            if (loading) loading.hidden = true;
            stage.hidden = false;
            updateModeToggleUI();

            pdfState.scale = computeEffectiveScale(stage);
            updateZoomLabel();
            buildPageSlots(container, doc.numPages, pdfState.baseViewport, pdfState.scale);
            attachSlotObserver(stage, myToken);

            const startSlot = getSlotElement(clampedStart);
            pdfState.isJumping = true;
            clearTimeout(jumpReleaseTimer);
            stage.scrollTop = startSlot ? Math.max(0, getSlotOffsetInStage(startSlot, stage) - 12) : 0;
            updatePageNavControls(clampedStart);
            renderNeighborhood(clampedStart, myToken);
            jumpReleaseTimer = setTimeout(() => {
                pdfState.isJumping = false;
            }, 250);

            if (clampedStart > 1) {
                updateReaderStatusText(`Resuming at Page ${clampedStart} of ${doc.numPages}`);
            } else {
                updateReaderStatusText('● Auto-saving as you scroll');
            }
            persistActiveBookmark(false, true);
        } catch (err) {
            if (myToken !== pdfState.loadToken) return;
            const msg = err && err.message ? err.message : String(err);
            console.info('Falling back to Drive iframe preview:', msg);
            const reason = /403|forbidden|unexpected server response/i.test(msg)
                ? 'Drive View (use Save Page)'
                : 'Drive View (manual bookmark)';
            activateIframeFallback(book, startPage, reason);
        }
    }

    function goToReaderPage(pageNum, isAuto) {
        const clamped = Math.max(1, Math.min(pdfState.numPages > 0 ? pdfState.numPages : 9999, Math.floor(Number(pageNum) || 1)));
        if (pdfState.mode === 'native' && pdfState.doc) {
            jumpToNativePage(clamped, true);
        } else {
            pdfState.page = clamped;
            updatePageNavControls(clamped);
            scheduleAutoSave(Boolean(isAuto));
        }
    }

    function setupPdfReaderControls() {
        const frame = document.getElementById('pdf-reader-frame');
        const loading = document.getElementById('pdf-loading');
        const fsBtn = document.getElementById('pdf-fullscreen-btn');
        const readerContainer = document.querySelector('#pdfReaderModal .modal-reader');
        const pageInput = document.getElementById('pdf-bookmark-page');
        const minusBtn = document.getElementById('pdf-page-minus');
        const plusBtn = document.getElementById('pdf-page-plus');
        const saveBtn = document.getElementById('pdf-save-bookmark-btn');
        const zoomOutBtn = document.getElementById('pdf-zoom-out');
        const zoomInBtn = document.getElementById('pdf-zoom-in');
        const zoomFitBtn = document.getElementById('pdf-zoom-fit');
        const switchModeBtn = document.getElementById('pdf-switch-mode-btn');
        const stage = document.getElementById('pdf-canvas-stage');
        const modal = document.getElementById('pdfReaderModal');

        if (frame && loading) {
            frame.addEventListener('load', () => {
                if (!frame.hidden && frame.src && frame.src !== 'about:blank') {
                    loading.hidden = true;
                }
            });
        }

        if (stage) {
            stage.addEventListener('scroll', handleStageScroll, { passive: true });
        }

        if (fsBtn && readerContainer) {
            fsBtn.addEventListener('click', async () => {
                try {
                    if (!document.fullscreenElement) {
                        await readerContainer.requestFullscreen();
                    } else {
                        await document.exitFullscreen();
                    }
                } catch {
                    // Ignore fullscreen errors on unsupported devices
                }
            });
        }

        if (minusBtn) {
            minusBtn.addEventListener('click', () => goToReaderPage(getSanitizedBookmarkPage() - 1, true));
        }

        if (plusBtn) {
            plusBtn.addEventListener('click', () => goToReaderPage(getSanitizedBookmarkPage() + 1, true));
        }

        if (saveBtn) {
            saveBtn.addEventListener('click', () => {
                clearTimeout(bookmarkSaveTimer);
                persistActiveBookmark(true, false);
            });
        }

        if (pageInput) {
            pageInput.addEventListener('keydown', (e) => {
                if (e.key === 'Enter') {
                    e.preventDefault();
                    goToReaderPage(getSanitizedBookmarkPage(), true);
                }
            });
            pageInput.addEventListener('change', () => {
                goToReaderPage(getSanitizedBookmarkPage(), true);
            });
        }

        if (zoomOutBtn) {
            zoomOutBtn.addEventListener('click', () => {
                if (pdfState.mode !== 'native' || !pdfState.doc) return;
                const current = pdfState.page;
                pdfState.fitWidth = false;
                pdfState.scale = Math.max(0.45, Number((pdfState.scale - 0.15).toFixed(2)));
                relayoutNativePages(current);
            });
        }

        if (zoomInBtn) {
            zoomInBtn.addEventListener('click', () => {
                if (pdfState.mode !== 'native' || !pdfState.doc) return;
                const current = pdfState.page;
                pdfState.fitWidth = false;
                pdfState.scale = Math.min(2.6, Number((pdfState.scale + 0.15).toFixed(2)));
                relayoutNativePages(current);
            });
        }

        if (zoomFitBtn) {
            zoomFitBtn.addEventListener('click', () => {
                if (pdfState.mode !== 'native' || !pdfState.doc) return;
                const current = pdfState.page;
                pdfState.fitWidth = true;
                relayoutNativePages(current);
            });
        }

        if (switchModeBtn) {
            switchModeBtn.addEventListener('click', () => {
                const book = state.activeReaderBook;
                if (!book) return;
                const page = getSanitizedBookmarkPage();
                if (pdfState.mode === 'native') {
                    activateIframeFallback(book, page, 'Drive View (use Save Page)');
                } else {
                    tryOpenNativePdf(book, page);
                }
            });
        }

        // Keyboard page turning inside native reader mode
        document.addEventListener('keydown', (e) => {
            if (!modal || !modal.classList.contains('active')) return;
            if (pdfState.mode !== 'native' || !pdfState.doc) return;
            const tag = (e.target && e.target.tagName) ? e.target.tagName.toLowerCase() : '';
            if (tag === 'input' || tag === 'textarea' || tag === 'select') return;

            if (e.key === 'ArrowRight' || e.key === 'PageDown') {
                e.preventDefault();
                jumpToNativePage(pdfState.page + 1, true);
            } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
                e.preventDefault();
                jumpToNativePage(pdfState.page - 1, true);
            }
        });

        // Re-fit pages when window resizes
        let resizeTimer = null;
        window.addEventListener('resize', () => {
            if (!modal || !modal.classList.contains('active')) return;
            if (pdfState.mode !== 'native' || !pdfState.doc || !pdfState.fitWidth) return;
            clearTimeout(resizeTimer);
            resizeTimer = setTimeout(() => relayoutNativePages(pdfState.page), 180);
        });

        // Safety hook: save current page immediately if user closes or refreshes tab
        window.addEventListener('pagehide', () => {
            if (state.activeReaderBook && window.ZASData) {
                clearTimeout(bookmarkSaveTimer);
                window.ZASData.saveReadingProgress(state.activeReaderBook, getSanitizedBookmarkPage(), state.currentUser);
            }
        });
    }

    function openPdfReader(book, opener, savedPage) {
        const modal = document.getElementById('pdfReaderModal');
        const titleEl = document.getElementById('pdf-reader-title');
        const authorEl = document.getElementById('pdf-reader-author');
        const newTabLink = document.getElementById('pdf-open-newtab');
        const downloadLink = document.getElementById('pdf-download-link');
        const pageInput = document.getElementById('pdf-bookmark-page');
        const totalEl = document.getElementById('pdf-total-pages');

        if (!modal || !window.ZASDrive) return;

        // Look up any saved bookmark page for this book
        let startPage = Math.floor(Number(savedPage) || 0);
        if (startPage < 1) {
            const norm = window.ZASData.normalizeTitle(book.title);
            const match = (state.continueReading || []).find((i) => window.ZASData.normalizeTitle(i.title) === norm);
            startPage = match ? Math.max(1, Math.floor(Number(match.page) || 1)) : 1;
        }

        state.activeReaderBook = book;
        if (pageInput) pageInput.value = String(startPage);
        if (totalEl) totalEl.textContent = '?';

        const downloadUrl = window.ZASDrive.getDownloadUrl(book.downloadUrl);
        const openUrl = window.ZASDrive.getOpenUrl(book.downloadUrl) || downloadUrl;

        titleEl.innerHTML = '';
        const icon = document.createElement('i');
        icon.className = 'fas fa-book-open';
        icon.setAttribute('aria-hidden', 'true');
        titleEl.append(icon, document.createTextNode(` ${book.title}`));
        authorEl.textContent = book.author || '';

        newTabLink.href = openUrl;
        downloadLink.href = downloadUrl;

        modalManager.open('pdfReaderModal', opener);
        tryOpenNativePdf(book, startPage);
    }

    // =========================================================================
    // Student Reviews Section: Search & Incremental Rendering
    // =========================================================================
    function setupReviewEvents() {
        const searchInput = document.getElementById('review-search');
        if (!searchInput) return;
        let timer = null;
        searchInput.addEventListener('input', () => {
            clearTimeout(timer);
            timer = setTimeout(() => applyReviewFilter(true), 180);
        });
    }

    function applyReviewFilter(resetCount) {
        const searchInput = document.getElementById('review-search');
        const statusEl = document.getElementById('reviews-status');
        const query = searchInput ? searchInput.value.trim().toLowerCase() : '';

        state.filteredReviews = state.allReviews.filter((review) => {
            if (!query) return true;
            const hay = `${review.bookTitle || ''} ${review.studentName || ''} ${review.quote || ''}`.toLowerCase();
            return hay.includes(query);
        });

        if (resetCount) {
            state.shownReviews = INITIAL_REVIEWS;
        }

        if (statusEl) {
            const shown = Math.min(state.shownReviews, state.filteredReviews.length);
            statusEl.textContent = state.filteredReviews.length === 0
                ? 'No reviews match your search.'
                : `Showing ${shown} of ${state.filteredReviews.length} student ${state.filteredReviews.length === 1 ? 'review' : 'reviews'}.`;
        }

        renderReviewsGrid(state.filteredReviews.slice(0, state.shownReviews));
        renderReviewsPagination();
    }

    function renderReviewsGrid(reviewList) {
        const grid = document.getElementById('reviews-grid');
        if (!grid) return;

        if (reviewList.length === 0) {
            const empty = document.createElement('div');
            empty.className = 'empty-state';
            empty.textContent = 'No student reviews found.';
            grid.replaceChildren(empty);
            return;
        }

        const fragment = document.createDocumentFragment();
        reviewList.forEach((review) => fragment.append(createReviewCard(review)));
        grid.replaceChildren(fragment);
    }

    function appendMoreReviews(count) {
        const grid = document.getElementById('reviews-grid');
        if (!grid) return;
        const start = state.shownReviews;
        const nextEnd = Math.min(start + count, state.filteredReviews.length);
        if (nextEnd <= start) return;

        const fragment = document.createDocumentFragment();
        state.filteredReviews.slice(start, nextEnd).forEach((review) => fragment.append(createReviewCard(review)));
        grid.append(fragment);
        state.shownReviews = nextEnd;

        const statusEl = document.getElementById('reviews-status');
        if (statusEl) {
            statusEl.textContent = `Showing ${state.shownReviews} of ${state.filteredReviews.length} student reviews.`;
        }
        renderReviewsPagination();
    }

    function renderReviewsPagination() {
        const container = document.getElementById('reviews-pagination');
        if (!container) return;
        container.replaceChildren();

        const remaining = state.filteredReviews.length - state.shownReviews;
        if (remaining > 0) {
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'see-more-btn';
            const nextBatch = Math.min(REVIEWS_STEP, remaining);
            btn.innerHTML = `<i class="fas fa-chevron-down" aria-hidden="true"></i> See ${nextBatch} More Reviews (${remaining} left)`;
            btn.addEventListener('click', () => appendMoreReviews(REVIEWS_STEP));
            container.append(btn);
        } else if (state.filteredReviews.length > INITIAL_REVIEWS) {
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'see-more-btn ghost';
            btn.innerHTML = '<i class="fas fa-chevron-up" aria-hidden="true"></i> Show Fewer Reviews';
            btn.addEventListener('click', () => {
                state.shownReviews = INITIAL_REVIEWS;
                applyReviewFilter(false);
                document.getElementById('student-reviews').scrollIntoView({ behavior: 'smooth', block: 'start' });
            });
            container.append(btn);
        }
    }

    function createStarElements(rating) {
        const wrap = document.createElement('div');
        wrap.className = 'rating';
        wrap.setAttribute('aria-label', `Rated ${rating} out of 5 stars`);
        const numeric = Math.max(0, Math.min(5, Number(rating) || 0));

        for (let i = 1; i <= 5; i += 1) {
            const star = document.createElement('i');
            if (numeric >= i) {
                star.className = 'fas fa-star';
            } else if (numeric >= i - 0.5) {
                star.className = 'fa-solid fa-star-half-stroke';
            } else {
                star.className = 'fas fa-star empty';
            }
            star.setAttribute('aria-hidden', 'true');
            wrap.append(star);
        }
        return wrap;
    }

    function createReviewCard(review) {
        const card = document.createElement('article');
        card.className = 'review-card';

        const header = document.createElement('div');
        header.className = 'review-header';

        const cover = document.createElement('img');
        cover.className = 'book-cover-small';
        cover.alt = `Cover of ${review.bookTitle}`;
        const coverSrc = review.coverImage
            || (window.ZASData ? window.ZASData.findCoverForBook(review.bookTitle, state.allBooks) : '');
        attachImageFallback(cover, coverSrc);

        const meta = document.createElement('div');
        meta.className = 'review-meta';

        const title = document.createElement('h3');
        title.className = 'book-title-review';
        title.textContent = review.bookTitle;

        const stars = createStarElements(review.rating);

        const student = document.createElement('div');
        student.className = 'student-name';
        const studentIcon = document.createElement('i');
        studentIcon.className = review.icon === 'graduate' ? 'fas fa-user-graduate' : 'fa-solid fa-book';
        studentIcon.setAttribute('aria-hidden', 'true');
        student.append(studentIcon, document.createTextNode(` ${review.studentName}`));

        meta.append(title, stars, student);
        header.append(cover, meta);

        const textWrap = document.createElement('div');
        textWrap.className = 'review-text';

        const quoteText = String(review.quote || '').trim();
        const quote = document.createElement('div');
        quote.className = 'review-quote';
        quote.textContent = `"${quoteText}"`;
        textWrap.append(quote);

        if (quoteText.length > 260) {
            quote.classList.add('clamped');
            const toggle = document.createElement('button');
            toggle.type = 'button';
            toggle.className = 'quote-toggle';
            toggle.textContent = 'Read more';
            toggle.addEventListener('click', () => {
                const isClamped = quote.classList.toggle('clamped');
                toggle.textContent = isClamped ? 'Read more' : 'Show less';
            });
            textWrap.append(toggle);
        }

        card.append(header, textWrap);
        return card;
    }

    // =========================================================================
    // Write a Review — Interactive API Book Picker
    // =========================================================================
    function clearPickedBook() {
        const coverInput = document.getElementById('review-book-cover');
        const authorInput = document.getElementById('review-book-author');
        const selectedChip = document.getElementById('review-selected-book');
        if (coverInput) coverInput.value = '';
        if (authorInput) authorInput.value = '';
        if (selectedChip) selectedChip.hidden = true;
    }

    function setupReviewBookPicker() {
        const titleInput = document.getElementById('review-book-title');
        const searchBtn = document.getElementById('review-book-search-btn');
        const optionsBox = document.getElementById('review-book-options');
        const statusEl = document.getElementById('review-book-search-status');
        const coverInput = document.getElementById('review-book-cover');
        const authorInput = document.getElementById('review-book-author');
        const selectedChip = document.getElementById('review-selected-book');
        const selectedCover = document.getElementById('review-selected-cover');
        const selectedTitle = document.getElementById('review-selected-title');
        const selectedAuthor = document.getElementById('review-selected-author');
        const clearBtn = document.getElementById('review-clear-selection');

        if (!titleInput || !optionsBox || !window.ZASBooksAPI) return;

        let debounceTimer = null;
        let searchSeq = 0;

        const runLookup = async (rawQuery) => {
            const query = String(rawQuery || '').trim();
            if (query.length < 3) {
                optionsBox.hidden = true;
                optionsBox.replaceChildren();
                statusEl.textContent = 'Type at least 3 letters to see matching books.';
                return;
            }

            const mySeq = ++searchSeq;
            statusEl.textContent = `Searching books for "${query}"...`;

            // Grab up to 2 instant matches from our local library catalogue first
            const normQuery = window.ZASData.normalizeTitle(query);
            const localMatches = state.allBooks
                .filter((b) => window.ZASData.normalizeTitle(`${b.title} ${b.author}`).includes(normQuery))
                .slice(0, 2)
                .map((b) => ({
                    title: b.title,
                    author: b.author || 'Unknown',
                    coverImage: b.coverImage || '',
                    year: '',
                    isLocal: true
                }));

            let apiMatches = [];
            try {
                const res = await window.ZASBooksAPI.searchBooks(query, { maxResults: 6 });
                apiMatches = res.results || [];
            } catch (err) {
                console.warn('Book picker search error:', err);
            }

            if (mySeq !== searchSeq) return; // Discard stale response

            // Deduplicate by normalized title + author
            const combined = [];
            const seen = new Set();
            [...localMatches, ...apiMatches].forEach((item) => {
                const key = `${window.ZASData.normalizeTitle(item.title)}|${window.ZASData.normalizeTitle(item.author)}`;
                if (!item.title || seen.has(key)) return;
                seen.add(key);
                combined.push(item);
            });

            if (combined.length === 0) {
                optionsBox.hidden = true;
                optionsBox.replaceChildren();
                statusEl.textContent = 'No cover matches found — you can still submit with the title you typed.';
                return;
            }

            statusEl.textContent = `Found ${combined.length} options. Click your book to select it:`;

            const fragment = document.createDocumentFragment();
            combined.forEach((book) => {
                const btn = document.createElement('button');
                btn.type = 'button';
                btn.className = 'review-option-card';

                const img = document.createElement('img');
                img.alt = '';
                attachImageFallback(img, book.coverImage);

                const info = document.createElement('div');
                info.className = 'review-option-info';
                const strong = document.createElement('strong');
                strong.textContent = book.title;
                const author = document.createElement('span');
                author.textContent = [book.author, book.year].filter(Boolean).join(' • ');
                info.append(strong, author);

                if (book.isLocal) {
                    const tag = document.createElement('small');
                    tag.className = 'review-option-tag';
                    tag.textContent = 'In Library';
                    info.append(tag);
                }

                btn.append(img, info);
                btn.addEventListener('click', () => {
                    titleInput.value = book.title;
                    coverInput.value = book.coverImage || '';
                    authorInput.value = book.author || '';

                    attachImageFallback(selectedCover, book.coverImage);
                    selectedTitle.textContent = book.title;
                    selectedAuthor.textContent = [book.author, book.year].filter(Boolean).join(' • ') || 'Selected book';
                    selectedChip.hidden = false;
                    optionsBox.hidden = true;
                    optionsBox.replaceChildren();
                    statusEl.textContent = 'Book selected!';
                });

                fragment.append(btn);
            });

            optionsBox.replaceChildren(fragment);
            optionsBox.hidden = false;
        };

        titleInput.addEventListener('input', () => {
            clearPickedBook();
            clearTimeout(debounceTimer);
            const val = titleInput.value.trim();
            if (val.length < 3) {
                searchSeq += 1;
                optionsBox.hidden = true;
                optionsBox.replaceChildren();
                statusEl.textContent = 'Type a book name and click one of the matching options below.';
                return;
            }
            debounceTimer = setTimeout(() => runLookup(val), 450);
        });

        if (searchBtn) {
            searchBtn.addEventListener('click', () => {
                clearTimeout(debounceTimer);
                runLookup(titleInput.value);
            });
        }

        if (clearBtn) {
            clearBtn.addEventListener('click', () => {
                clearPickedBook();
                titleInput.focus();
                runLookup(titleInput.value);
            });
        }
    }

    // =========================================================================
    // Write a Review Form Modal
    // =========================================================================
    function setupReviewForm() {
        const form = document.getElementById('review-form');
        const starBtns = [...document.querySelectorAll('#reviewModal .star-btn')];
        const ratingInput = document.getElementById('review-rating-value');
        const ratingText = document.getElementById('review-rating-text');
        const quoteInput = document.getElementById('review-quote');
        const charCount = document.getElementById('review-char-count');
        const feedback = document.getElementById('review-form-feedback');
        const submitBtn = document.getElementById('review-submit-btn');

        if (!form) return;

        const setRating = (val) => {
            ratingInput.value = String(val);
            ratingText.textContent = `${val} / 5 ${val === 1 ? 'star' : 'stars'}`;
            starBtns.forEach((btn) => {
                const btnVal = Number(btn.dataset.value);
                btn.classList.toggle('active', btnVal <= val);
                btn.setAttribute('aria-checked', String(btnVal === val));
            });
        };

        starBtns.forEach((btn) => {
            btn.addEventListener('click', () => setRating(Number(btn.dataset.value)));
        });

        quoteInput.addEventListener('input', () => {
            charCount.textContent = `${quoteInput.value.trim().length} chars`;
        });

        form.addEventListener('submit', async (event) => {
            event.preventDefault();
            feedback.hidden = true;

            const bookTitle = document.getElementById('review-book-title').value.trim();
            const bookAuthor = document.getElementById('review-book-author').value.trim();
            const coverImage = document.getElementById('review-book-cover').value.trim();
            const studentName = document.getElementById('review-student-name').value.trim();
            const grade = document.getElementById('review-student-grade').value.trim();
            const rating = Number(ratingInput.value) || 5;
            const quote = quoteInput.value.trim();

            if (!bookTitle || !studentName || !grade || quote.length < 20) {
                showFeedback(feedback, 'error', 'Please fill in all fields (and write at least 20 characters for your review).');
                return;
            }

            submitBtn.disabled = true;
            submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin" aria-hidden="true"></i> Sending...';

            try {
                await window.ZASData.submitReview({
                    bookTitle,
                    bookAuthor,
                    coverImage,
                    rating,
                    studentName,
                    grade,
                    quote
                });
                const accountNote = state.currentUser.authenticated
                    ? 'You can track its approval status anytime under My Account.'
                    : 'Our library team will review and publish it shortly.';
                showFeedback(feedback, 'success', `Thank you, ${studentName}! Your review for "${bookTitle}" was submitted for approval. ${accountNote}`);
                form.reset();
                clearPickedBook();
                document.getElementById('review-book-options').hidden = true;
                document.getElementById('review-book-search-status').textContent = 'Type a book name and click one of the matching options below.';
                setRating(5);
                charCount.textContent = '0 chars';

                // Re-fill account details if logged in & refresh My Reviews
                if (state.currentUser.authenticated) {
                    if (state.currentUser.name) document.getElementById('review-student-name').value = state.currentUser.name;
                    if (state.currentUser.grade && state.currentUser.grade !== 'Admin') {
                        document.getElementById('review-student-grade').value = state.currentUser.grade;
                    }
                    renderMyReviews();
                }
                refreshAdminNotifications();
            } catch (err) {
                showFeedback(feedback, 'error', err.message || 'Could not submit your review. Please try again.');
            } finally {
                submitBtn.disabled = false;
                submitBtn.innerHTML = '<i class="fas fa-paper-plane" aria-hidden="true"></i> Submit Review';
            }
        });
    }

    // =========================================================================
    // Suggest a Book Form Modal
    // =========================================================================
    function setupSuggestForm() {
        const form = document.getElementById('suggest-form');
        const feedback = document.getElementById('suggest-form-feedback');
        const submitBtn = document.getElementById('suggest-submit-btn');

        if (!form) return;

        form.addEventListener('submit', async (event) => {
            event.preventDefault();
            feedback.hidden = true;

            const title = document.getElementById('suggest-title').value.trim();
            const author = document.getElementById('suggest-author').value.trim();
            const studentName = document.getElementById('suggest-student').value.trim();
            const notes = document.getElementById('suggest-notes').value.trim();

            if (!title) {
                showFeedback(feedback, 'error', 'Please enter the book title you would like to suggest.');
                return;
            }

            submitBtn.disabled = true;
            submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin" aria-hidden="true"></i> Sending...';

            try {
                await window.ZASData.submitSuggestion({ title, author, studentName, notes });
                showFeedback(feedback, 'success', `Thanks! "${title}" has been sent to our library team.`);
                form.reset();
                refreshAdminNotifications();
            } catch (err) {
                showFeedback(feedback, 'error', err.message || 'Could not send suggestion. Please try again.');
            } finally {
                submitBtn.disabled = false;
                submitBtn.innerHTML = '<i class="fas fa-paper-plane" aria-hidden="true"></i> Send Suggestion';
            }
        });
    }

    function showFeedback(el, type, message) {
        el.className = `form-feedback ${type}`;
        el.textContent = message;
        el.hidden = false;
    }

    // =========================================================================
    // Unified Accessible Modal Manager
    // =========================================================================
    function setupModals() {
        let activeModal = null;
        let lastOpener = null;

        const getFocusable = (container) => [...container.querySelectorAll(
            'a[href], button:not([disabled]), input:not([disabled]):not([type="hidden"]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
        )].filter((el) => el.offsetParent !== null);

        const open = (modalId, opener) => {
            const modal = document.getElementById(modalId);
            if (!modal) return;
            if (activeModal && activeModal !== modal) {
                close(false);
            }
            activeModal = modal;
            lastOpener = opener || document.activeElement;
            modal.classList.add('active');
            modal.setAttribute('aria-hidden', 'false');
            document.body.classList.add('modal-open');

            if (modalId === 'accountModal' && state.currentUser.authenticated) {
                renderMyReviews();
            }

            const dialog = modal.querySelector('.modal-container');
            const closeBtn = modal.querySelector('.modal-close');
            const firstInput = modal.querySelector('input:not([type="hidden"])');
            if (firstInput && firstInput.offsetParent !== null) {
                firstInput.focus();
            } else if (closeBtn) {
                closeBtn.focus();
            } else if (dialog) {
                dialog.focus();
            }
        };

        const close = (restoreFocus = true) => {
            if (!activeModal) return;
            if (activeModal.id === 'rulesModal' && rulesGateActive) return;
            const modal = activeModal;
            modal.classList.remove('active');
            modal.setAttribute('aria-hidden', 'true');
            document.body.classList.remove('modal-open');

            if (modal.id === 'pdfReaderModal') {
                clearTimeout(bookmarkSaveTimer);
                if (state.activeReaderBook) {
                    persistActiveBookmark(false, true);
                    state.activeReaderBook = null;
                }
                destroyActivePdfDoc();
                const frame = document.getElementById('pdf-reader-frame');
                const stage = document.getElementById('pdf-canvas-stage');
                const loading = document.getElementById('pdf-loading');
                if (frame) {
                    frame.src = 'about:blank';
                    frame.hidden = true;
                }
                if (stage) stage.hidden = true;
                if (loading) loading.hidden = false;
                updateModeToggleUI();
                if (document.fullscreenElement) {
                    document.exitFullscreen().catch(() => {});
                }
            }

            activeModal = null;
            if (restoreFocus && lastOpener && typeof lastOpener.focus === 'function') {
                lastOpener.focus();
            }
            lastOpener = null;
        };

        document.querySelectorAll('[data-modal-target]').forEach((trigger) => {
            trigger.addEventListener('click', (event) => {
                event.preventDefault();
                open(trigger.dataset.modalTarget, trigger);
            });
        });

        document.querySelectorAll('.modal-overlay').forEach((overlay) => {
            const closeBtn = overlay.querySelector('.modal-close');
            if (closeBtn) {
                closeBtn.addEventListener('click', () => close());
            }
            overlay.addEventListener('click', (event) => {
                if (event.target === overlay) close();
            });
        });

        document.addEventListener('keydown', (event) => {
            if (!activeModal) return;
            if (event.key === 'Escape') {
                close();
                return;
            }
            if (event.key !== 'Tab') return;

            const dialog = activeModal.querySelector('.modal-container');
            if (!dialog) return;
            const focusable = getFocusable(dialog);
            if (focusable.length === 0) return;

            const first = focusable[0];
            const last = focusable[focusable.length - 1];
            if (event.shiftKey && document.activeElement === first) {
                event.preventDefault();
                last.focus();
            } else if (!event.shiftKey && document.activeElement === last) {
                event.preventDefault();
                first.focus();
            }
        });

        return { open, close };
    }

    // =========================================================================
    // First-Visit Library Rules Gate (5-second countdown, shown once)
    // =========================================================================
    function setupFirstVisitRulesGate() {
        try {
            window.localStorage.removeItem('zas_rules_agreed');
        } catch {
            // Ignore storage errors
        }
        let alreadyAgreed = false;
        try {
            alreadyAgreed = window.localStorage.getItem(RULES_AGREED_KEY) === 'true';
        } catch {
            alreadyAgreed = false;
        }
        if (alreadyAgreed) return;

        const closeBtn = document.getElementById('rules-close-btn');
        const footer = document.getElementById('rules-agree-footer');
        const agreeBtn = document.getElementById('rules-agree-btn');
        if (!footer || !agreeBtn || !modalManager) return;

        rulesGateActive = true;
        if (closeBtn) closeBtn.hidden = true;
        footer.hidden = false;
        agreeBtn.disabled = true;

        let remaining = 5;
        const renderCountdown = () => {
            agreeBtn.innerHTML = `<i class="fas fa-clock" aria-hidden="true"></i> <span>I Agree (${remaining}s)</span>`;
        };
        renderCountdown();
        modalManager.open('rulesModal', null);

        const timer = window.setInterval(() => {
            remaining -= 1;
            if (remaining > 0) {
                renderCountdown();
            } else {
                window.clearInterval(timer);
                agreeBtn.disabled = false;
                agreeBtn.innerHTML = '<i class="fas fa-check" aria-hidden="true"></i> <span>I Agree &amp; Continue</span>';
                agreeBtn.focus();
            }
        }, 1000);

        agreeBtn.addEventListener('click', () => {
            if (agreeBtn.disabled) return;
            window.clearInterval(timer);
            try {
                window.localStorage.setItem(RULES_AGREED_KEY, 'true');
            } catch {
                // Ignore storage errors; still let user proceed
            }
            rulesGateActive = false;
            if (closeBtn) closeBtn.hidden = false;
            footer.hidden = true;
            modalManager.close(false);
        });
    }
})();
