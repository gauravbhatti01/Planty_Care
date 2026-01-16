// Plant Care Database Service
class PlantService {
    constructor() {
        // Embedded database to avoid CORS issues on local file:// execution
        this.plants = [
            { "name": "Snake Plant", "interval": 14, "fertilizer": "Every 2 months (Spring/Summer)", "img": "snakeplant", "sunlight": "Low to Indirect Bright" },
            { "name": "Pothos", "interval": 6, "fertilizer": "Monthly (Spring-Fall)", "img": "pothos,plant", "sunlight": "Low to Bright Indirect" },
            { "name": "ZZ Plant", "interval": 14, "fertilizer": "Once or twice a year", "img": "zzplant", "sunlight": "Low to Bright Indirect" },
            { "name": "Spider Plant", "interval": 6, "fertilizer": "Monthly (Spring/Summer)", "img": "spiderplant", "sunlight": "Indirect Bright" },
            { "name": "Peace Lily", "interval": 6, "fertilizer": "Every 6 weeks", "img": "peacelily", "sunlight": "Low to Indirect Medium" },
            { "name": "Monstera", "interval": 6, "fertilizer": "Monthly (Spring/Summer)", "img": "monstera,plant", "sunlight": "Bright Indirect" },
            { "name": "Rubber Plant", "interval": 6, "fertilizer": "Monthly (Spring/Summer)", "img": "rubberplant", "sunlight": "Bright Indirect" },
            { "name": "Aloe Vera", "interval": 14, "fertilizer": "Once a year (Spring)", "img": "aloe,plant", "sunlight": "Direct Bright" },
            { "name": "Philodendron", "interval": 6, "fertilizer": "Monthly (Spring/Summer)", "img": "philodendron,plant", "sunlight": "Indirect Bright" },
            { "name": "Lavender", "interval": 7, "fertilizer": "Once in Spring", "img": "lavender,flower", "sunlight": "Direct Bright" },
            { "name": "Rosemary", "interval": 7, "fertilizer": "Once in Spring", "img": "rosemary,plant", "sunlight": "Direct Bright" },
            { "name": "Basil", "interval": 3, "fertilizer": "Every 2 weeks", "img": "basil,herb", "sunlight": "Direct Bright" },
            { "name": "Orchid", "interval": 7, "fertilizer": "Every 2 weeks (Weakly)", "img": "orchid,flower", "sunlight": "Indirect Bright" },
            { "name": "Boston Fern", "interval": 3, "fertilizer": "Monthly (Spring/Summer)", "img": "bostonfern", "sunlight": "Indirect Medium" },
            { "name": "Fiddle Leaf Fig", "interval": 7, "fertilizer": "Monthly (Spring/Summer)", "img": "fiddleleaffig,plant", "sunlight": "Bright Indirect" },
            { "name": "Jade Plant", "interval": 14, "fertilizer": "Every 2 months (Spring/Summer)", "img": "jadeplant", "sunlight": "Direct Bright" },
            { "name": "English Ivy", "interval": 6, "fertilizer": "Monthly (Spring/Summer)", "img": "englishivy", "sunlight": "Medium to Bright Indirect" },
            { "name": "Calathea", "interval": 3, "fertilizer": "Monthly (Spring/Summer)", "img": "calathea,plant", "sunlight": "Indirect Medium" },
            { "name": "Bromeliad", "interval": 7, "fertilizer": "Monthly (Weakly)", "img": "bromeliad", "sunlight": "Bright Indirect" },
            { "name": "Cactus", "interval": 21, "fertilizer": "Once in Spring", "img": "cactus,plant", "sunlight": "Direct Bright" },
            { "name": "Succulent Mix", "interval": 14, "fertilizer": "Monthly (Spring/Summer)", "img": "succulent,plant", "sunlight": "Direct Bright" },
            { "name": "African Violet", "interval": 5, "fertilizer": "Every 2 weeks", "img": "africanviolet", "sunlight": "Indirect Bright" },
            { "name": "Begonia", "interval": 4, "fertilizer": "Every 2 weeks", "img": "begonia", "sunlight": "Indirect Bright" },
            { "name": "Prayer Plant", "interval": 3, "fertilizer": "Monthly (Spring/Summer)", "img": "prayerplant", "sunlight": "Indirect Medium" },
            { "name": "Air Plant", "interval": 7, "fertilizer": "Monthly (Spray)", "img": "airplant", "sunlight": "Bright Indirect" }
        ];
        this.isLoaded = true;
    }

    // Initialize - no async fetch needed
    async init() {
        console.log(`Plant database active: ${this.plants.length} plants`);
    }

    // Search for plants by name
    search(query) {
        if (!query) return [];
        const val = query.toLowerCase();
        return this.plants.filter(p => p.name.toLowerCase().includes(val));
    }

    // Get specific plant details
    getPlantInfo(name) {
        return this.plants.find(p => p.name === name);
    }

    // Format interval for display
    getIntervalLabel(interval) {
        if (interval <= 3) return "High Water";
        if (interval <= 7) return "Medium Water";
        return "Low Water";
    }

    // Get fertilizer recommendation
    getFertilizer(interval) {
        if (interval <= 3) return "Every 2 weeks (Liquid)";
        if (interval <= 7) return "Monthly (All-purpose)";
        return "Seasonally (Slow-release)";
    }

    // Get sunlight recommendation
    getSunlight(interval) {
        if (interval <= 3) return "Bright Indirect to Direct";
        if (interval <= 7) return "Partial Shade to Indirect";
        return "Direct Bright (Drought tolerant)";
    }

    // Simulate searching the internet for plant information
    async searchOnline(query) {
        if (!query) return null;

        console.log(`🌐 Searching internet for: ${query}...`);

        // Simulate network delay
        await new Promise(resolve => setTimeout(resolve, 1500));

        // Basic heuristic for common plants if not in local DB
        const q = query.toLowerCase();

        if (q.includes('fiddle') || q.includes('lyrata')) {
            return { name: "Fiddle Leaf Fig", interval: 7, fertilizer: "Monthly (Spring/Summer)", sunlight: "Bright Indirect", img: "fiddleleaffig,plant" };
        }
        if (q.includes('monstera') || q.includes('delicious')) {
            return { name: "Monstera Deliciosa", interval: 7, fertilizer: "Monthly", sunlight: "Bright Indirect", img: "monstera,plant" };
        }
        if (q.includes('lavender')) {
            return { name: "Lavender", interval: 7, fertilizer: "Once in Spring", sunlight: "Full Sun", img: "lavender,flower" };
        }
        if (q.includes('rose')) {
            return { name: "Rose", interval: 3, fertilizer: "Every 2 weeks", sunlight: "Full Sun", img: "rose,flower" };
        }
        if (q.includes('mint') || q.includes('herb')) {
            return { name: "Mint", interval: 2, fertilizer: "Monthly", sunlight: "Partial Sun", img: "mint,herb" };
        }

        // Generic fallback for unknown plants
        return {
            name: query.charAt(0).toUpperCase() + query.slice(1),
            interval: 7,
            fertilizer: "Monthly (Balanced)",
            sunlight: "Indirect Bright",
            img: `${query},plant`,
            isGeneric: true
        };
    }
}

const plantService = new PlantService();
// Initialize on script load
plantService.init();
