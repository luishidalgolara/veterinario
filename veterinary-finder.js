// VetCare Pro - Veterinary Finder System
class VeterinaryFinder {
    constructor() {
        this.veterinaries = [];
        this.filteredVeterinaries = [];
        this.currentView = 'list';
        this.selectedVet = null;
        this.userLocation = null;
        this.map = null;
        this.mapMarkers = [];
        this.currentFilters = {
            search: '',
            distance: '',
            specialty: '',
            rating: ''
        };
        
        this.init();
    }

    init() {
        this.loadVeterinaries();
        this.setupEventListeners();
        this.setupMap();
        this.getUserLocation();
        this.updateStats();
        
        console.log('🏥 Veterinary Finder System Initialized');
    }

    // Load veterinaries from data
    loadVeterinaries() {
        if (typeof veterinaryDatabase !== 'undefined') {
            this.veterinaries = veterinaryDatabase;
            this.filteredVeterinaries = [...this.veterinaries];
            this.renderVeterinaries();
            this.updateMapMarkers();
        } else {
            console.error('Veterinary database not loaded');
            this.showNoResults('Error al cargar las veterinarias');
        }
    }

    // Setup event listeners
    setupEventListeners() {
        // Search input
        const searchInput = document.getElementById('vetSearch');
        if (searchInput) {
            searchInput.addEventListener('input', (e) => {
                this.currentFilters.search = e.target.value;
                this.debounceFilter();
            });
        }

        // Filter selects
        const filters = ['distanceFilter', 'specialtyFilter', 'ratingFilter'];
        filters.forEach(filterId => {
            const filterElement = document.getElementById(filterId);
            if (filterElement) {
                filterElement.addEventListener('change', (e) => {
                    const filterType = filterId.replace('Filter', '');
                    this.currentFilters[filterType] = e.target.value;
                    this.applyFilters();
                });
            }
        });

        // View toggles
        document.querySelectorAll('.view-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                this.switchView(e.target.dataset.view);
            });
        });

        // Add veterinary form
        const addVetForm = document.getElementById('addVetForm');
        if (addVetForm) {
            addVetForm.addEventListener('submit', (e) => this.handleAddVeterinary(e));
        }

        // Send case form
        const sendCaseForm = document.getElementById('sendCaseForm');
        if (sendCaseForm) {
            sendCaseForm.addEventListener('submit', (e) => this.handleSendCase(e));
        }
    }

    // Debounced filter function
    debounceFilter() {
        clearTimeout(this.filterTimeout);
        this.filterTimeout = setTimeout(() => {
            this.applyFilters();
        }, 300);
    }

    // Apply all filters
    applyFilters() {
        let filtered = [...this.veterinaries];

        // Search filter
        if (this.currentFilters.search) {
            const searchTerm = this.currentFilters.search.toLowerCase();
            filtered = filtered.filter(vet => 
                vet.name.toLowerCase().includes(searchTerm) ||
                vet.specialty.toLowerCase().includes(searchTerm) ||
                vet.address.toLowerCase().includes(searchTerm) ||
                vet.description.toLowerCase().includes(searchTerm)
            );
        }

        // Distance filter
        if (this.currentFilters.distance && this.userLocation) {
            const maxDistance = parseFloat(this.currentFilters.distance);
            filtered = filtered.filter(vet => {
                const distance = this.calculateDistance(
                    this.userLocation.lat,
                    this.userLocation.lng,
                    vet.coordinates.lat,
                    vet.coordinates.lng
                );
                return distance <= maxDistance;
            });
        }

        // Specialty filter
        if (this.currentFilters.specialty) {
            filtered = filtered.filter(vet => 
                vet.specialty === this.currentFilters.specialty ||
                (vet.specialties && vet.specialties.includes(this.currentFilters.specialty))
            );
        }

        // Rating filter
        if (this.currentFilters.rating) {
            const minRating = parseFloat(this.currentFilters.rating);
            filtered = filtered.filter(vet => vet.rating >= minRating);
        }

        // Sort by distance if location available
        if (this.userLocation) {
            filtered.sort((a, b) => {
                const distanceA = this.calculateDistance(
                    this.userLocation.lat, this.userLocation.lng,
                    a.coordinates.lat, a.coordinates.lng
                );
                const distanceB = this.calculateDistance(
                    this.userLocation.lat, this.userLocation.lng,
                    b.coordinates.lat, b.coordinates.lng
                );
                return distanceA - distanceB;
            });
        }

        this.filteredVeterinaries = filtered;
        this.renderVeterinaries();
        this.updateMapMarkers();
        this.updateResultsCount();
    }

    // Render veterinaries in the grid
    renderVeterinaries() {
        const grid = document.getElementById('veterinaryGrid');
        if (!grid) return;

        if (this.filteredVeterinaries.length === 0) {
            this.showNoResults();
            return;
        }

        grid.innerHTML = this.filteredVeterinaries.map(vet => 
            this.createVetCard(vet)
        ).join('');

        // Add click event listeners
        grid.querySelectorAll('.vet-card').forEach(card => {
            card.addEventListener('click', (e) => {
                if (!e.target.closest('.vet-actions')) {
                    this.selectVeterinary(card.dataset.vetId);
                }
            });
        });
    }

    // Create veterinary card HTML
    createVetCard(vet) {
        const distance = this.userLocation ? 
            this.calculateDistance(
                this.userLocation.lat, this.userLocation.lng,
                vet.coordinates.lat, vet.coordinates.lng
            ).toFixed(1) : null;

        const isOpen = this.isVeterinaryOpen(vet);
        const statusClass = vet.emergency ? 'emergency' : (isOpen ? 'open' : 'closed');
        const statusText = vet.emergency ? '24h Emergencia' : (isOpen ? 'Abierto' : 'Cerrado');

        return `
            <div class="vet-card" data-vet-id="${vet.id}">
                <div class="vet-status ${statusClass}">
                    <i class="fas fa-${vet.emergency ? 'ambulance' : (isOpen ? 'check-circle' : 'clock')}"></i>
                    <span>${statusText}</span>
                </div>
                
                <div class="vet-card-header">
                    <img src="${vet.image}" alt="${vet.name}" class="vet-image" 
                         onerror="this.src='https://images.unsplash.com/photo-1629901925121-8a141c2a42f4?w=80&h=80&fit=crop&crop=center'">
                    <div class="vet-info">
                        <h4 class="vet-name">${vet.name}</h4>
                        <p class="vet-specialty">${this.getSpecialtyName(vet.specialty)}</p>
                        <div class="vet-rating">
                            <div class="rating-stars">
                                ${this.generateStars(vet.rating)}
                            </div>
                            <span class="rating-text">${vet.rating.toFixed(1)} (${vet.reviewCount})</span>
                        </div>
                        ${distance ? `
                            <div class="vet-distance">
                                <i class="fas fa-map-marker-alt"></i>
                                <span>${distance} km</span>
                            </div>
                        ` : ''}
                    </div>
                </div>

                <div class="vet-details">
                    <div class="vet-detail-item">
                        <i class="fas fa-map-marker-alt"></i>
                        <span>${vet.address}</span>
                    </div>
                    <div class="vet-detail-item">
                        <i class="fas fa-phone"></i>
                        <span>${vet.phone}</span>
                    </div>
                    <div class="vet-detail-item">
                        <i class="fas fa-clock"></i>
                        <span>${vet.hours}</span>
                    </div>
                    ${vet.price ? `
                        <div class="vet-detail-item">
                            <i class="fas fa-dollar-sign"></i>
                            <span>${vet.price}</span>
                        </div>
                    ` : ''}
                </div>

                ${vet.specialties ? `
                    <div class="specialty-badges">
                        ${vet.specialties.map(spec => 
                            `<span class="specialty-badge">${this.getSpecialtyName(spec)}</span>`
                        ).join('')}
                    </div>
                ` : ''}

                <div class="vet-actions">
                    <button class="action-btn primary" onclick="veterinaryFinder.sendCaseToVet('${vet.id}')">
                        <i class="fas fa-paper-plane"></i>
                        Enviar Caso
                    </button>
                    <button class="action-btn secondary" onclick="veterinaryFinder.showVetDetails('${vet.id}')">
                        <i class="fas fa-info-circle"></i>
                        Ver Detalles
                    </button>
                    <a href="tel:${vet.phone}" class="action-btn success">
                        <i class="fas fa-phone"></i>
                        Llamar
                    </a>
                    ${vet.whatsapp ? `
                        <a href="https://wa.me/${vet.whatsapp.replace(/\D/g, '')}" target="_blank" class="action-btn success">
                            <i class="fab fa-whatsapp"></i>
                            WhatsApp
                        </a>
                    ` : ''}
                </div>
            </div>
        `;
    }

    // Generate star rating HTML
    generateStars(rating) {
        const fullStars = Math.floor(rating);
        const hasHalfStar = rating % 1 >= 0.5;
        const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);

        let starsHTML = '';
        
        // Full stars
        for (let i = 0; i < fullStars; i++) {
            starsHTML += '<i class="fas fa-star star filled"></i>';
        }
        
        // Half star
        if (hasHalfStar) {
            starsHTML += '<i class="fas fa-star-half-alt star filled"></i>';
        }
        
        // Empty stars
        for (let i = 0; i < emptyStars; i++) {
            starsHTML += '<i class="far fa-star star"></i>';
        }
        
        return starsHTML;
    }

    // Get specialty display name
    getSpecialtyName(specialty) {
        const specialtyNames = {
            general: 'Medicina General',
            surgery: 'Cirugía',
            exotic: 'Animales Exóticos',
            emergency: 'Emergencias 24h',
            dentistry: 'Odontología',
            dermatology: 'Dermatología',
            cardiology: 'Cardiología',
            oncology: 'Oncología'
        };
        return specialtyNames[specialty] || specialty;
    }

    // Check if veterinary is open
    isVeterinaryOpen(vet) {
        if (vet.emergency) return true;
        
        const now = new Date();
        const currentHour = now.getHours();
        const currentDay = now.getDay(); // 0 = Sunday
        
        // Simple check - assume most vets are open 9-18 Monday-Friday
        if (currentDay === 0 || currentDay === 6) return false; // Weekend
        return currentHour >= 9 && currentHour < 18;
    }

    // Select veterinary
    selectVeterinary(vetId) {
        // Remove previous selection
        document.querySelectorAll('.vet-card').forEach(card => {
            card.classList.remove('selected');
        });

        // Add selection to clicked card
        const selectedCard = document.querySelector(`[data-vet-id="${vetId}"]`);
        if (selectedCard) {
            selectedCard.classList.add('selected');
        }

        this.selectedVet = this.veterinaries.find(vet => vet.id === vetId);
        
        // Center map on selected veterinary
        if (this.map && this.selectedVet) {
            this.centerMapOnVeterinary(this.selectedVet);
        }
    }

    // Show veterinary details modal
    showVetDetails(vetId) {
        const vet = this.veterinaries.find(v => v.id === vetId);
        if (!vet) return;

        const modal = document.getElementById('vetDetailModal');
        const content = modal.querySelector('.vet-detail-content');
        const title = document.getElementById('vetDetailName');

        title.textContent = vet.name;

        const distance = this.userLocation ? 
            this.calculateDistance(
                this.userLocation.lat, this.userLocation.lng,
                vet.coordinates.lat, vet.coordinates.lng
            ).toFixed(1) : null;

        content.innerHTML = `
            <div class="vet-detail-layout">
                <div class="vet-detail-main">
                    <div class="vet-detail-header">
                        <img src="${vet.image}" alt="${vet.name}" class="vet-detail-image">
                        <div class="vet-detail-info">
                            <h3>${vet.name}</h3>
                            <p class="vet-detail-specialty">${this.getSpecialtyName(vet.specialty)}</p>
                            <div class="vet-rating">
                                <div class="rating-stars">
                                    ${this.generateStars(vet.rating)}
                                </div>
                                <span class="rating-text">${vet.rating.toFixed(1)} (${vet.reviewCount} reseñas)</span>
                            </div>
                            ${distance ? `<p class="vet-distance"><i class="fas fa-map-marker-alt"></i> ${distance} km de distancia</p>` : ''}
                        </div>
                    </div>

                    <div class="vet-detail-description">
                        <h4>Acerca de la Clínica</h4>
                        <p>${vet.description}</p>
                    </div>

                    ${vet.specialties ? `
                        <div class="vet-detail-specialties">
                            <h4>Especialidades</h4>
                            <div class="specialty-badges">
                                ${vet.specialties.map(spec => 
                                    `<span class="specialty-badge">${this.getSpecialtyName(spec)}</span>`
                                ).join('')}
                            </div>
                        </div>
                    ` : ''}

                    <div class="vet-detail-services">
                        <h4>Servicios</h4>
                        <ul>
                            ${vet.services ? vet.services.map(service => `<li>${service}</li>`).join('') : 
                              '<li>Consultas generales</li><li>Vacunación</li><li>Cirugías menores</li>'}
                        </ul>
                    </div>
                </div>

                <div class="vet-detail-sidebar">
                    <div class="contact-info">
                        <h4>Información de Contacto</h4>
                        <div class="contact-item">
                            <i class="fas fa-phone"></i>
                            <span>${vet.phone}</span>
                        </div>
                        ${vet.email ? `
                            <div class="contact-item">
                                <i class="fas fa-envelope"></i>
                                <span>${vet.email}</span>
                            </div>
                        ` : ''}
                        ${vet.website ? `
                            <div class="contact-item">
                                <i class="fas fa-globe"></i>
                                <a href="${vet.website}" target="_blank">Sitio Web</a>
                            </div>
                        ` : ''}
                        <div class="contact-item">
                            <i class="fas fa-map-marker-alt"></i>
                            <span>${vet.address}</span>
                        </div>
                    </div>

                    <div class="schedule-info">
                        <h4>Horarios de Atención</h4>
                        <p>${vet.hours}</p>
                        ${vet.emergency ? '<p class="emergency-note"><i class="fas fa-ambulance"></i> Emergencias 24 horas</p>' : ''}
                    </div>

                    ${vet.price ? `
                        <div class="pricing-info">
                            <h4>Consulta</h4>
                            <p class="price">${vet.price}</p>
                        </div>
                    ` : ''}

                    <div class="contact-methods">
                        <a href="tel:${vet.phone}" class="contact-btn phone">
                            <i class="fas fa-phone"></i>
                            Llamar
                        </a>
                        ${vet.whatsapp ? `
                            <a href="https://wa.me/${vet.whatsapp.replace(/\D/g, '')}" target="_blank" class="contact-btn whatsapp">
                                <i class="fab fa-whatsapp"></i>
                                WhatsApp
                            </a>
                        ` : ''}
                    </div>

                    <button class="btn btn-primary btn-large" onclick="veterinaryFinder.sendCaseToVet('${vet.id}'); closeModal('vetDetailModal');">
                        <i class="fas fa-paper-plane"></i>
                        Enviar mi Caso
                    </button>
                </div>
            </div>
        `;

        openModal('vetDetailModal');
    }

    // Send case to veterinary
    sendCaseToVet(vetId) {
        const vet = this.veterinaries.find(v => v.id === vetId);
        if (!vet) return;

        // Get diagnosis data from AI section if available
        const diagnosisData = this.getDiagnosisData();
        
        const modal = document.getElementById('sendCaseModal');
        const summaryContent = document.getElementById('caseSummaryContent');

        summaryContent.innerHTML = `
            <div class="case-info">
                <h4>Enviando a: ${vet.name}</h4>
                <p><i class="fas fa-map-marker-alt"></i> ${vet.address}</p>
                <p><i class="fas fa-phone"></i> ${vet.phone}</p>
            </div>
            ${diagnosisData ? `
                <div class="diagnosis-summary">
                    <h4>Resumen del Pre-diagnóstico</h4>
                    <div class="diagnosis-data">
                        ${diagnosisData}
                    </div>
                </div>
            ` : `
                <div class="no-diagnosis">
                    <p>No hay información de diagnóstico disponible. Se enviará una consulta general.</p>
                </div>
            `}
        `;

        this.selectedVetForCase = vet;
        openModal('sendCaseModal');
    }

    // Get diagnosis data from the system
    getDiagnosisData() {
        // Try to get data from the AI diagnosis section
        const diagnosisResults = document.getElementById('diagnosisResults');
        if (diagnosisResults && diagnosisResults.innerHTML.includes('diagnosis-item')) {
            return `
                <p><i class="fas fa-stethoscope"></i> Pre-diagnóstico realizado con IA</p>
                <p><i class="fas fa-clock"></i> ${new Date().toLocaleString('es-CL')}</p>
                <p><i class="fas fa-info-circle"></i> Se incluirán los síntomas y recomendaciones</p>
            `;
        }
        return null;
    }

    // Handle send case form submission
    handleSendCase(e) {
        e.preventDefault();
        
        const formData = new FormData(e.target);
        const additionalMessage = formData.get('additionalMessage');
        const contactMethod = formData.get('contactMethod');
        
        if (!this.selectedVetForCase) return;

        // Simulate sending the case
        const caseData = {
            veterinary: this.selectedVetForCase,
            message: additionalMessage,
            contactMethod: contactMethod,
            timestamp: new Date().toISOString(),
            diagnosis: this.getDiagnosisData()
        };

        // In a real app, this would send data to a server
        console.log('Sending case:', caseData);

        // Show success message
        if (window.vetCare) {
            window.vetCare.showNotification(
                `Caso enviado a ${this.selectedVetForCase.name} exitosamente`, 
                'success'
            );
        }

        // Redirect based on contact method
        setTimeout(() => {
            switch (contactMethod) {
                case 'phone':
                    window.location.href = `tel:${this.selectedVetForCase.phone}`;
                    break;
                case 'whatsapp':
                    if (this.selectedVetForCase.whatsapp) {
                        const message = encodeURIComponent(`Hola, tengo una consulta veterinaria. ${additionalMessage ? additionalMessage : ''}`);
                        window.open(`https://wa.me/${this.selectedVetForCase.whatsapp.replace(/\D/g, '')}?text=${message}`, '_blank');
                    }
                    break;
                case 'email':
                    if (this.selectedVetForCase.email) {
                        const subject = encodeURIComponent('Consulta Veterinaria - VetCare Pro');
                        const body = encodeURIComponent(`Estimados,\n\nTengo una consulta veterinaria.\n\n${additionalMessage ? additionalMessage : ''}\n\nSaludos cordiales.`);
                        window.location.href = `mailto:${this.selectedVetForCase.email}?subject=${subject}&body=${body}`;
                    }
                    break;
            }
        }, 1000);

        closeModal('sendCaseModal');
    }

    // Handle add veterinary form
    handleAddVeterinary(e) {
        e.preventDefault();
        
        const formData = new FormData(e.target);
        const newVet = {
            id: 'vet_' + Date.now(),
            name: formData.get('name'),
            phone: formData.get('phone'),
            email: formData.get('email'),
            specialty: formData.get('specialty'),
            address: formData.get('address'),
            hours: formData.get('hours') || 'Lun-Vie 9:00-18:00',
            website: formData.get('website'),
            description: formData.get('description') || 'Clínica veterinaria de confianza',
            rating: 4.0,
            reviewCount: 1,
            price: 'Consultar',
            emergency: false,
            image: 'https://images.unsplash.com/photo-1629901925121-8a141c2a42f4?w=300&h=300&fit=crop&crop=center',
            coordinates: {
                lat: -33.4489 + (Math.random() - 0.5) * 0.1, // Random location near Santiago
                lng: -70.6693 + (Math.random() - 0.5) * 0.1
            }
        };

        // Add to veterinaries array
        this.veterinaries.push(newVet);
        this.applyFilters();
        this.updateStats();
        this.updateMapMarkers();

        if (window.vetCare) {
            window.vetCare.showNotification(`Veterinaria ${newVet.name} agregada exitosamente`, 'success');
        }

        closeModal('addVetModal');
        e.target.reset();
    }

    // Switch between grid and list view
    switchView(view) {
        this.currentView = view;
        
        // Update button states
        document.querySelectorAll('.view-btn').forEach(btn => {
            btn.classList.remove('active');
        });
        document.querySelector(`[data-view="${view}"]`).classList.add('active');

        // Update grid class
        const grid = document.getElementById('veterinaryGrid');
        if (grid) {
            grid.className = view === 'grid' ? 'veterinary-grid grid-view' : 'veterinary-grid';
        }
    }

    // Show no results message
    showNoResults(message = 'No se encontraron veterinarias que coincidan con tu búsqueda') {
        const grid = document.getElementById('veterinaryGrid');
        if (grid) {
            grid.innerHTML = `
                <div class="no-results">
                    <i class="fas fa-search"></i>
                    <h4>Sin resultados</h4>
                    <p>${message}</p>
                </div>
            `;
        }
    }

    // Update results count
    updateResultsCount() {
        const countElement = document.getElementById('resultsCount');
        if (countElement) {
            const count = this.filteredVeterinaries.length;
            const total = this.veterinaries.length;
            countElement.textContent = `${count} de ${total} veterinarias`;
        }
    }

    // Update statistics
    updateStats() {
        const totalVets = document.getElementById('totalVets');
        const openNow = document.getElementById('openNow');
        const emergencyVets = document.getElementById('emergencyVets');
        const avgRating = document.getElementById('avgRating');

        if (totalVets) totalVets.textContent = this.veterinaries.length;
        
        if (openNow) {
            const openCount = this.veterinaries.filter(vet => this.isVeterinaryOpen(vet)).length;
            openNow.textContent = openCount;
        }
        
        if (emergencyVets) {
            const emergencyCount = this.veterinaries.filter(vet => vet.emergency).length;
            emergencyVets.textContent = emergencyCount;
        }
        
        if (avgRating && this.veterinaries.length > 0) {
            const totalRating = this.veterinaries.reduce((sum, vet) => sum + vet.rating, 0);
            const average = (totalRating / this.veterinaries.length).toFixed(1);
            avgRating.textContent = average;
        }
    }

    // Get user location
    getUserLocation() {
        if (navigator.geolocation) {
            navigator.geolocation.getCurrentPosition(
                (position) => {
                    this.userLocation = {
                        lat: position.coords.latitude,
                        lng: position.coords.longitude
                    };
                    this.applyFilters(); // Re-filter with location data
                    this.centerMapOnUser();
                },
                (error) => {
                    console.log('Location access denied or unavailable');
                    // Use default location (Santiago, Chile)
                    this.userLocation = {
                        lat: -33.4489,
                        lng: -70.6693
                    };
                }
            );
        } else {
            // Default to Santiago, Chile
            this.userLocation = {
                lat: -33.4489,
                lng: -70.6693
            };
        }
    }

    // Calculate distance between two points (Haversine formula)
    calculateDistance(lat1, lng1, lat2, lng2) {
        const R = 6371; // Radius of the Earth in kilometers
        const dLat = this.deg2rad(lat2 - lat1);
        const dLng = this.deg2rad(lng2 - lng1);
        const a = 
            Math.sin(dLat/2) * Math.sin(dLat/2) +
            Math.cos(this.deg2rad(lat1)) * Math.cos(this.deg2rad(lat2)) *
            Math.sin(dLng/2) * Math.sin(dLng/2);
        const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
        const distance = R * c;
        return distance;
    }

    deg2rad(deg) {
        return deg * (Math.PI/180);
    }

    // Setup simple map (placeholder - would use Google Maps API in production)
    setupMap() {
        const mapContainer = document.getElementById('veterinaryMap');
        if (!mapContainer) return;

        // Create a simple map placeholder
        mapContainer.innerHTML = `
            <div class="simple-map">
                <div class="map-controls">
                    <button onclick="veterinaryFinder.centerMapOnUser()" class="map-control-btn">
                        <i class="fas fa-location-arrow"></i>
                        Mi ubicación
                    </button>
                </div>
                <div class="map-display">
                    <p><i class="fas fa-map"></i> Mapa de Veterinarias</p>
                    <div class="map-markers">
                        <!-- Markers will be added here -->
                    </div>
                </div>
            </div>
        `;

        this.updateMapMarkers();
    }

    // Update map markers
    updateMapMarkers() {
        const markersContainer = document.querySelector('.map-markers');
        if (!markersContainer) return;

        markersContainer.innerHTML = this.filteredVeterinaries.map(vet => `
            <div class="map-marker" onclick="veterinaryFinder.selectVeterinary('${vet.id}')">
                <i class="fas fa-map-marker-alt"></i>
                <span>${vet.name}</span>
            </div>
        `).join('');
    }

    // Center map on user location
    centerMapOnUser() {
        if (window.vetCare) {
            window.vetCare.showNotification('Centrando mapa en tu ubicación', 'info');
        }
        
        // In a real implementation, this would center the actual map
        console.log('Centering map on user location:', this.userLocation);
    }

    // Center map on veterinary
    centerMapOnVeterinary(vet) {
        if (window.vetCare) {
            window.vetCare.showNotification(`Mostrando ${vet.name} en el mapa`, 'info');
        }
        
        // In a real implementation, this would center the map on the veterinary
        console.log('Centering map on veterinary:', vet);
    }
}

// Global functions for HTML onclick handlers
function getCurrentLocation() {
    if (veterinaryFinder) {
        veterinaryFinder.getUserLocation();
        if (window.vetCare) {
            window.vetCare.showNotification('Obteniendo tu ubicación...', 'info');
        }
    }
}

function toggleMapFullscreen() {
    const mapContainer = document.getElementById('veterinaryMap');
    if (mapContainer) {
        mapContainer.classList.toggle('fullscreen');
        if (window.vetCare) {
            window.vetCare.showNotification('Función de pantalla completa en desarrollo', 'info');
        }
    }
}

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', function() {
    // Wait for veterinary data to load
    setTimeout(() => {
        if (typeof veterinaryDatabase !== 'undefined') {
            window.veterinaryFinder = new VeterinaryFinder();
        } else {
            console.error('Veterinary database not found');
        }
    }, 100);
});

// Export for global access
window.VeterinaryFinder = VeterinaryFinder;