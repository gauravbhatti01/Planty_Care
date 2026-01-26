
/**
 * Perenual Plant Data Service
 * Integrated Plant Data & Management Service
 */
class PerenualService {
    constructor() {
        this.apiKey = PlantAPIConfig.API_KEY;
        this.baseUrl = PlantAPIConfig.API_ENDPOINT;
    }

    /**
     * Search for plants by common name.
     * @param {string} query 
     * @returns {Promise<Array>} List of plants
     */
    async searchPlants(query) {
        if (!query) return [];
        if (!this.apiKey || this.apiKey.startsWith('sk-Placeholder')) {
            console.warn("Invalid or missing API Key");
            // Return fallback or empty
            return [];
        }

        try {
            const url = `${this.baseUrl}/species-list?key=${this.apiKey}&q=${encodeURIComponent(query)}`;
            const response = await fetch(url);

            if (response.status === 429) {
                throw new Error("API Limit Reached. Data temporarily unavailable.");
            }

            const data = await response.json();
            return data.data || [];
        } catch (error) {
            console.error("Plant API Error:", error);
            throw error;
        }
    }

    /**
     * Get detailed info for a specific plant ID.
     * @param {number} id 
     * @returns {Promise<Object>} Mapped plant details
     */
    async getPlantDetails(id) {
        if (!id) return null;
        try {
            const url = `${this.baseUrl}/species/details/${id}?key=${this.apiKey}`;
            const response = await fetch(url);

            if (!response.ok) throw new Error("Failed to fetch details");

            const data = await response.json();
            return this._mapToInternalFormat(data);
        } catch (error) {
            console.error("Plant Details Error:", error);
            return null;
        }
    }

    /**
     * Maps API response to internal schema.
     * Schema: { id, user_id, api_plant_id, common_name, image_url, last_watered_at, watering_interval }
     */
    _mapToInternalFormat(apiData) {
        return {
            id: (typeof crypto !== 'undefined' && crypto.randomUUID) ? crypto.randomUUID() : `plant-${Date.now()}-${Math.floor(Math.random() * 1000)}`, // Robust ID generation
            user_id: 'local-user',
            api_plant_id: apiData.id,
            common_name: apiData.common_name,
            image_url: apiData.default_image?.regular_url || apiData.default_image?.original_url || '',
            last_watered_at: Date.now(), // Default to now on creation
            watering_interval: this._mapWateringToDays(apiData.watering),

            // Extra fields for UI but not strictly required by schema
            sunlight: Array.isArray(apiData.sunlight) ? apiData.sunlight.join(', ') : apiData.sunlight,
            description: apiData.description,
            scientific_name: apiData.scientific_name ? apiData.scientific_name[0] : '',
            maintenance: apiData.maintenance,
            growth_rate: apiData.growth_rate,
            hardiness: apiData.hardiness ? `${apiData.hardiness.min} - ${apiData.hardiness.max}` : 'N/A'
        };
    }

    /**
     * Convert watering string to days.
     * Frequent -> 3 days
     * Average -> 7 days
     * Minimum -> 14 days
     * None -> 21 days
     */
    _mapWateringToDays(wateringString) {
        if (!wateringString) return 7; // Default

        const w = wateringString.toLowerCase().trim();

        // Exact Keywords
        if (w === 'frequent') return 3;
        if (w === 'average') return 7;
        if (w === 'minimum') return 14;
        if (w === 'none') return 30;

        // Partial Matches
        if (w.includes('frequent')) return 3;
        if (w.includes('average')) return 7;
        if (w.includes('minimum')) return 14;
        if (w.includes('none')) return 21;

        // Upgrade/Paywall message handling -> Default to Average
        if (w.includes('upgrade') || w.includes('premium')) return 7;

        return 7; // Fallback
    }

    /**
     * Logic & Alerts Helper: Calculate Next Water Date
     * @param {number|string} lastWateredAt - Timestamp
     * @param {number} intervalDays 
     * @returns {Date} Next water date object
     */
    static calculateNextWaterDate(lastWateredAt, intervalDays) {
        const last = new Date(lastWateredAt);
        const next = new Date(last.getTime() + (intervalDays * 24 * 60 * 60 * 1000));
        return next;
    }

    /**
     * Check if plant needs attention (Visual State trigger).
     * @param {number|string} lastWateredAt 
     * @param {number} intervalDays 
     * @returns {boolean}
     */
    static needsAttention(lastWateredAt, intervalDays) {
        const next = this.calculateNextWaterDate(lastWateredAt, intervalDays);
        const now = new Date();
        return now > next;
    }
}

const perenualService = new PerenualService();
