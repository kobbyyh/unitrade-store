/**
 * University Service
 * Handles loading and managing universities from Firebase web_universities collection
 */

class UniversityService {
    constructor() {
        this.universities = [];
        this.isLoaded = false;
        this.loadPromise = null;
    }

    /**
     * Load universities from Firebase web_universities collection
     * @returns {Promise<Array>} Array of university objects
     */
    async loadUniversities() {
        // Return cached data if already loaded
        if (this.isLoaded) {
            return this.universities;
        }

        // Return existing promise if already loading
        if (this.loadPromise) {
            return this.loadPromise;
        }

        this.loadPromise = this._fetchUniversities();
        return this.loadPromise;
    }

    /**
     * Fetch universities from Firebase
     * @private
     */
    async _fetchUniversities() {
        try {
            console.log('🔄 Loading universities from Firebase...');
            
            // Import Firebase functions
            const { collection, getDocs, query, orderBy } = await import('https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js');
            
            // Get database instance
            const db = window.db || window.firebase?.firestore();
            if (!db) {
                throw new Error('Firebase not initialized');
            }

            // Query universities collection
            const universitiesRef = collection(db, 'web_universities');
            const q = query(universitiesRef, orderBy('name', 'asc'));
            const snapshot = await getDocs(q);
            
            this.universities = [];
            snapshot.forEach(doc => {
                const data = doc.data();
                this.universities.push({
                    id: doc.id,
                    value: data.value || data.id,
                    name: data.name,
                    domain: data.domain || '',
                    isActive: data.isActive !== false // Default to true if not specified
                });
            });

            // Filter only active universities
            this.universities = this.universities.filter(uni => uni.isActive);
            
            this.isLoaded = true;
            console.log('✅ Loaded', this.universities.length, 'universities from Firebase');
            
            return this.universities;
            
        } catch (error) {
            console.error('❌ Error loading universities:', error);
            
            // Fallback to hardcoded list if Firebase fails
            this.universities = this._getFallbackUniversities();
            this.isLoaded = true;
            
            console.log('⚠️ Using fallback university list');
            return this.universities;
        }
    }

    /**
     * Get fallback university list if Firebase fails
     * @private
     */
    _getFallbackUniversities() {
        return [
            { value: 'university-of-ghana', name: 'University of Ghana', domain: 'ug.edu.gh' },
            { value: 'knust', name: 'Kwame Nkrumah University of Science and Technology', domain: 'knust.edu.gh' },
            { value: 'university-of-cape-coast', name: 'University of Cape Coast', domain: 'ucc.edu.gh' },
            { value: 'university-of-education', name: 'University of Education, Winneba', domain: 'uew.edu.gh' },
            { value: 'ashesi-university', name: 'Ashesi University', domain: 'ashesi.edu.gh' },
            { value: 'central-university', name: 'Central University', domain: 'central.edu.gh' },
            { value: 'presbyterian-university', name: 'Presbyterian University', domain: 'presbyuniversity.edu.gh' },
            { value: 'valley-view-university', name: 'Valley View University', domain: 'vvu.edu.gh' },
            { value: 'methodist-university', name: 'Methodist University', domain: 'methodistuniversity.edu.gh' },
            { value: 'other', name: 'Other', domain: '' }
        ];
    }

    /**
     * Populate a select element with universities
     * @param {string} selectId - ID of the select element
     * @param {string} placeholder - Placeholder text for the select
     */
    async populateSelect(selectId, placeholder = 'Select your university') {
        try {
            const select = document.getElementById(selectId);
            if (!select) {
                console.error('Select element not found:', selectId);
                return;
            }

            // Clear existing options
            select.innerHTML = `<option value="">${placeholder}</option>`;

            // Load universities
            const universities = await this.loadUniversities();

            // Add university options
            universities.forEach(uni => {
                const option = document.createElement('option');
                option.value = uni.value;
                option.textContent = uni.name;
                select.appendChild(option);
            });

            console.log('✅ Populated select with', universities.length, 'universities');
            
        } catch (error) {
            console.error('❌ Error populating select:', error);
        }
    }

    /**
     * Get university name by value
     * @param {string} value - University value
     * @returns {string} University name
     */
    async getUniversityName(value) {
        const universities = await this.loadUniversities();
        const university = universities.find(uni => uni.value === value);
        return university ? university.name : value;
    }

    /**
     * Get university domain by value
     * @param {string} value - University value
     * @returns {string} University domain
     */
    async getUniversityDomain(value) {
        const universities = await this.loadUniversities();
        const university = universities.find(uni => uni.value === value);
        return university ? university.domain : '';
    }

    /**
     * Update email placeholder based on selected university
     * @param {string} universityValue - Selected university value
     * @param {string} emailInputId - ID of email input element
     */
    async updateEmailPlaceholder(universityValue, emailInputId) {
        try {
            const emailInput = document.getElementById(emailInputId);
            if (!emailInput) return;

            const domain = await this.getUniversityDomain(universityValue);
            
            if (domain) {
                emailInput.placeholder = `your.email@${domain}`;
            } else {
                emailInput.placeholder = 'your.email@university.edu';
            }
        } catch (error) {
            console.error('❌ Error updating email placeholder:', error);
        }
    }

    /**
     * Refresh universities from Firebase (useful for admin updates)
     */
    async refreshUniversities() {
        this.isLoaded = false;
        this.loadPromise = null;
        return await this.loadUniversities();
    }
}

// Create global instance
window.universityService = new UniversityService();

// Export for module usage
if (typeof module !== 'undefined' && module.exports) {
    module.exports = UniversityService;
}



