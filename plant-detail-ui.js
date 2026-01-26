
/**
 * Plant Detail UI Component
 * Displays detailed information about a plant before saving it to the collection.
 */
class PlantDetailUI {
    constructor(saveCallback) {
        this.saveCallback = saveCallback;
        this.currentPlant = null;
        this.init();
    }

    init() {
        if (!document.getElementById('plantDetailModal')) {
            const modal = document.createElement('div');
            modal.id = 'plantDetailModal';
            modal.className = 'modal detail-modal';
            modal.style.display = 'none'; // Hidden by default

            modal.innerHTML = `
                <div class="detail-card">
                    <button class="btn-close-detail" onclick="plantDetailUI.close()">×</button>
                    
                    <div class="detail-header">
                        <img id="detailImage" class="detail-hero-img" src="" alt="Plant Image">
                        <div class="detail-header-text">
                            <div class="detail-scientific" id="detailScient">Scientific Name</div>
                            <h2 class="detail-title" id="detailName">Plant Name</h2>
                            <p class="detail-desc" id="detailDesc">Description goes here...</p>
                        </div>
                    </div>

                    <div class="detail-grid">
                        <!-- Watering -->
                        <div class="detail-item">
                            <div class="icon-box water">
                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"/></svg>
                            </div>
                            <div>
                                <div class="label">Watering</div>
                                <div class="value" id="detailWater">Every 7 Days</div>
                            </div>
                        </div>

                        <!-- Sunlight -->
                        <div class="detail-item">
                            <div class="icon-box sun">
                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line></svg>
                            </div>
                            <div>
                                <div class="label">Sunlight</div>
                                <div class="value" id="detailSun">Indirect</div>
                            </div>
                        </div>

                        <!-- Maintenance -->
                        <div class="detail-item">
                            <div class="icon-box maintenance">
                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg>
                            </div>
                            <div>
                                <div class="label">Maintenance</div>
                                <div class="value" id="detailMaint">Low</div>
                            </div>
                        </div>

                        <!-- Growth Rate -->
                        <div class="detail-item">
                            <div class="icon-box growth">
                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19V5"/><path d="m5 12 7-7 7 7"/></svg>
                            </div>
                            <div>
                                <div class="label">Growth Rate</div>
                                <div class="value" id="detailGrowth">Medium</div>
                            </div>
                        </div>

                        <!-- Hardiness -->
                        <div class="detail-item">
                            <div class="icon-box map">
                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="3 11 22 2 13 21 11 13 3 11"/></svg>
                            </div>
                            <div>
                                <div class="label">Hardiness Zone</div>
                                <div class="value" id="detailZone">10a - 11b</div>
                            </div>
                        </div>
                    </div>

                    <div class="detail-actions">
                        <button class="btn-secondary" onclick="plantDetailUI.close()">Cancel</button>
                        <button class="btn-primary" onclick="plantDetailUI.save()">
                            Save to Collection
                        </button>
                    </div>
                </div>
            `;

            document.body.appendChild(modal);
        }
    }

    open(plantData) {
        this.currentPlant = plantData;

        // Populate Data
        document.getElementById('detailImage').src = plantData.image_url || 'https://loremflickr.com/400/300/plant';
        document.getElementById('detailName').textContent = plantData.common_name;
        document.getElementById('detailScient').textContent = plantData.scientific_name || '';
        document.getElementById('detailDesc').textContent = plantData.description || 'No description available for this plant.';

        document.getElementById('detailWater').textContent = `${plantData.watering_interval} Days (Est.)`;
        document.getElementById('detailSun').textContent = plantData.sunlight || 'Unknown';
        document.getElementById('detailMaint').textContent = plantData.maintenance || 'Unknown';
        document.getElementById('detailGrowth').textContent = plantData.growth_rate || 'Unknown';
        document.getElementById('detailZone').textContent = plantData.hardiness || 'N/A';

        document.getElementById('plantDetailModal').style.display = 'flex';
    }

    close() {
        document.getElementById('plantDetailModal').style.display = 'none';
        this.currentPlant = null;
    }

    save() {
        if (this.currentPlant && this.saveCallback) {
            // Set init timestamp here just in case, though service sets it too
            this.currentPlant.last_watered_at = Date.now();
            this.saveCallback(this.currentPlant);
            this.close();
        }
    }
}
