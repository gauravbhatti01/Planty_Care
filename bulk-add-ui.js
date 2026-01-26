
/**
 * Bulk Add UI Component
 * Handles the "Review & Refine" visuals and user interaction.
 */
class BulkAddUI {
    constructor(bulkManager, onSave) {
        this.manager = bulkManager;
        this.onSave = onSave; // Callback when finalize is clicked

        this.state = {
            step: 'input', // 'input' | 'review'
            found: [],
            unknown: []
        };

        this.init();
    }

    init() {
        // Create Modal Elements if not exist
        if (!document.getElementById('bulkModal')) {
            this.createModal();
        }
    }

    createModal() {
        const modal = document.createElement('div');
        modal.id = 'bulkModal';
        modal.className = 'modal bulk-modal'; // reusing modal class + new specific class
        modal.style.display = 'none';

        modal.innerHTML = `
            <div class="bulk-modal-content">
                <div class="bulk-header">
                    <h2>🌿 Bulk Add Plants</h2>
                    <button class="btn-close" onclick="bulkAddUI.close()">×</button>
                </div>
                <div id="bulkBody" class="bulk-body">
                    <!-- Dynamic Content -->
                </div>
            </div>
        `;

        document.body.appendChild(modal);
    }

    open() {
        this.state.step = 'input';
        this.state.found = [];
        this.state.unknown = [];
        this.render();
        document.getElementById('bulkModal').style.display = 'flex';
    }

    close() {
        document.getElementById('bulkModal').style.display = 'none';
    }

    render() {
        const body = document.getElementById('bulkBody');

        if (this.state.step === 'input') {
            body.innerHTML = `
                <div class="bulk-step-input">
                    <p class="bulk-instruction">Paste your plant list below. We accept commas, bullets, or new lines.</p>
                    <textarea id="bulkInputText" class="bulk-textarea" placeholder="e.g.\nSnake Plant\nMonstera\nFiddle Leaf Fig\n..."></textarea>
                    <div class="bulk-footer">
                        <button class="btn-secondary" onclick="bulkAddUI.close()">Cancel</button>
                        <button class="btn-primary" onclick="bulkAddUI.analyze()">Analyze List →</button>
                    </div>
                </div>
            `;
        } else if (this.state.step === 'review') {
            body.innerHTML = `
                <div class="bulk-step-review">
                    <div class="bulk-lists-container">
                        <!-- Found Section -->
                        <div class="bulk-section found-section">
                            <h3 class="bulk-section-title">
                                <span class="icon">✅</span> Found (${this.state.found.length})
                            </h3>
                            <div class="bulk-list">
                                ${this.state.found.map((p, i) => `
                                    <div class="bulk-card found">
                                        <img src="${p.img.includes('http') ? p.img : 'https://loremflickr.com/40/40/' + p.img}" class="bulk-thumb">
                                        <div class="bulk-info">
                                            <div class="name">${p.name}</div>
                                            <div class="meta">${p.interval} days • ${p.sunlight}</div>
                                        </div>
                                        <button class="btn-remove" onclick="bulkAddUI.removeItem('found', ${i})">×</button>
                                    </div>
                                `).join('')}
                                ${this.state.found.length === 0 ? '<div class="empty-msg">No existing matches found.</div>' : ''}
                            </div>
                        </div>

                        <!-- Unknown Section -->
                        <div class="bulk-section unknown-section">
                            <h3 class="bulk-section-title">
                                <span class="icon">📝</span> Needs Info (${this.state.unknown.length})
                            </h3>
                            <div class="bulk-list">
                                ${this.state.unknown.map((p, i) => `
                                    <div class="bulk-card unknown">
                                        <div class="bulk-form-row">
                                            <label>Name</label>
                                            <input type="text" class="input-field small" value="${p.name}" onchange="bulkAddUI.updateUnknown(${i}, 'name', this.value)">
                                        </div>
                                        <div class="bulk-form-row">
                                            <label>Water (days)</label>
                                            <input type="number" class="input-field small" value="${p.interval}" onchange="bulkAddUI.updateUnknown(${i}, 'interval', this.value)">
                                        </div>
                                        <div class="bulk-form-row">
                                            <label>Notes / Fertilizer</label>
                                            <input type="text" class="input-field small" placeholder="Optional notes..." value="${p.notes || ''}" onchange="bulkAddUI.updateUnknown(${i}, 'notes', this.value)">
                                        </div>
                                        <button class="btn-remove-row" onclick="bulkAddUI.removeItem('unknown', ${i})">Remove</button>
                                    </div>
                                `).join('')}
                                ${this.state.unknown.length === 0 ? '<div class="empty-msg">No unknown plants.</div>' : ''}
                            </div>
                        </div>
                    </div>
                    
                    <div class="bulk-footer">
                        <button class="btn-secondary" onclick="bulkAddUI.backToInput()">← Back</button>
                        <button class="btn-primary" onclick="bulkAddUI.finalize()">Finalize Garden (${this.state.found.length + this.state.unknown.length})</button>
                    </div>
                </div>
            `;
        }
    }

    analyze() {
        const text = document.getElementById('bulkInputText').value;
        if (!text.trim()) return alert("Please enter some text!");

        const names = this.manager.parseRawText(text);
        const result = this.manager.smartResolve(names);

        this.state.found = result.found;
        this.state.unknown = result.unknown;
        this.state.step = 'review';
        this.render();
    }

    backToInput() {
        this.state.step = 'input';
        this.render();
    }

    removeItem(listFormatted, index) {
        // listFormatted is string 'found' or 'unknown'
        if (listFormatted === 'found') {
            this.state.found.splice(index, 1);
        } else {
            this.state.unknown.splice(index, 1);
        }
        this.render();
    }

    updateUnknown(index, field, value) {
        this.state.unknown[index][field] = value;
    }

    finalize() {
        // Combine lists
        // Need to format unknown plants to match the system structure
        const unknownFormatted = this.state.unknown.map(p => ({
            name: p.name,
            interval: parseInt(p.interval) || 7,
            fertilizer: p.notes || "Standard Mix",
            sunlight: "Indirect", // Default
            img: `https://loremflickr.com/400/300/${p.name},plant`,
            lastDone: Date.now()
        }));

        const foundFormatted = this.state.found.map(p => ({
            name: p.name,
            interval: p.interval,
            fertilizer: p.fertilizer,
            sunlight: p.sunlight,
            img: p.img.includes('http') ? p.img : `https://loremflickr.com/400/300/${p.img}`,
            lastDone: Date.now()
        }));

        const all = [...foundFormatted, ...unknownFormatted];

        if (this.onSave) {
            this.onSave(all);
        }

        this.close();
        // Optional success animation/alert could go here
    }
}
