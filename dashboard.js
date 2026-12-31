/* ==========================================================================
   ZAS Library — Admin Dashboard Controller
   Review moderation, API book lookup + Drive PDF validation, suggestions,
   and catalog management / JS export
   ========================================================================== */

(function () {
    'use strict';

    const FALLBACK_COVER = `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(
        `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 180">
            <rect width="120" height="180" fill="#1e293b"/>
            <text x="60" y="96" text-anchor="middle" fill="#64748b" font-family="Arial" font-size="28">📖</text>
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
        reviews: { pending: [], approved: [], rejected: [] },
        suggestions: [],
        reviewFilter: 'pending',
        suggestionFilter: 'pending',
        linkedSuggestion: null,
        apiResults: [],
        selectedApiIndex: -1,
        missingPdfLimit: 30,
        catalogLimit: 50,
        hasCustomOrder: false,
        homepageOrderLimit: 24,
        activityLogs: []
    };

    document.addEventListener('DOMContentLoaded', () => {
        setupAuthUI();
        setupTabs();
        setupSubTabs();
        setupBookSearchAndForm();
        setupMissingPdfsControls();
        setupFeaturedControls();
        setupCatalogControls();
        setupLogsControls();
        setupModals();

        if (window.ZASData) {
            window.ZASData.onAuthChange(handleAuthState);
        }
    });

    // =========================================================================
    // Authentication
    // =========================================================================
    function setupAuthUI() {
        const loginForm = document.getElementById('login-form');
        const passwordInput = document.getElementById('login-password');
        const loginErr = document.getElementById('login-error');
        const signOutBtn = document.getElementById('signout-btn');
        const deniedSignOutBtn = document.getElementById('denied-signout-btn');

        const isLive = window.ZASData && window.ZASData.isLiveFirebase();
        if (passwordInput) passwordInput.required = isLive;

        loginForm.addEventListener('submit', async (event) => {
            event.preventDefault();
            loginErr.hidden = true;
            const email = document.getElementById('login-email').value.trim();
            const password = passwordInput.value;
            const submitBtn = document.getElementById('login-submit-btn');

            submitBtn.disabled = true;
            submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin" aria-hidden="true"></i> Signing in...';
            try {
                await window.ZASData.signIn(email, password);
            } catch (err) {
                loginErr.textContent = err.message || 'Sign-in failed. Check your email and password.';
                loginErr.hidden = false;
            } finally {
                submitBtn.disabled = false;
                submitBtn.innerHTML = '<i class="fas fa-right-to-bracket" aria-hidden="true"></i> Sign In';
            }
        });

        signOutBtn.addEventListener('click', async () => {
            await window.ZASData.signOut();
        });

        if (deniedSignOutBtn) {
            deniedSignOutBtn.addEventListener('click', async () => {
                await window.ZASData.signOut();
            });
        }
    }

    function handleAuthState(authState) {
        const authView = document.getElementById('auth-view');
        const deniedView = document.getElementById('denied-view');
        const deniedEmail = document.getElementById('denied-email');
        const dashView = document.getElementById('dashboard-view');
        const modeBadge = document.getElementById('mode-badge');
        const emailLabel = document.getElementById('admin-email-label');

        if (!authState || !authState.authenticated) {
            authView.hidden = false;
            if (deniedView) deniedView.hidden = true;
            dashView.hidden = true;
            return;
        }

        if (!authState.isAdmin) {
            authView.hidden = true;
            dashView.hidden = true;
            if (deniedView) deniedView.hidden = false;
            if (deniedEmail) deniedEmail.textContent = authState.email || 'this account';
            return;
        }

        authView.hidden = true;
        if (deniedView) deniedView.hidden = true;
        dashView.hidden = false;
        emailLabel.textContent = authState.isDemo
            ? `Signed in locally as ${authState.email}`
            : `Signed in as ${authState.email}`;

        if (authState.isDemo) {
            modeBadge.className = 'mode-badge demo';
            modeBadge.innerHTML = '<i class="fas fa-flask" aria-hidden="true"></i> Local Preview Mode';
        } else {
            modeBadge.className = 'mode-badge live';
            modeBadge.innerHTML = '<i class="fas fa-cloud" aria-hidden="true"></i> Live Cloud (Firebase)';
        }

        refreshAllData();
    }

    async function refreshAllData() {
        try {
            const [allBooks, allReviews, suggestions, savedOrder, activityLogs] = await Promise.all([
                window.ZASData.getBooks(),
                window.ZASData.getAllReviews(),
                window.ZASData.getSuggestions(),
                window.ZASData.getHomepageOrder(),
                window.ZASData.getActivityLogs ? window.ZASData.getActivityLogs() : Promise.resolve([])
            ]);
            state.allBooks = allBooks;
            state.reviews = allReviews;
            state.suggestions = suggestions;
            state.hasCustomOrder = Array.isArray(savedOrder) && savedOrder.length > 0;
            state.activityLogs = Array.isArray(activityLogs) ? activityLogs : [];

            updateMetricsAndBadges();
            renderReviewsList();
            renderMissingPdfsList(false);
            renderFeaturedManager();
            renderSuggestionsList();
            renderCatalogTable(false);
            renderActivityLogs();
            checkDuplicateTitle();
        } catch (err) {
            showToast(err.message || 'Failed to load dashboard data.', 'error');
        }
    }

    function updateMetricsAndBadges() {
        const pendingRevCount = state.reviews.pending.length;
        const approvedRevCount = state.reviews.approved.length;
        const rejectedRevCount = state.reviews.rejected.length;
        const pendingSugCount = state.suggestions.filter((s) => s.status === 'pending').length;
        const addedSugCount = state.suggestions.filter((s) => s.status === 'added').length;
        const dismissedSugCount = state.suggestions.filter((s) => s.status === 'dismissed').length;

        setText('metric-pending-reviews', pendingRevCount);
        setText('metric-pending-suggestions', pendingSugCount);
        setText('metric-total-books', state.allBooks.length);
        setText('metric-approved-reviews', approvedRevCount);

        setText('count-rev-pending', pendingRevCount);
        setText('count-rev-approved', approvedRevCount);
        setText('count-rev-rejected', rejectedRevCount);

        setText('count-sug-pending', pendingSugCount);
        setText('count-sug-added', addedSugCount);
        setText('count-sug-dismissed', dismissedSugCount);

        const revPill = document.getElementById('tab-badge-reviews');
        revPill.textContent = String(pendingRevCount);
        revPill.hidden = pendingRevCount === 0;

        const sugPill = document.getElementById('tab-badge-suggestions');
        sugPill.textContent = String(pendingSugCount);
        sugPill.hidden = pendingSugCount === 0;

        const missingPdfCount = state.allBooks.filter((b) => !window.ZASDrive.isReadable(b.downloadUrl)).length;
        const missingPill = document.getElementById('tab-badge-missing-pdfs');
        if (missingPill) {
            missingPill.textContent = String(missingPdfCount);
            missingPill.hidden = missingPdfCount === 0;
        }
        const missingSummary = document.getElementById('missing-pdfs-summary');
        if (missingSummary) {
            missingSummary.textContent = `${missingPdfCount} ${missingPdfCount === 1 ? 'book' : 'books'} missing PDF`;
        }

        const featuredPill = document.getElementById('tab-badge-featured');
        if (featuredPill) {
            featuredPill.textContent = 'Custom';
            featuredPill.hidden = !state.hasCustomOrder;
        }
        const clearFeaturedBtn = document.getElementById('clear-featured-btn');
        if (clearFeaturedBtn) {
            clearFeaturedBtn.hidden = !state.hasCustomOrder;
        }

        const totalPending = pendingRevCount + pendingSugCount;
        document.title = totalPending > 0
            ? `(${totalPending}) ZAS Library — Admin Dashboard`
            : 'ZAS Library — Admin Dashboard';
    }

    function setText(id, val) {
        const el = document.getElementById(id);
        if (el) el.textContent = String(val);
    }

    // =========================================================================
    // Tabs & Sub-Tabs
    // =========================================================================
    function setupTabs() {
        document.querySelectorAll('.dash-tab').forEach((btn) => {
            btn.addEventListener('click', () => switchTab(btn.dataset.tab));
        });
    }

    function switchTab(tabName) {
        document.querySelectorAll('.dash-tab').forEach((btn) => {
            btn.classList.toggle('active', btn.dataset.tab === tabName);
        });
        document.querySelectorAll('.dash-panel').forEach((panel) => {
            const active = panel.id === `panel-${tabName}`;
            panel.classList.toggle('active', active);
            panel.hidden = !active;
        });
    }

    function setupSubTabs() {
        document.querySelectorAll('[data-review-filter]').forEach((btn) => {
            btn.addEventListener('click', () => {
                state.reviewFilter = btn.dataset.reviewFilter;
                document.querySelectorAll('[data-review-filter]').forEach((b) => {
                    b.classList.toggle('active', b === btn);
                });
                renderReviewsList();
            });
        });

        document.querySelectorAll('[data-suggestion-filter]').forEach((btn) => {
            btn.addEventListener('click', () => {
                state.suggestionFilter = btn.dataset.suggestionFilter;
                document.querySelectorAll('[data-suggestion-filter]').forEach((b) => {
                    b.classList.toggle('active', b === btn);
                });
                renderSuggestionsList();
            });
        });
    }

    // =========================================================================
    // TAB 1: Student Reviews Moderation
    // =========================================================================
    function renderReviewsList() {
        const container = document.getElementById('reviews-list');
        const list = state.reviews[state.reviewFilter] || [];

        if (list.length === 0) {
            const empty = document.createElement('div');
            empty.className = 'empty-box';
            empty.innerHTML = `<i class="fas fa-inbox" aria-hidden="true"></i>No ${state.reviewFilter} reviews right now.`;
            container.replaceChildren(empty);
            return;
        }

        const fragment = document.createDocumentFragment();
        list.forEach((review) => {
            const card = document.createElement('article');
            card.className = 'item-card';

            const head = document.createElement('div');
            head.className = 'item-card-head';

            const img = document.createElement('img');
            img.className = 'item-cover';
            img.alt = `Cover of ${review.bookTitle}`;
            img.loading = 'lazy';
            img.src = review.coverImage
                || window.ZASData.findCoverForBook(review.bookTitle, state.allBooks)
                || FALLBACK_COVER;
            img.addEventListener('error', () => { img.src = FALLBACK_COVER; }, { once: true });

            const meta = document.createElement('div');
            meta.className = 'item-meta';

            const title = document.createElement('h3');
            title.textContent = review.bookTitle;

            const stars = document.createElement('div');
            stars.className = 'item-stars';
            stars.textContent = formatStarsText(review.rating);

            const student = document.createElement('p');
            student.className = 'item-student';
            student.textContent = review.studentName;

            const badge = document.createElement('span');
            badge.className = `item-badge ${state.reviewFilter}`;
            badge.textContent = review.source === 'static' ? 'Published (Archive)' : state.reviewFilter;

            meta.append(title, stars, student, badge);
            head.append(img, meta);

            const quote = document.createElement('p');
            quote.className = 'item-quote';
            quote.textContent = `"${review.quote}"`;

            const auditLines = [];
            const submittedStr = formatTimestamp(review.createdAtMs || review.createdAt);
            if (submittedStr) {
                auditLines.push({ icon: 'fa-clock', text: `Submitted: ${submittedStr}` });
            }
            if (review.moderatedBy) {
                const modVerb = review.status === 'rejected'
                    ? 'Rejected'
                    : (review.status === 'pending' ? 'Moved to pending' : 'Approved');
                const modTime = formatTimestamp(review.moderatedAt);
                auditLines.push({
                    icon: 'fa-user-shield',
                    text: modTime ? `${modVerb} by ${review.moderatedBy} • ${modTime}` : `${modVerb} by ${review.moderatedBy}`
                });
            }

            let auditBox = null;
            if (auditLines.length > 0) {
                auditBox = document.createElement('div');
                auditBox.className = 'review-audit-meta';
                auditLines.forEach((line) => {
                    const span = document.createElement('span');
                    const ic = document.createElement('i');
                    ic.className = `fas ${line.icon}`;
                    ic.setAttribute('aria-hidden', 'true');
                    span.append(ic, document.createTextNode(line.text));
                    auditBox.append(span);
                });
            }

            const reviewMeta = {
                bookTitle: review.bookTitle,
                studentName: review.studentName
            };

            const actions = document.createElement('div');
            actions.className = 'item-actions';

            if (state.reviewFilter !== 'approved') {
                const approveBtn = createActionBtn('btn-success', 'fa-check', 'Approve & Publish', async () => {
                    await window.ZASData.setReviewStatus(review.id, 'approved', reviewMeta);
                    showToast(`Published review for "${review.bookTitle}".`, 'success');
                    refreshAllData();
                });
                actions.append(approveBtn);
            }

            const editBtn = createActionBtn('btn-secondary', 'fa-pen', 'Edit', () => openEditReviewModal(review));
            actions.append(editBtn);

            if (state.reviewFilter !== 'rejected') {
                const rejectBtn = createActionBtn('btn-ghost', 'fa-ban', 'Reject', async () => {
                    await window.ZASData.setReviewStatus(review.id, 'rejected', reviewMeta);
                    showToast('Review moved to Rejected.', 'success');
                    refreshAllData();
                });
                actions.append(rejectBtn);
            }

            const deleteBtn = createActionBtn('btn-danger', 'fa-trash', 'Delete', async () => {
                if (!window.confirm(`Permanently delete this review for "${review.bookTitle}"?`)) return;
                await window.ZASData.deleteReview(review.id, reviewMeta);
                showToast('Review deleted.', 'success');
                refreshAllData();
            });
            actions.append(deleteBtn);

            if (auditBox) {
                card.append(head, quote, auditBox, actions);
            } else {
                card.append(head, quote, actions);
            }
            fragment.append(card);
        });

        container.replaceChildren(fragment);
    }

    function formatStarsText(rating) {
        const val = Math.max(0, Math.min(5, Number(rating) || 0));
        const full = Math.floor(val);
        const half = val - full >= 0.5 ? '½' : '';
        return `${'★'.repeat(full)}${half} (${val}/5)`;
    }

    function openEditReviewModal(review) {
        document.getElementById('edit-review-id').value = review.id;
        document.getElementById('edit-review-title').value = review.bookTitle || '';
        document.getElementById('edit-review-rating').value = String(review.rating || 5);
        document.getElementById('edit-review-student').value = review.studentName || '';
        document.getElementById('edit-review-cover').value = review.coverImage || '';
        document.getElementById('edit-review-quote').value = review.quote || '';
        document.getElementById('editReviewModal').classList.add('active');
        document.getElementById('editReviewModal').setAttribute('aria-hidden', 'false');
    }

    // =========================================================================
    // TAB 2: Add a Book (Google Books + Open Library API Fallback + Drive PDF)
    // =========================================================================
    function setupBookSearchAndForm() {
        const searchForm = document.getElementById('api-book-search-form');
        const bookForm = document.getElementById('add-book-form');
        const titleInput = document.getElementById('book-title');
        const coverInput = document.getElementById('book-cover-url');
        const pdfInput = document.getElementById('book-pdf-url');
        const testPdfBtn = document.getElementById('test-pdf-btn');
        const resetBtn = document.getElementById('reset-book-form-btn');
        const unlinkBtn = document.getElementById('unlink-suggestion-btn');

        searchForm.addEventListener('submit', async (event) => {
            event.preventDefault();
            const q = document.getElementById('api-search-input').value.trim();
            if (!q) return;
            await runBookApiSearch(q);
        });

        titleInput.addEventListener('input', checkDuplicateTitle);
        coverInput.addEventListener('input', updateCoverPreview);
        pdfInput.addEventListener('input', updatePdfValidation);

        testPdfBtn.addEventListener('click', () => {
            const url = pdfInput.value.trim();
            const previewUrl = window.ZASDrive.getPreviewUrl(url);
            if (!previewUrl) return;
            const frame = document.getElementById('test-pdf-frame');
            frame.src = previewUrl;
            document.getElementById('testPdfModal').classList.add('active');
            document.getElementById('testPdfModal').setAttribute('aria-hidden', 'false');
        });

        resetBtn.addEventListener('click', resetBookForm);
        unlinkBtn.addEventListener('click', () => {
            state.linkedSuggestion = null;
            document.getElementById('linked-suggestion-banner').hidden = true;
        });

        bookForm.addEventListener('submit', handleSaveBook);
    }

    async function runBookApiSearch(query) {
        const statusEl = document.getElementById('api-search-status');
        const grid = document.getElementById('api-results-grid');
        const btn = document.getElementById('api-search-btn');

        btn.disabled = true;
        btn.innerHTML = '<i class="fas fa-spinner fa-spin" aria-hidden="true"></i> Searching...';
        statusEl.textContent = `Searching books for "${query}"...`;
        grid.replaceChildren();
        state.selectedApiIndex = -1;

        let results = [];
        let sourceLabel = 'Book Search';

        try {
            const response = await window.ZASBooksAPI.searchBooks(query, { maxResults: 8 });
            results = response.results || [];
            sourceLabel = response.source || sourceLabel;
        } catch (err) {
            console.warn('Book search failed:', err);
        }

        btn.disabled = false;
        btn.innerHTML = '<i class="fas fa-magnifying-glass" aria-hidden="true"></i> Fetch Details';

        state.apiResults = results;
        if (results.length === 0) {
            statusEl.textContent = 'No matches found from Google Books or Open Library. You can still type the details manually below.';
            return;
        }

        statusEl.textContent = `Found ${results.length} results via ${sourceLabel}. Click the exact book you want to auto-fill the form below.`;

        const fragment = document.createDocumentFragment();
        results.forEach((item, index) => {
            const card = document.createElement('button');
            card.type = 'button';
            card.className = 'api-result-card';

            const thumb = document.createElement('img');
            thumb.className = 'api-result-thumb';
            thumb.alt = `Cover of ${item.title}`;
            thumb.loading = 'lazy';
            thumb.src = item.coverImage || FALLBACK_COVER;
            thumb.addEventListener('error', () => { thumb.src = FALLBACK_COVER; }, { once: true });

            const info = document.createElement('div');
            info.className = 'api-result-info';
            const h4 = document.createElement('h4');
            h4.textContent = item.title;
            const author = document.createElement('p');
            author.textContent = item.author || 'Unknown Author';
            const meta = document.createElement('small');
            meta.textContent = [item.year, item.genre].filter(Boolean).join(' • ') || sourceLabel;

            info.append(h4, author, meta);
            card.append(thumb, info);

            card.addEventListener('click', () => {
                state.selectedApiIndex = index;
                grid.querySelectorAll('.api-result-card').forEach((c, i) => {
                    c.classList.toggle('selected', i === index);
                });
                populateBookFormFromResult(item);
            });

            fragment.append(card);
        });
        grid.replaceChildren(fragment);
    }

    function populateBookFormFromResult(item) {
        document.getElementById('book-title').value = item.title || '';
        document.getElementById('book-author').value = item.author || '';
        document.getElementById('book-genre').value = item.genre || '';
        document.getElementById('book-description').value = item.description || '';
        document.getElementById('book-cover-url').value = item.coverImage || '';
        document.getElementById('book-details-url').value = item.detailsUrl || '';

        updateCoverPreview();
        checkDuplicateTitle();
        document.getElementById('book-pdf-url').focus();
        showToast(`Loaded "${item.title}". Paste the Google Drive PDF link below!`, 'success');
    }

    function updateCoverPreview() {
        const raw = document.getElementById('book-cover-url').value.trim();
        const img = document.getElementById('book-cover-preview');
        const placeholder = document.getElementById('book-cover-placeholder');

        if (!raw) {
            img.hidden = true;
            placeholder.hidden = false;
            return;
        }
        img.src = raw.replace(/^http:\/\//i, 'https://');
        img.hidden = false;
        placeholder.hidden = true;
        img.onerror = () => {
            img.hidden = true;
            placeholder.hidden = false;
        };
    }

    function updatePdfValidation() {
        const raw = document.getElementById('book-pdf-url').value.trim();
        const pill = document.getElementById('pdf-status-pill');
        const testBtn = document.getElementById('test-pdf-btn');

        if (!raw) {
            pill.hidden = true;
            testBtn.disabled = true;
            return;
        }

        const driveId = window.ZASDrive.extractDriveFileId(raw);
        if (driveId) {
            pill.className = 'pdf-status-pill drive';
            pill.textContent = '✓ Google Drive PDF detected — Read Online & Download ready';
            pill.hidden = false;
            testBtn.disabled = false;
            return;
        }

        if (window.ZASDrive.isReadable(raw)) {
            pill.className = 'pdf-status-pill direct';
            pill.textContent = '✓ Direct link detected — Read Online & Download ready';
            pill.hidden = false;
            testBtn.disabled = false;
            return;
        }

        pill.className = 'pdf-status-pill invalid';
        pill.textContent = 'Please enter a valid https:// Google Drive or PDF URL.';
        pill.hidden = false;
        testBtn.disabled = true;
    }

    function checkDuplicateTitle() {
        const warning = document.getElementById('duplicate-warning');
        const text = document.getElementById('duplicate-warning-text');
        const editingId = document.getElementById('editing-book-id').value;
        const norm = window.ZASData.normalizeTitle(document.getElementById('book-title').value);

        if (!norm || editingId) {
            warning.hidden = true;
            return;
        }

        const match = state.allBooks.find((b) => window.ZASData.normalizeTitle(b.title) === norm);
        if (match) {
            text.textContent = `"${match.title}" is already in the library catalogue (${match.author}). Saving will add/override it with your updated details.`;
            warning.hidden = false;
        } else {
            warning.hidden = true;
        }
    }

    async function handleSaveBook(event) {
        event.preventDefault();
        const feedback = document.getElementById('add-book-feedback');
        const saveBtn = document.getElementById('save-book-btn');
        const editingId = document.getElementById('editing-book-id').value;

        const payload = {
            title: document.getElementById('book-title').value.trim(),
            author: document.getElementById('book-author').value.trim(),
            genre: document.getElementById('book-genre').value.trim(),
            description: document.getElementById('book-description').value.trim(),
            coverImage: document.getElementById('book-cover-url').value.trim(),
            detailsUrl: document.getElementById('book-details-url').value.trim(),
            downloadUrl: document.getElementById('book-pdf-url').value.trim()
        };

        if (!payload.title || !payload.author) {
            feedback.className = 'form-feedback error';
            feedback.textContent = 'Please provide both a book title and author.';
            feedback.hidden = false;
            return;
        }

        saveBtn.disabled = true;
        saveBtn.innerHTML = '<i class="fas fa-spinner fa-spin" aria-hidden="true"></i> Saving...';
        feedback.hidden = true;

        try {
            if (editingId) {
                await window.ZASData.updateBook(editingId, payload);
                showToast(`Updated "${payload.title}".`, 'success');
            } else {
                await window.ZASData.addBook(payload);
                if (state.linkedSuggestion) {
                    await window.ZASData.setSuggestionStatus(state.linkedSuggestion.id, 'added', { title: state.linkedSuggestion.title });
                }
                showToast(`"${payload.title}" added to the library!`, 'success');
            }

            resetBookForm();
            await refreshAllData();
            feedback.className = 'form-feedback success';
            feedback.textContent = `Saved "${payload.title}"! It is now live on the library website.`;
            feedback.hidden = false;
        } catch (err) {
            feedback.className = 'form-feedback error';
            feedback.textContent = err.message || 'Could not save book.';
            feedback.hidden = false;
        } finally {
            saveBtn.disabled = false;
            saveBtn.innerHTML = '<i class="fas fa-check" aria-hidden="true"></i> Publish Book to Library';
        }
    }

    function resetBookForm() {
        document.getElementById('add-book-form').reset();
        document.getElementById('editing-book-id').value = '';
        document.getElementById('save-book-btn').innerHTML = '<i class="fas fa-check" aria-hidden="true"></i> Publish Book to Library';
        document.getElementById('duplicate-warning').hidden = true;
        document.getElementById('add-book-feedback').hidden = true;
        state.linkedSuggestion = null;
        document.getElementById('linked-suggestion-banner').hidden = true;
        updateCoverPreview();
        updatePdfValidation();
    }

    function openBookInEditor(book) {
        resetBookForm();
        document.getElementById('editing-book-id').value = book.id || '';
        document.getElementById('book-title').value = book.title || '';
        document.getElementById('book-author').value = book.author || '';
        document.getElementById('book-genre').value = book.genre || '';
        document.getElementById('book-description').value = book.description || '';
        document.getElementById('book-cover-url').value = book.coverImage || '';
        document.getElementById('book-details-url').value = book.detailsUrl || '';
        document.getElementById('book-pdf-url').value = book.downloadUrl || '';
        document.getElementById('save-book-btn').innerHTML = '<i class="fas fa-save" aria-hidden="true"></i> Save Book Changes';
        updateCoverPreview();
        updatePdfValidation();
        switchTab('add-book');
        document.getElementById('add-book-form').scrollIntoView({ behavior: 'smooth', block: 'start' });
    }

    // =========================================================================
    // TAB 3: Missing PDFs Quick-Add
    // =========================================================================
    function matchesCategory(bookGenre, selectedCategory) {
        if (!selectedCategory) return true;
        const lowerGenre = String(bookGenre || '').toLowerCase();
        const terms = CATEGORY_ALIASES[selectedCategory] || [selectedCategory];
        return terms.some((term) => lowerGenre.includes(term));
    }

    function setupMissingPdfsControls() {
        const search = document.getElementById('missing-pdfs-search');
        const category = document.getElementById('missing-pdfs-category');
        if (search) {
            let timer = null;
            search.addEventListener('input', () => {
                clearTimeout(timer);
                timer = setTimeout(() => renderMissingPdfsList(true), 160);
            });
        }
        if (category) {
            category.addEventListener('change', () => renderMissingPdfsList(true));
        }
    }

    function renderMissingPdfsList(resetLimit) {
        const container = document.getElementById('missing-pdfs-list');
        const pagination = document.getElementById('missing-pdfs-pagination');
        const searchInput = document.getElementById('missing-pdfs-search');
        const categorySelect = document.getElementById('missing-pdfs-category');
        if (!container || !pagination) return;

        if (resetLimit) state.missingPdfLimit = 30;

        const query = searchInput ? searchInput.value.trim().toLowerCase() : '';
        const selectedCategory = categorySelect ? categorySelect.value.toLowerCase() : '';

        const missingBooks = state.allBooks.filter((book) => {
            if (window.ZASDrive.isReadable(book.downloadUrl)) return false;
            const hay = `${book.title || ''} ${book.author || ''} ${book.genre || ''}`.toLowerCase();
            if (query && !hay.includes(query)) return false;
            if (!matchesCategory(book.genre, selectedCategory)) return false;
            return true;
        });

        if (missingBooks.length === 0) {
            const empty = document.createElement('div');
            empty.className = 'empty-box';
            empty.innerHTML = '<i class="fas fa-circle-check" aria-hidden="true"></i>All matching books already have a PDF link!';
            container.replaceChildren(empty);
            pagination.replaceChildren();
            return;
        }

        const shown = missingBooks.slice(0, state.missingPdfLimit);
        const fragment = document.createDocumentFragment();

        shown.forEach((book) => {
            const row = document.createElement('article');
            row.className = 'missing-pdf-row';

            const infoSide = document.createElement('div');
            infoSide.className = 'missing-pdf-book';
            const img = document.createElement('img');
            img.loading = 'lazy';
            img.decoding = 'async';
            img.alt = `Cover of ${book.title}`;
            img.src = book.coverImage || FALLBACK_COVER;
            img.addEventListener('error', () => { img.src = FALLBACK_COVER; }, { once: true });

            const meta = document.createElement('div');
            meta.className = 'missing-pdf-meta';
            const h3 = document.createElement('h3');
            h3.textContent = book.title;
            const author = document.createElement('p');
            author.textContent = book.author || 'Unknown Author';
            const genre = document.createElement('small');
            genre.textContent = book.genre || '';
            meta.append(h3, author, genre);
            infoSide.append(img, meta);

            const controls = document.createElement('div');
            controls.className = 'missing-pdf-controls';

            const bar = document.createElement('div');
            bar.className = 'quick-pdf-bar';

            const input = document.createElement('input');
            input.type = 'url';
            input.className = 'quick-pdf-input';
            input.placeholder = 'Paste Google Drive PDF link...';
            input.setAttribute('aria-label', `PDF link for ${book.title}`);

            const testBtn = document.createElement('button');
            testBtn.type = 'button';
            testBtn.className = 'btn btn-sm btn-secondary';
            testBtn.disabled = true;
            testBtn.innerHTML = '<i class="fas fa-eye" aria-hidden="true"></i> <span>Test</span>';

            const confirmBtn = document.createElement('button');
            confirmBtn.type = 'button';
            confirmBtn.className = 'btn btn-sm btn-success';
            confirmBtn.disabled = true;
            confirmBtn.innerHTML = '<i class="fas fa-check" aria-hidden="true"></i> <span>Confirm</span>';

            const status = document.createElement('span');
            status.className = 'quick-pdf-status';

            const validate = () => {
                const raw = input.value.trim();
                if (!raw) {
                    status.textContent = '';
                    status.className = 'quick-pdf-status';
                    testBtn.disabled = true;
                    confirmBtn.disabled = true;
                    return;
                }
                if (window.ZASDrive.extractDriveFileId(raw)) {
                    status.textContent = '✓ Google Drive PDF ready — click Confirm';
                    status.className = 'quick-pdf-status drive';
                    testBtn.disabled = false;
                    confirmBtn.disabled = false;
                } else if (window.ZASDrive.isReadable(raw)) {
                    status.textContent = '✓ Direct link ready — click Confirm';
                    status.className = 'quick-pdf-status direct';
                    testBtn.disabled = false;
                    confirmBtn.disabled = false;
                } else {
                    status.textContent = 'Enter a valid https:// Google Drive or PDF URL';
                    status.className = 'quick-pdf-status invalid';
                    testBtn.disabled = true;
                    confirmBtn.disabled = true;
                }
            };

            const savePdf = async () => {
                const url = input.value.trim();
                if (!window.ZASDrive.isReadable(url)) return;
                confirmBtn.disabled = true;
                confirmBtn.innerHTML = '<i class="fas fa-spinner fa-spin" aria-hidden="true"></i>';
                try {
                    await window.ZASData.updateBook(book.id, {
                        title: book.title,
                        author: book.author,
                        genre: book.genre,
                        description: book.description,
                        coverImage: book.coverImage,
                        detailsUrl: book.detailsUrl,
                        downloadUrl: url
                    });
                    showToast(`PDF added to "${book.title}"! Now readable online & downloadable.`, 'success');
                    await refreshAllData();
                } catch (err) {
                    showToast(err.message || 'Could not save PDF link.', 'error');
                    confirmBtn.disabled = false;
                    confirmBtn.innerHTML = '<i class="fas fa-check" aria-hidden="true"></i> <span>Confirm</span>';
                }
            };

            input.addEventListener('input', validate);
            input.addEventListener('keydown', (e) => {
                if (e.key === 'Enter' && !confirmBtn.disabled) {
                    e.preventDefault();
                    savePdf();
                }
            });
            testBtn.addEventListener('click', () => {
                const previewUrl = window.ZASDrive.getPreviewUrl(input.value.trim());
                if (!previewUrl) return;
                document.getElementById('test-pdf-frame').src = previewUrl;
                document.getElementById('testPdfModal').classList.add('active');
                document.getElementById('testPdfModal').setAttribute('aria-hidden', 'false');
            });
            confirmBtn.addEventListener('click', savePdf);

            bar.append(input, testBtn, confirmBtn);
            controls.append(bar, status);
            row.append(infoSide, controls);
            fragment.append(row);
        });

        container.replaceChildren(fragment);

        pagination.replaceChildren();
        const remaining = missingBooks.length - shown.length;
        if (remaining > 0) {
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'btn btn-secondary';
            btn.textContent = `Load ${Math.min(30, remaining)} More (${remaining} left)`;
            btn.addEventListener('click', () => {
                state.missingPdfLimit += 30;
                renderMissingPdfsList(false);
            });
            pagination.append(btn);
        }
    }

    // =========================================================================
    // TAB 4: Arrange Homepage Books Order
    // =========================================================================
    function setupFeaturedControls() {
        const search = document.getElementById('featured-search');
        const clearBtn = document.getElementById('clear-featured-btn');
        if (search) {
            let timer = null;
            search.addEventListener('input', () => {
                clearTimeout(timer);
                timer = setTimeout(renderFeaturedCandidates, 140);
            });
        }
        if (clearBtn) {
            clearBtn.addEventListener('click', async () => {
                if (!window.confirm('Reset homepage books back to the default order?')) return;
                await saveHomepageOrder([], 'Homepage reset to default order.');
            });
        }
    }

    function getFullOrderTitles() {
        return state.allBooks.map((b) => b.title);
    }

    async function saveHomepageOrder(nextTitles, toastMsg) {
        try {
            await window.ZASData.setHomepageOrder(nextTitles);
            showToast(toastMsg, 'success');
            await refreshAllData();
        } catch (err) {
            showToast(err.message || 'Could not update homepage order.', 'error');
        }
    }

    function renderFeaturedManager() {
        renderFeaturedPinned();
        renderFeaturedCandidates();
    }

    function renderFeaturedPinned() {
        const container = document.getElementById('featured-pinned-list');
        const moreWrap = document.getElementById('featured-more-wrap');
        if (!container) return;

        const shown = state.allBooks.slice(0, state.homepageOrderLimit);
        const pdfCount = state.allBooks.filter((b) => window.ZASDrive.isReadable(b.downloadUrl)).length;
        const fragment = document.createDocumentFragment();

        shown.forEach((book, idx) => {
            const hasPdf = window.ZASDrive.isReadable(book.downloadUrl);
            const groupStart = hasPdf ? 0 : pdfCount;
            const groupEnd = hasPdf ? Math.max(0, pdfCount - 1) : state.allBooks.length - 1;

            const row = document.createElement('div');
            row.className = 'featured-row';

            const rank = document.createElement('span');
            rank.className = `featured-rank-badge${idx < 16 ? ' page1' : ''}`;
            rank.textContent = `#${idx + 1}`;

            const img = document.createElement('img');
            img.className = 'featured-thumb';
            img.loading = 'lazy';
            img.alt = '';
            img.src = book.coverImage || FALLBACK_COVER;
            img.addEventListener('error', () => { img.src = FALLBACK_COVER; }, { once: true });

            const info = document.createElement('div');
            info.className = 'featured-book-info';
            const strong = document.createElement('strong');
            strong.textContent = book.title;
            if (idx < 16) {
                const tag = document.createElement('span');
                tag.className = 'page1-tag';
                tag.textContent = 'Page 1';
                strong.append(tag);
            }
            if (hasPdf) {
                const pdfTag = document.createElement('span');
                pdfTag.className = 'pdf-mini-tag';
                pdfTag.textContent = 'PDF';
                strong.append(pdfTag);
            }
            const small = document.createElement('small');
            small.textContent = book.author || '';
            info.append(strong, small);

            const actions = document.createElement('div');
            actions.className = 'featured-row-actions';

            if (idx > groupStart) {
                actions.append(createMiniBtn('btn-secondary', 'fa-angles-up', 'Top', hasPdf ? 'Move to #1 PDF' : 'Move to top of non-PDFs', async () => {
                    const next = getFullOrderTitles();
                    const [item] = next.splice(idx, 1);
                    next.splice(groupStart, 0, item);
                    await saveHomepageOrder(next, `Moved "${book.title}" to top of ${hasPdf ? 'PDF books' : 'non-PDF books'}.`);
                }));
                actions.append(createMiniBtn('btn-ghost', 'fa-arrow-up', '', 'Move up', async () => {
                    const next = getFullOrderTitles();
                    [next[idx - 1], next[idx]] = [next[idx], next[idx - 1]];
                    await saveHomepageOrder(next, `Moved "${book.title}" up to #${idx}.`);
                }));
            }

            if (idx < groupEnd) {
                actions.append(createMiniBtn('btn-ghost', 'fa-arrow-down', '', 'Move down', async () => {
                    const next = getFullOrderTitles();
                    [next[idx], next[idx + 1]] = [next[idx + 1], next[idx]];
                    await saveHomepageOrder(next, `Moved "${book.title}" down to #${idx + 2}.`);
                }));
                actions.append(createMiniBtn('btn-danger', 'fa-angles-down', 'Bottom', hasPdf ? 'Send to end of PDF books' : 'Send to bottom of list', async () => {
                    const next = getFullOrderTitles();
                    const [item] = next.splice(idx, 1);
                    next.splice(groupEnd, 0, item);
                    await saveHomepageOrder(next, `Sent "${book.title}" to the bottom of ${hasPdf ? 'PDF books' : 'non-PDF books'}.`);
                }));
            }

            row.append(rank, img, info, actions);
            fragment.append(row);
        });

        container.replaceChildren(fragment);

        if (moreWrap) {
            moreWrap.replaceChildren();
            const remaining = state.allBooks.length - shown.length;
            if (remaining > 0) {
                const btn = document.createElement('button');
                btn.type = 'button';
                btn.className = 'btn btn-secondary';
                btn.textContent = `Show ${Math.min(24, remaining)} More (${remaining} left)`;
                btn.addEventListener('click', () => {
                    state.homepageOrderLimit += 24;
                    renderFeaturedPinned();
                });
                moreWrap.append(btn);
            }
        }
    }

    function renderFeaturedCandidates() {
        const container = document.getElementById('featured-candidates-list');
        const searchInput = document.getElementById('featured-search');
        if (!container) return;

        const pdfCount = state.allBooks.filter((b) => window.ZASDrive.isReadable(b.downloadUrl)).length;
        const query = searchInput ? searchInput.value.trim().toLowerCase() : '';
        const matches = state.allBooks
            .map((book, idx) => ({ book, idx }))
            .filter(({ book }) => !query || `${book.title || ''} ${book.author || ''}`.toLowerCase().includes(query))
            .slice(0, 25);

        if (matches.length === 0) {
            const empty = document.createElement('div');
            empty.className = 'empty-box';
            empty.textContent = 'No books match your search.';
            container.replaceChildren(empty);
            return;
        }

        const fragment = document.createDocumentFragment();
        matches.forEach(({ book, idx }) => {
            const hasPdf = window.ZASDrive.isReadable(book.downloadUrl);
            const groupStart = hasPdf ? 0 : pdfCount;
            const groupEnd = hasPdf ? Math.max(0, pdfCount - 1) : state.allBooks.length - 1;

            const row = document.createElement('div');
            row.className = 'featured-candidate-row';

            const rank = document.createElement('span');
            rank.className = `featured-rank-badge${idx < 16 ? ' page1' : ''}`;
            rank.textContent = `#${idx + 1}`;

            const img = document.createElement('img');
            img.className = 'featured-thumb';
            img.loading = 'lazy';
            img.alt = '';
            img.src = book.coverImage || FALLBACK_COVER;
            img.addEventListener('error', () => { img.src = FALLBACK_COVER; }, { once: true });

            const info = document.createElement('div');
            info.className = 'featured-book-info';
            const strong = document.createElement('strong');
            strong.textContent = book.title;
            if (hasPdf) {
                const pdfTag = document.createElement('span');
                pdfTag.className = 'pdf-mini-tag';
                pdfTag.textContent = 'PDF';
                strong.append(pdfTag);
            }
            const small = document.createElement('small');
            small.textContent = book.author || '';
            info.append(strong, small);

            const actions = document.createElement('div');
            actions.className = 'featured-row-actions';

            if (idx > groupStart) {
                actions.append(createMiniBtn('btn-primary', 'fa-angles-up', hasPdf ? '#1' : 'Top', hasPdf ? 'Move to #1 PDF' : 'Move to top of non-PDFs', async () => {
                    const next = getFullOrderTitles();
                    const [item] = next.splice(idx, 1);
                    next.splice(groupStart, 0, item);
                    await saveHomepageOrder(next, `Moved "${book.title}" to top of ${hasPdf ? 'PDF books' : 'non-PDF books'}!`);
                }));
            }
            if (hasPdf && idx >= 16) {
                actions.append(createMiniBtn('btn-success', 'fa-arrow-up', 'Page 1', 'Move to Page 1 (#16)', async () => {
                    const next = getFullOrderTitles();
                    const [item] = next.splice(idx, 1);
                    const targetSlot = Math.min(15, groupEnd);
                    next.splice(targetSlot, 0, item);
                    await saveHomepageOrder(next, `Moved "${book.title}" onto Page 1 (#${targetSlot + 1})!`);
                }));
            } else if (idx < groupEnd) {
                actions.append(createMiniBtn('btn-danger', 'fa-angles-down', 'Bottom', hasPdf ? 'Send to end of PDF books' : 'Send to bottom', async () => {
                    const next = getFullOrderTitles();
                    const [item] = next.splice(idx, 1);
                    next.splice(groupEnd, 0, item);
                    await saveHomepageOrder(next, `Sent "${book.title}" to the bottom of ${hasPdf ? 'PDF books' : 'non-PDF books'}.`);
                }));
            }

            row.append(rank, img, info, actions);
            fragment.append(row);
        });

        container.replaceChildren(fragment);
    }

    function createMiniBtn(styleClass, iconClass, label, title, onClick) {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = `btn btn-sm ${styleClass}`;
        btn.title = title;
        btn.setAttribute('aria-label', title);
        btn.innerHTML = `<i class="fas ${iconClass}" aria-hidden="true"></i>${label ? ` <span>${label}</span>` : ''}`;
        btn.addEventListener('click', onClick);
        return btn;
    }

    // =========================================================================
    // TAB 5: Book Suggestions
    // =========================================================================
    function renderSuggestionsList() {
        const container = document.getElementById('suggestions-list');
        const list = state.suggestions.filter((s) => s.status === state.suggestionFilter);

        if (list.length === 0) {
            const empty = document.createElement('div');
            empty.className = 'empty-box';
            empty.innerHTML = `<i class="fas fa-lightbulb" aria-hidden="true"></i>No ${state.suggestionFilter} book suggestions.`;
            container.replaceChildren(empty);
            return;
        }

        const fragment = document.createDocumentFragment();
        list.forEach((sug) => {
            const card = document.createElement('article');
            card.className = 'item-card';

            const meta = document.createElement('div');
            meta.className = 'item-meta';

            const title = document.createElement('h3');
            title.textContent = sug.title;

            const author = document.createElement('p');
            author.className = 'item-student';
            author.textContent = sug.author ? `by ${sug.author}` : 'Author not specified';

            const student = document.createElement('p');
            student.className = 'field-hint';
            student.textContent = sug.studentName ? `Requested by: ${sug.studentName}` : 'Requested anonymously';

            const badge = document.createElement('span');
            badge.className = `item-badge ${sug.status}`;
            badge.textContent = sug.status;

            meta.append(title, author, student, badge);
            card.append(meta);

            if (sug.notes) {
                const notes = document.createElement('p');
                notes.className = 'item-quote';
                notes.textContent = sug.notes;
                card.append(notes);
            }

            const actions = document.createElement('div');
            actions.className = 'item-actions';

            if (sug.status === 'pending') {
                actions.append(createActionBtn('btn-primary', 'fa-magnifying-glass', 'Find & Add Book', async () => {
                    state.linkedSuggestion = sug;
                    document.getElementById('linked-suggestion-title').textContent = sug.title;
                    document.getElementById('linked-suggestion-banner').hidden = false;
                    const q = [sug.title, sug.author].filter(Boolean).join(' ');
                    document.getElementById('api-search-input').value = q;
                    switchTab('add-book');
                    await runBookApiSearch(q);
                }));

                actions.append(createActionBtn('btn-ghost', 'fa-xmark', 'Dismiss', async () => {
                    await window.ZASData.setSuggestionStatus(sug.id, 'dismissed', { title: sug.title });
                    showToast('Suggestion dismissed.', 'success');
                    refreshAllData();
                }));
            }

            actions.append(createActionBtn('btn-danger', 'fa-trash', 'Delete', async () => {
                if (!window.confirm(`Delete suggestion "${sug.title}"?`)) return;
                await window.ZASData.deleteSuggestion(sug.id, { title: sug.title });
                showToast('Suggestion deleted.', 'success');
                refreshAllData();
            }));

            card.append(actions);
            fragment.append(card);
        });
        container.replaceChildren(fragment);
    }

    // =========================================================================
    // TAB 4: Manage Catalog & Export
    // =========================================================================
    function setupCatalogControls() {
        const search = document.getElementById('catalog-search');
        const filter = document.getElementById('catalog-filter');
        const exportBooksBtn = document.getElementById('export-books-btn');
        const exportReviewsBtn = document.getElementById('export-reviews-btn');

        search.addEventListener('input', () => renderCatalogTable(true));
        filter.addEventListener('change', () => renderCatalogTable(true));

        exportBooksBtn.addEventListener('click', () => {
            const clean = state.allBooks.map(({ title, author, genre, description, coverImage, detailsUrl, downloadUrl }) => ({
                title, author, genre, description, coverImage, detailsUrl, downloadUrl
            }));
            const content = `// Exported from ZAS Library Dashboard on ${new Date().toISOString().slice(0, 10)}\nconst books = ${JSON.stringify(clean, null, 4)};\n`;
            downloadTextFile('books.js', content);
            showToast('Downloaded books.js!', 'success');
        });

        exportReviewsBtn.addEventListener('click', () => {
            const clean = state.reviews.approved.map(({ id, bookTitle, coverImage, rating, studentName, icon, quote }) => ({
                id,
                bookTitle,
                coverImage,
                rating,
                studentName,
                icon: icon || 'book',
                quote,
                status: 'approved'
            }));
            const content = `// Exported from ZAS Library Dashboard on ${new Date().toISOString().slice(0, 10)}\nconst initialReviews = ${JSON.stringify(clean, null, 4)};\n`;
            downloadTextFile('reviews.js', content);
            showToast('Downloaded reviews.js!', 'success');
        });
    }

    function renderCatalogTable(resetLimit) {
        const tbody = document.getElementById('catalog-tbody');
        const pagination = document.getElementById('catalog-pagination');
        const query = document.getElementById('catalog-search').value.trim().toLowerCase();
        const filter = document.getElementById('catalog-filter').value;

        if (resetLimit) state.catalogLimit = 50;

        const filtered = state.allBooks.filter((book) => {
            const hay = `${book.title || ''} ${book.author || ''} ${book.genre || ''}`.toLowerCase();
            if (query && !hay.includes(query)) return false;
            if (filter === 'dynamic' && book.source !== 'dynamic') return false;
            if (filter === 'missing-pdf' && window.ZASDrive.isReadable(book.downloadUrl)) return false;
            return true;
        });

        if (filtered.length === 0) {
            const tr = document.createElement('tr');
            const td = document.createElement('td');
            td.colSpan = 5;
            td.style.textAlign = 'center';
            td.style.padding = '2rem';
            td.style.color = '#94a3b8';
            td.textContent = 'No books match your filter.';
            tr.append(td);
            tbody.replaceChildren(tr);
            if (pagination) pagination.replaceChildren();
            return;
        }

        const shown = filtered.slice(0, state.catalogLimit);
        const fragment = document.createDocumentFragment();
        shown.forEach((book) => {
            const tr = document.createElement('tr');

            const bookTd = document.createElement('td');
            const cell = document.createElement('div');
            cell.className = 'table-book-cell';
            const img = document.createElement('img');
            img.loading = 'lazy';
            img.alt = '';
            img.src = book.coverImage || FALLBACK_COVER;
            img.addEventListener('error', () => { img.src = FALLBACK_COVER; }, { once: true });
            const text = document.createElement('div');
            const strong = document.createElement('strong');
            strong.textContent = book.title;
            const author = document.createElement('small');
            author.textContent = book.author || 'Unknown';
            text.append(strong, author);
            cell.append(img, text);
            bookTd.append(cell);

            const genreTd = document.createElement('td');
            genreTd.textContent = book.genre || '—';

            const pdfTd = document.createElement('td');
            const hasPdf = window.ZASDrive.isReadable(book.downloadUrl);
            const pdfBadge = document.createElement('span');
            pdfBadge.className = `item-badge ${hasPdf ? 'approved' : 'static'}`;
            pdfBadge.textContent = hasPdf ? 'PDF Ready' : 'Physical Only';
            pdfTd.append(pdfBadge);

            const srcTd = document.createElement('td');
            const srcBadge = document.createElement('span');
            srcBadge.className = `item-badge ${book.source === 'dynamic' ? 'dynamic' : 'static'}`;
            srcBadge.textContent = book.source === 'dynamic' ? 'Dashboard' : 'Archive';
            srcTd.append(srcBadge);

            const actTd = document.createElement('td');
            const actWrap = document.createElement('div');
            actWrap.className = 'table-actions';
            actWrap.append(createActionBtn('btn-secondary', 'fa-pen', 'Edit', () => openBookInEditor(book)));
            actWrap.append(createActionBtn('btn-danger', 'fa-trash', '', async () => {
                if (!window.confirm(`Remove "${book.title}" from the catalogue?`)) return;
                await window.ZASData.deleteBook(book.id, book.title);
                showToast(`Removed "${book.title}".`, 'success');
                refreshAllData();
            }));
            actTd.append(actWrap);

            tr.append(bookTd, genreTd, pdfTd, srcTd, actTd);
            fragment.append(tr);
        });
        tbody.replaceChildren(fragment);

        if (pagination) {
            pagination.replaceChildren();
            const remaining = filtered.length - shown.length;
            if (remaining > 0) {
                const btn = document.createElement('button');
                btn.type = 'button';
                btn.className = 'btn btn-secondary';
                btn.textContent = `Load ${Math.min(50, remaining)} More (${remaining} left)`;
                btn.addEventListener('click', () => {
                    state.catalogLimit += 50;
                    renderCatalogTable(false);
                });
                pagination.append(btn);
            }
        }
    }

    // =========================================================================
    // TAB 7: Admin Activity Logs
    // =========================================================================
    const LOG_META_MAP = {
        review_approved: { label: 'Review Approved', cls: 'review-ok', icon: 'fa-check', group: 'reviews' },
        review_rejected: { label: 'Review Rejected', cls: 'review-bad', icon: 'fa-ban', group: 'reviews' },
        review_pending: { label: 'Review Pending', cls: 'review-edit', icon: 'fa-clock', group: 'reviews' },
        review_updated: { label: 'Review Edited', cls: 'review-edit', icon: 'fa-pen', group: 'reviews' },
        review_deleted: { label: 'Review Deleted', cls: 'delete', icon: 'fa-trash', group: 'reviews' },
        book_added: { label: 'Book Added', cls: 'book', icon: 'fa-plus', group: 'books' },
        book_updated: { label: 'Book Updated', cls: 'book', icon: 'fa-pen', group: 'books' },
        book_deleted: { label: 'Book Deleted', cls: 'delete', icon: 'fa-trash', group: 'books' },
        pdf_added: { label: 'PDF Added', cls: 'pdf', icon: 'fa-file-pdf', group: 'books' },
        suggestion_added: { label: 'Suggestion Added', cls: 'suggestion', icon: 'fa-check', group: 'suggestions' },
        suggestion_dismissed: { label: 'Suggestion Dismissed', cls: 'suggestion', icon: 'fa-xmark', group: 'suggestions' },
        suggestion_pending: { label: 'Suggestion Pending', cls: 'suggestion', icon: 'fa-clock', group: 'suggestions' },
        suggestion_deleted: { label: 'Suggestion Deleted', cls: 'delete', icon: 'fa-trash', group: 'suggestions' },
        homepage_order_updated: { label: 'Order Updated', cls: 'order', icon: 'fa-arrow-down-short-wide', group: 'order' }
    };

    function formatTimestamp(val) {
        if (!val) return '';
        let ms = 0;
        if (typeof val === 'number') ms = val;
        else if (typeof val === 'string') ms = Date.parse(val);
        else if (typeof val.toMillis === 'function') ms = val.toMillis();
        else if (typeof val.seconds === 'number') ms = val.seconds * 1000;
        if (!ms || Number.isNaN(ms)) return '';
        try {
            return new Date(ms).toLocaleString(undefined, {
                month: 'short',
                day: 'numeric',
                year: 'numeric',
                hour: 'numeric',
                minute: '2-digit'
            });
        } catch {
            return new Date(ms).toISOString();
        }
    }

    function setupLogsControls() {
        const search = document.getElementById('logs-search');
        const filter = document.getElementById('logs-filter');
        const refreshBtn = document.getElementById('logs-refresh-btn');

        if (search) {
            let timer = null;
            search.addEventListener('input', () => {
                clearTimeout(timer);
                timer = setTimeout(renderActivityLogs, 140);
            });
        }
        if (filter) {
            filter.addEventListener('change', renderActivityLogs);
        }
        if (refreshBtn) {
            refreshBtn.addEventListener('click', async () => {
                refreshBtn.disabled = true;
                try {
                    if (window.ZASData && window.ZASData.getActivityLogs) {
                        state.activityLogs = await window.ZASData.getActivityLogs();
                    }
                    renderActivityLogs();
                    showToast('Activity logs refreshed.', 'success');
                } finally {
                    refreshBtn.disabled = false;
                }
            });
        }
    }

    function renderActivityLogs() {
        const container = document.getElementById('activity-logs-list');
        if (!container) return;

        const searchEl = document.getElementById('logs-search');
        const filterEl = document.getElementById('logs-filter');
        const query = searchEl ? searchEl.value.trim().toLowerCase() : '';
        const groupFilter = filterEl ? filterEl.value : 'all';

        const filtered = (state.activityLogs || []).filter((entry) => {
            const meta = LOG_META_MAP[entry.action] || { group: 'other', label: entry.action || 'Action' };
            if (groupFilter !== 'all' && meta.group !== groupFilter) return false;
            if (!query) return true;
            const hay = `${meta.label} ${entry.action || ''} ${entry.targetTitle || ''} ${entry.details || ''} ${entry.actorEmail || ''} ${entry.actorName || ''}`.toLowerCase();
            return hay.includes(query);
        });

        if (filtered.length === 0) {
            const empty = document.createElement('div');
            empty.className = 'empty-box';
            const icon = document.createElement('i');
            icon.className = 'fas fa-clock-rotate-left';
            icon.setAttribute('aria-hidden', 'true');
            const text = document.createElement('p');
            text.textContent = (state.activityLogs || []).length === 0
                ? 'No admin activity logged yet. Actions you take from now on will appear here automatically.'
                : 'No activity logs match your filter.';
            empty.append(icon, text);
            container.replaceChildren(empty);
            return;
        }

        const fragment = document.createDocumentFragment();
        filtered.forEach((entry) => {
            const meta = LOG_META_MAP[entry.action] || {
                label: entry.action || 'Action',
                cls: 'book',
                icon: 'fa-circle-info'
            };

            const row = document.createElement('article');
            row.className = 'log-row';

            const badge = document.createElement('span');
            badge.className = `log-badge ${meta.cls}`;
            const badgeIcon = document.createElement('i');
            badgeIcon.className = `fas ${meta.icon}`;
            badgeIcon.setAttribute('aria-hidden', 'true');
            badge.append(badgeIcon, document.createTextNode(meta.label));

            const body = document.createElement('div');
            body.className = 'log-body';
            const title = document.createElement('div');
            title.className = 'log-title';
            title.textContent = entry.targetTitle || meta.label;
            body.append(title);
            if (entry.details) {
                const details = document.createElement('div');
                details.className = 'log-details';
                details.textContent = entry.details;
                body.append(details);
            }

            const side = document.createElement('div');
            side.className = 'log-meta';
            const actor = document.createElement('span');
            actor.className = 'log-actor';
            actor.textContent = entry.actorEmail || entry.actorName || 'admin';
            const time = document.createElement('span');
            time.className = 'log-time';
            time.textContent = formatTimestamp(entry.createdAtMs || entry.createdAt) || 'Just now';
            side.append(actor, time);

            row.append(badge, body, side);
            fragment.append(row);
        });

        container.replaceChildren(fragment);
    }

    // =========================================================================
    // Modals & Helpers
    // =========================================================================
    function setupModals() {
        const editReviewForm = document.getElementById('edit-review-form');
        editReviewForm.addEventListener('submit', async (event) => {
            event.preventDefault();
            const id = document.getElementById('edit-review-id').value;
            try {
                await window.ZASData.updateReview(id, {
                    bookTitle: document.getElementById('edit-review-title').value.trim(),
                    rating: Number(document.getElementById('edit-review-rating').value) || 5,
                    studentName: document.getElementById('edit-review-student').value.trim(),
                    coverImage: document.getElementById('edit-review-cover').value.trim(),
                    quote: document.getElementById('edit-review-quote').value.trim(),
                    status: state.reviewFilter
                });
                closeModal('editReviewModal');
                showToast('Review updated!', 'success');
                refreshAllData();
            } catch (err) {
                showToast(err.message || 'Failed to update review.', 'error');
            }
        });

        document.querySelectorAll('[data-close-modal]').forEach((btn) => {
            btn.addEventListener('click', () => closeModal(btn.dataset.closeModal));
        });

        document.querySelectorAll('.modal-overlay').forEach((overlay) => {
            overlay.addEventListener('click', (event) => {
                if (event.target === overlay) closeModal(overlay.id);
            });
        });

        document.addEventListener('keydown', (event) => {
            if (event.key === 'Escape') {
                document.querySelectorAll('.modal-overlay.active').forEach((m) => closeModal(m.id));
            }
        });
    }

    function closeModal(modalId) {
        const modal = document.getElementById(modalId);
        if (!modal) return;
        modal.classList.remove('active');
        modal.setAttribute('aria-hidden', 'true');
        if (modalId === 'testPdfModal') {
            document.getElementById('test-pdf-frame').src = 'about:blank';
        }
    }

    function createActionBtn(styleClass, iconClass, label, onClick) {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = `btn btn-sm ${styleClass}`;
        if (!label) btn.setAttribute('aria-label', 'Delete');
        btn.innerHTML = `<i class="fas ${iconClass}" aria-hidden="true"></i>${label ? ` <span>${label}</span>` : ''}`;
        btn.addEventListener('click', onClick);
        return btn;
    }

    function downloadTextFile(filename, content) {
        const blob = new Blob([content], { type: 'text/javascript;charset=utf-8' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = filename;
        document.body.append(link);
        link.click();
        link.remove();
        URL.revokeObjectURL(url);
    }

    function showToast(message, type = 'success') {
        const container = document.getElementById('toast-container');
        const toast = document.createElement('div');
        toast.className = `toast ${type}`;
        const icon = document.createElement('i');
        icon.className = type === 'error' ? 'fas fa-circle-exclamation' : 'fas fa-circle-check';
        icon.setAttribute('aria-hidden', 'true');
        const span = document.createElement('span');
        span.textContent = message;
        toast.append(icon, span);
        container.append(toast);
        setTimeout(() => toast.remove(), 3800);
    }
})();
