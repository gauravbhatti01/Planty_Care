// Plant Care Database Service
class PlantService {
    constructor() {
        // Embedded database to avoid CORS issues on local file:// execution
        this.plants = [
            // --- Common Houseplants ---
            { "name": "Snake Plant", "interval": 14, "fertilizer": "Every 2 months", "img": "snakeplant", "sunlight": "Low to Indirect Bright" },
            { "name": "Money Plant (Pothos)", "interval": 7, "fertilizer": "Monthly", "img": "moneyplant,pothos", "sunlight": "Indirect Bright" },
            { "name": "Areca Palm", "interval": 5, "fertilizer": "Monthly", "img": "arecapalm", "sunlight": "Indirect Bright" },
            { "name": "Aloe Vera", "interval": 14, "fertilizer": "Bi-annually", "img": "aloevera", "sunlight": "Direct Bright" },
            { "name": "Peace Lily", "interval": 6, "fertilizer": "Every 6 weeks", "img": "peacelily", "sunlight": "Low to Indirect Medium" },
            { "name": "Spider Plant", "interval": 6, "fertilizer": "Monthly", "img": "spiderplant", "sunlight": "Indirect Bright" },
            { "name": "Rubber Plant", "interval": 7, "fertilizer": "Monthly", "img": "rubberplant", "sunlight": "Bright Indirect" },
            { "name": "ZZ Plant", "interval": 14, "fertilizer": "Yearly", "img": "zzplant", "sunlight": "Low to Bright" },
            { "name": "Lucky Bamboo", "interval": 5, "fertilizer": "Monthly (Liquid)", "img": "luckybamboo", "sunlight": "Indirect Bright" },

            // --- Indian Medicinal & Sacred ---
            { "name": "Tulsi (Holy Basil)", "interval": 2, "fertilizer": "Monthly (Organic)", "img": "tulsi,plant", "sunlight": "Direct Bright" },
            { "name": "Neem Tree", "interval": 10, "fertilizer": "Yearly", "img": "neem,tree", "sunlight": "Direct Full Sun" },
            { "name": "Curry Leaf (Kadi Patta)", "interval": 4, "fertilizer": "Every 2 months", "img": "curryleaf,plant", "sunlight": "Direct Bright" },
            { "name": "Ashwagandha", "interval": 6, "fertilizer": "Quarterly", "img": "ashwagandha", "sunlight": "Direct Sun" },
            { "name": "Brahmi", "interval": 2, "fertilizer": "Monthly", "img": "brahmi,herb", "sunlight": "Partial/Moist" },
            { "name": "Mint (Pudina)", "interval": 2, "fertilizer": "Monthly", "img": "mint,herb", "sunlight": "Partial Shade" },
            { "name": "Coriander (Dhaniya)", "interval": 2, "fertilizer": "Monthly", "img": "coriander,herb", "sunlight": "Partial Sun" },
            { "name": "Betel Leaf (Paan)", "interval": 3, "fertilizer": "Monthly", "img": "betelleaf", "sunlight": "Partial Shade" },
            { "name": "Lemongrass", "interval": 4, "fertilizer": "Monthly", "img": "lemongrass", "sunlight": "Direct Sun" },

            // --- Indian Flowers ---
            { "name": "Marigold (Genda)", "interval": 3, "fertilizer": "Bi-weekly", "img": "marigold,flower", "sunlight": "Direct Bright" },
            { "name": "Mogra (Jasmine)", "interval": 4, "fertilizer": "Monthly (Flowering)", "img": "jasmine,mogra", "sunlight": "Direct Bright" },
            { "name": "Hibiscus (Gudhal)", "interval": 2, "fertilizer": "Monthly", "img": "hibiscus,flower", "sunlight": "Direct Bright" },
            { "name": "Rose (Desi Gulab)", "interval": 3, "fertilizer": "Monthly", "img": "redrose,flower", "sunlight": "Direct Bright" },
            { "name": "Champa (Plumeria)", "interval": 6, "fertilizer": "Monthly", "img": "plumeria,flower", "sunlight": "Direct Bright" },
            { "name": "Bougainvillea", "interval": 10, "fertilizer": "Monthly (Low N)", "img": "bougainvillea", "sunlight": "Direct Sun" },
            { "name": "Raat Rani (Night Jasmine)", "interval": 4, "fertilizer": "Monthly", "img": "nightjasmine", "sunlight": "Direct/Partial" },
            { "name": "Sadabahar (Periwinkle)", "interval": 4, "fertilizer": "Monthly", "img": "periwinkle,flower", "sunlight": "Direct Sun" },
            { "name": "Lotus (Kamal)", "interval": 1, "fertilizer": "Monthly (Pond)", "img": "lotus,flower", "sunlight": "Direct Sun (Water)" },
            { "name": "Aparajita (Butterfly Pea)", "interval": 4, "fertilizer": "Monthly", "img": "butterflypea,flower", "sunlight": "Direct/Partial" },

            // --- Indian Fruits & Trees ---
            { "name": "Mango Tree", "interval": 7, "fertilizer": "Seasonally", "img": "mangotree", "sunlight": "Direct Full Sun" },
            { "name": "Guava (Amrood)", "interval": 5, "fertilizer": "Quarterly", "img": "guava,tree", "sunlight": "Direct Full Sun" },
            { "name": "Pomegranate (Anar)", "interval": 5, "fertilizer": "Quarterly", "img": "pomegranate,tree", "sunlight": "Direct Full Sun" },
            { "name": "Papaya", "interval": 4, "fertilizer": "Monthly", "img": "papaya,tree", "sunlight": "Direct Full Sun" },
            { "name": "Banana Tree", "interval": 3, "fertilizer": "Monthly", "img": "bananatree", "sunlight": "Direct Sun" },
            { "name": "Coconut Tree", "interval": 5, "fertilizer": "Quarterly", "img": "coconut,tree", "sunlight": "Direct Sun" },
            { "name": "Chikoo (Sapodilla)", "interval": 6, "fertilizer": "Quarterly", "img": "chikoo,tree", "sunlight": "Direct Sun" },
            { "name": "Sitaphal (Custard Apple)", "interval": 6, "fertilizer": "Quarterly", "img": "custardapple,fruit", "sunlight": "Direct Sun" },
            { "name": "Jamun", "interval": 7, "fertilizer": "Yearly", "img": "jamun,tree", "sunlight": "Direct Sun" },
            { "name": "Amla (Gooseberry)", "interval": 7, "fertilizer": "Quarterly", "img": "amla,tree", "sunlight": "Direct Sun" },
            { "name": "Lemon (Nimbu)", "interval": 4, "fertilizer": "Monthly (Citrus)", "img": "lemontree", "sunlight": "Direct Sun" },
            { "name": "Orange (Santra)", "interval": 5, "fertilizer": "Monthly", "img": "orangetree", "sunlight": "Direct Sun" },
            { "name": "Jackfruit", "interval": 7, "fertilizer": "Yearly", "img": "jackfruit,tree", "sunlight": "Direct Sun" },
            { "name": "Tamarind (Imli)", "interval": 10, "fertilizer": "Yearly", "img": "tamarind,tree", "sunlight": "Direct Sun" },
            { "name": "Drumstick (Moringa)", "interval": 7, "fertilizer": "Monthly", "img": "drumstick,tree", "sunlight": "Direct Sun" },
            { "name": "Peepal Tree", "interval": 10, "fertilizer": "Yearly", "img": "peepaltree", "sunlight": "Direct Sun" },
            { "name": "Banyan Tree", "interval": 14, "fertilizer": "Yearly", "img": "banyantree", "sunlight": "Direct Sun" },
            { "name": "Ashoka Tree", "interval": 7, "fertilizer": "Yearly", "img": "ashokatree", "sunlight": "Direct Sun" }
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
