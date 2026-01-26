
/**
 * Bulk Plant Manager
 * Logic for parsing and smart-resolving plant names from text blocks.
 */
class BulkManager {
    constructor(plantService) {
        this.service = plantService;
    }

    /**
     * Parses a raw text block into individual plant names.
     * Handles commas, newlines, bullet points, and numbers.
     * @param {string} text - The raw input text.
     * @returns {string[]} - Array of cleaned plant names.
     */
    parseRawText(text) {
        if (!text) return [];

        // 1. Normalize separators:
        // Replace bullet points (•), numbers (1.), and similar with newlines
        let cleaned = text
            .replace(/•/g, '\n')           // Bullet points
            .replace(/\d+\.\s/g, '\n')     // Numbered lists like "1. "
            .replace(/,/g, '\n')           // Commas
            .replace(/;/g, '\n')           // Semicolons
            .replace(/-/g, '\n');          // Hyphens (if used as bullets)

        // 2. Split by newline
        let lines = cleaned.split('\n');

        // 3. Clean and filter
        return lines
            .map(s => s.trim())
            .filter(s => s.length > 2 && !s.match(/^\d+$/)); // Remove empty or super short noise
    }

    /**
     * Compares parsed names against the database.
     * @param {string[]} names 
     * @returns {object} { found: [], unknown: [] }
     */
    smartResolve(names) {
        const found = [];
        const unknown = [];

        // Use a Set to avoid duplicates in the same batch
        const uniqueNames = [...new Set(names)];

        uniqueNames.forEach(rawName => {
            // Logic:
            // 1. Try exact match first
            // 2. Try partial search
            // 3. If multiple results, pick the most relevant (simplest heuristic: shortest name match or first result)
            
            const matches = this.service.search(rawName);

            if (matches && matches.length > 0) {
                // Determine best match
                // If we found something, we assume it's a "Known" plant.
                // We prefer an exact string match if exists.
                const exact = matches.find(m => m.name.toLowerCase() === rawName.toLowerCase());
                const match = exact || matches[0];

                found.push({
                    name: match.name,
                    originalName: rawName,
                    interval: match.interval,
                    fertilizer: match.fertilizer,
                    sunlight: match.sunlight,
                    img: match.img,
                    isMatch: true
                });
            } else {
                unknown.push({
                    name: rawName.charAt(0).toUpperCase() + rawName.slice(1), // Capitalize
                    interval: 7, // Default to medium
                    fertilizer: '',
                    sunlight: '',
                    notes: '',
                    isMatch: false
                });
            }
        });

        return { found, unknown };
    }
}
