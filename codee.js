(function () {
    // Future-ready CODEE schema for later admin/database integration:
    // { id, code, title, description, status, active, createdAt, updatedAt, additionalInfo }
    const VALID_CODE_LENGTHS = [4, 5];
    const TEMPORARY_TEST_RECORDS = [
        {
            id: 'TEMP-001',
            code: '4821',
            title: "CODEE' Test Entry",
            description: 'This is a temporary test entry used only to test the CODEE\' verification flow.',
            status: 'TEST / VALID',
            active: true,
            createdAt: '2026-09-08T00:00:00Z',
            updatedAt: '2026-09-08T00:00:00Z',
            additionalInfo: 'Temporary development record. Replace this later when the real database is connected.'
        }
    ];

    function normalizeCodeInput(value) {
        return String(value || '').replace(/\D/g, '');
    }

    function formatDisplayDate(dateString) {
        if (!dateString) return 'Not available';

        const date = new Date(dateString);
        if (Number.isNaN(date.getTime())) {
            return dateString;
        }

        return new Intl.DateTimeFormat('en-MY', {
            year: 'numeric',
            month: 'short',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        }).format(date);
    }

    function getSavedResult() {
        try {
            return JSON.parse(sessionStorage.getItem('codee_latest_result') || 'null');
        } catch (error) {
            return null;
        }
    }

    function saveResult(result) {
        sessionStorage.setItem('codee_latest_result', JSON.stringify(result));
    }

    function findCodeRecord(code) {
        const normalized = normalizeCodeInput(code);
        return TEMPORARY_TEST_RECORDS.find((record) => String(record.code) === normalized) || null;
    }

    function setMessage(messageElement, text, type) {
        if (!messageElement) return;

        messageElement.textContent = text;
        messageElement.className = 'codee-message';

        if (type === 'error') {
            messageElement.classList.add('codee-message-error');
        } else if (type === 'success') {
            messageElement.classList.add('codee-message-success');
        } else {
            messageElement.classList.add('codee-message-info');
        }
    }

    function setButtonLoading(button, isLoading, defaultLabel) {
        if (!button) return;

        if (isLoading) {
            button.disabled = true;
            button.dataset.originalText = button.textContent || defaultLabel;
            button.textContent = 'CHECKING...';
            button.classList.add('is-loading');
            return;
        }

        button.disabled = false;
        button.textContent = button.dataset.originalText || defaultLabel;
        button.classList.remove('is-loading');
    }

    function buildResultPayload(record, rawCode, isValid) {
        const verificationDate = new Date().toISOString();

        if (isValid && record) {
            return {
                valid: true,
                code: record.code,
                title: record.title,
                description: record.description,
                status: record.status,
                active: record.active,
                verificationDate,
                additionalInfo: record.additionalInfo,
                record: {
                    ...record,
                    createdAt: record.createdAt,
                    updatedAt: record.updatedAt
                }
            };
        }

        return {
            valid: false,
            code: normalizeCodeInput(rawCode),
            status: 'INVALID CODE',
            title: 'Verification failed',
            description: 'The code could not be verified. Please try again.',
            verificationDate,
            active: false,
            additionalInfo: 'This code does not exist in the current temporary test data.',
            record: null
        };
    }

    function handleCodeCheckSubmit(event) {
        event.preventDefault();

        const form = document.getElementById('codee-form');
        const input = document.getElementById('codee-input');
        const messageElement = document.getElementById('codee-message');
        const submitButton = form ? form.querySelector('button[type="submit"]') : null;

        if (!input || !form) return;

        const rawValue = input.value.trim();
        const normalizedValue = normalizeCodeInput(rawValue);

        if (!rawValue) {
            setMessage(messageElement, 'Please enter a CODEE\' code.', 'error');
            input.focus();
            return;
        }

        if (!/^\d+$/.test(rawValue)) {
            setMessage(messageElement, 'Only numeric digits are accepted.', 'error');
            input.focus();
            return;
        }

        if (!normalizedValue || !VALID_CODE_LENGTHS.includes(normalizedValue.length)) {
            setMessage(messageElement, 'Enter a valid CODEE\' code. Accepted format: 4–5 numeric digits.', 'error');
            input.focus();
            return;
        }

        setButtonLoading(submitButton, true, 'CHECK CODE');
        setMessage(messageElement, 'Checking code...', 'info');

        window.setTimeout(() => {
            const record = findCodeRecord(normalizedValue);
            const result = buildResultPayload(record, normalizedValue, Boolean(record));
            saveResult(result);
            window.location.href = '/codee/result';
        }, 700);
    }

    function renderResultPage() {
        const result = getSavedResult();
        const badge = document.getElementById('result-badge');
        const title = document.getElementById('result-title');
        const content = document.getElementById('result-content');
        const detailsLink = document.getElementById('details-link');

        if (!content) return;

        const safeResult = result || {
            valid: false,
            code: 'UNKNOWN',
            status: 'INVALID CODE',
            title: 'Verification failed',
            description: 'No valid result was found. Please try again.',
            verificationDate: new Date().toISOString(),
            additionalInfo: 'No data available.',
            record: null
        };

        if (badge) {
            badge.textContent = safeResult.valid ? 'VALID CODE' : 'INVALID CODE';
            badge.classList.toggle('codee-badge-success', !!safeResult.valid);
            badge.classList.toggle('codee-badge-error', !safeResult.valid);
        }

        if (title) {
            title.textContent = safeResult.valid ? 'CODEE\' RESULT' : 'CODEE\' RESULT';
        }

        if (safeResult.valid) {
            content.innerHTML = `
                <div class="codee-result-panel codee-result-panel-success">
                    <div class="codee-result-row">
                        <span class="codee-result-label">Verification Status</span>
                        <strong class="codee-result-value codee-status-success">${safeResult.status}</strong>
                    </div>
                    <div class="codee-result-row">
                        <span class="codee-result-label">Code</span>
                        <strong class="codee-result-value">${safeResult.code}</strong>
                    </div>
                    <div class="codee-result-row">
                        <span class="codee-result-label">Title / Name</span>
                        <strong class="codee-result-value">${safeResult.title}</strong>
                    </div>
                    <div class="codee-result-row">
                        <span class="codee-result-label">Description</span>
                        <strong class="codee-result-value">${safeResult.description}</strong>
                    </div>
                    <div class="codee-result-row">
                        <span class="codee-result-label">Verification Date</span>
                        <strong class="codee-result-value">${formatDisplayDate(safeResult.verificationDate)}</strong>
                    </div>
                    <div class="codee-result-row">
                        <span class="codee-result-label">Additional Information</span>
                        <strong class="codee-result-value">${safeResult.additionalInfo || 'No additional information available.'}</strong>
                    </div>
                </div>
            `;
        } else {
            content.innerHTML = `
                <div class="codee-result-panel codee-result-panel-error">
                    <div class="codee-result-row">
                        <span class="codee-result-label">Status</span>
                        <strong class="codee-result-value codee-status-error">INVALID CODE</strong>
                    </div>
                    <div class="codee-result-row">
                        <span class="codee-result-label">Submitted Code</span>
                        <strong class="codee-result-value">${safeResult.code || 'Unknown'}</strong>
                    </div>
                    <div class="codee-result-row">
                        <span class="codee-result-label">Message</span>
                        <strong class="codee-result-value">${safeResult.description}</strong>
                    </div>
                    <div class="codee-result-row">
                        <span class="codee-result-label">Try Again</span>
                        <strong class="codee-result-value">Use a valid CODEE\' code to continue.</strong>
                    </div>
                </div>
            `;
        }

        if (detailsLink) {
            detailsLink.style.display = safeResult.valid ? 'inline-flex' : 'none';
        }
    }

    function renderDetailsPage() {
        const result = getSavedResult();
        const detailsContainer = document.getElementById('details-content');
        if (!detailsContainer) return;

        if (!result || !result.valid || !result.record) {
            detailsContainer.innerHTML = `
                <div class="codee-empty-state">
                    <h3>No valid CODEE' record found.</h3>
                    <p>A valid code must be checked before details can be displayed.</p>
                    <a href="/codee" class="btn btn-primary">Return to CODEE'</a>
                </div>
            `;
            return;
        }

        const record = result.record;
        const detailRows = [
            ['Code Information', record.code],
            ['Status', record.status],
            ['Title / Name', record.title],
            ['Description', record.description],
            ['Verification Date', formatDisplayDate(result.verificationDate)],
            ['Active', record.active ? 'Yes' : 'No'],
            ['Created At', formatDisplayDate(record.createdAt)],
            ['Updated At', formatDisplayDate(record.updatedAt)]
        ];

        detailsContainer.innerHTML = `
            <div class="codee-detail-grid">
                ${detailRows.map(([label, value]) => `
                    <div class="codee-detail-item">
                        <span>${label}</span>
                        <strong>${value}</strong>
                    </div>
                `).join('')}
            </div>
            <div class="codee-extra-section">
                <h3>Additional Details</h3>
                <p>${record.additionalInfo || 'No extra information available yet.'}</p>
            </div>
        `;
    }

    document.addEventListener('DOMContentLoaded', function () {
        const form = document.getElementById('codee-form');
        if (form) {
            form.addEventListener('submit', handleCodeCheckSubmit);
            const input = document.getElementById('codee-input');
            const messageElement = document.getElementById('codee-message');
            if (input && messageElement) {
                input.addEventListener('input', function () {
                    if (messageElement.textContent) {
                        setMessage(messageElement, '', 'info');
                    }
                });
            }
        }

        if (document.getElementById('result-badge')) {
            renderResultPage();
        }

        if (document.getElementById('details-content')) {
            renderDetailsPage();
        }
    });
})();
