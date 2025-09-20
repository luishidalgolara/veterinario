// VetCare Pro - Sistema JavaScript Mejorado
class VetCareSystem {
    constructor() {
        this.currentSection = 'dashboard';
        this.currentTab = 'appointments';
        this.charts = {};
        this.notifications = [];
        this.appointments = [];
        this.pets = [];
        this.inventory = [];
        
        this.init();
    }

    // Inicialización del sistema
    init() {
        this.setupEventListeners();
        this.setupTabs();
        this.setupModals();
        this.setupCharts();
        this.setupCalendar();
        this.setupFormValidation();
        this.setupNotificationSystem();
        this.loadInitialData();
        
        console.log('✅ VetCare Pro System Initialized');
        this.showNotification('Sistema VetCare Pro iniciado correctamente', 'success');
    }

    // Configuración de event listeners
    setupEventListeners() {
        // Navegación
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', (e) => this.handleNavigation(e));
        });

        // Tabs
        document.querySelectorAll('.tab-btn').forEach(btn => {
            btn.addEventListener('click', (e) => this.handleTabClick(e));
        });

        // Cards de features
        document.querySelectorAll('.feature-card').forEach(card => {
            card.addEventListener('click', (e) => this.handleFeatureCardClick(e));
        });

        // Botones de modal
        document.querySelectorAll('[data-modal]').forEach(btn => {
            btn.addEventListener('click', (e) => this.handleModalTrigger(e));
        });

        // Cerrar modales con ESC
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') this.closeAllModals();
        });

        // Cerrar modales con click fuera
        document.querySelectorAll('.modal').forEach(modal => {
            modal.addEventListener('click', (e) => {
                if (e.target === modal) this.closeModal(modal.id);
            });
        });

        // Toggle de navegación móvil
        const navToggle = document.querySelector('.nav-toggle');
        if (navToggle) {
            navToggle.addEventListener('click', () => this.toggleMobileNav());
        }

        // Búsqueda en tiempo real
        const searchInput = document.querySelector('.search-input input');
        if (searchInput) {
            searchInput.addEventListener('input', (e) => this.handleSearch(e));
        }

        // File uploads
        this.setupFileUploads();

        // Form submissions
        this.setupFormSubmissions();
    }

    // Navegación entre secciones
    handleNavigation(e) {
        e.preventDefault();
        const targetSection = e.currentTarget.getAttribute('href').substring(1);
        this.showSection(targetSection);
        
        // Actualizar estados activos
        document.querySelectorAll('.nav-link').forEach(link => {
            link.classList.remove('active');
        });
        e.currentTarget.classList.add('active');
    }

    showSection(sectionId) {
        // Ocultar todas las secciones
        document.querySelectorAll('.section').forEach(section => {
            section.classList.remove('active');
        });

        // Mostrar la sección objetivo
        const targetSection = document.getElementById(sectionId);
        if (targetSection) {
            targetSection.classList.add('active');
            this.currentSection = sectionId;
            
            // Trigger para cargar datos específicos de la sección
            this.onSectionChange(sectionId);
        }
    }

    onSectionChange(sectionId) {
        switch(sectionId) {
            case 'dashboard':
                this.updateDashboardStats();
                break;
            case 'weight-monitor':
                this.loadWeightData();
                break;
            case 'clinic-system':
                this.loadClinicData();
                break;
            case 'vaccine-manager':
                this.loadVaccineData();
                break;
            case 'ai-diagnosis':
                this.resetDiagnosisForm();
                break;
            case 'veterinary-finder':
                // La sección de veterinarias se maneja por separado
                break;
        }
    }
    handleNavigation(e) {
        e.preventDefault();
        const targetSection = e.currentTarget.getAttribute('href').substring(1);
        this.showSection(targetSection);
        
        // Actualizar estados activos
        document.querySelectorAll('.nav-link').forEach(link => {
            link.classList.remove('active');
        });
        e.currentTarget.classList.add('active');
    }

    showSection(sectionId) {
        // Ocultar todas las secciones
        document.querySelectorAll('.section').forEach(section => {
            section.classList.remove('active');
        });

        // Mostrar la sección objetivo
        const targetSection = document.getElementById(sectionId);
        if (targetSection) {
            targetSection.classList.add('active');
            this.currentSection = sectionId;
            
            // Trigger para cargar datos específicos de la sección
            this.onSectionChange(sectionId);
        }
    }

    onSectionChange(sectionId) {
        switch(sectionId) {
            case 'dashboard':
                this.updateDashboardStats();
                break;
            case 'weight-monitor':
                this.loadWeightData();
                break;
            case 'clinic-system':
                this.loadClinicData();
                break;
            case 'vaccine-manager':
                this.loadVaccineData();
                break;
            case 'ai-diagnosis':
                this.resetDiagnosisForm();
                break;
        }
    }

    // Sistema de tabs
    setupTabs() {
        const tabMapping = {
            'Citas': 'appointments',
            'Cobros': 'billing',
            'Fichas': 'medical-records',
            'Inventario': 'inventory',
            'Ventas': 'sales'
        };
        
        document.querySelectorAll('.tab-btn').forEach(btn => {
            btn.dataset.tab = tabMapping[btn.textContent.trim()] || btn.textContent.toLowerCase();
        });
    }

    handleTabClick(e) {
        const tabId = e.currentTarget.dataset.tab;
        this.showTab(tabId);
        
        // Actualizar botones activos
        document.querySelectorAll('.tab-btn').forEach(btn => {
            btn.classList.remove('active');
        });
        e.currentTarget.classList.add('active');
    }

    showTab(tabId) {
        // Ocultar todos los contenidos
        document.querySelectorAll('.tab-content').forEach(content => {
            content.classList.remove('active');
        });

        // Mostrar el tab objetivo
        const targetTab = document.getElementById(tabId);
        if (targetTab) {
            targetTab.classList.add('active');
            this.currentTab = tabId;
            
            // Cargar datos específicos del tab
            this.onTabChange(tabId);
        }
    }

    onTabChange(tabId) {
        switch(tabId) {
            case 'appointments':
                this.loadAppointments();
                break;
            case 'billing':
                this.updateBillingData();
                break;
            case 'medical-records':
                this.loadMedicalRecords();
                break;
            case 'inventory':
                this.checkInventoryLevels();
                break;
            case 'sales':
                this.updateSalesChart();
                break;
        }
    }

    // Feature cards
    handleFeatureCardClick(e) {
        const card = e.currentTarget;
        const targetSection = card.getAttribute('onclick')?.match(/showSection\('([^']+)'\)/)?.[1];
        
        if (targetSection) {
            this.showSection(targetSection);
            
            // Actualizar navegación
            const navLink = document.querySelector(`[href="#${targetSection}"]`);
            if (navLink) {
                document.querySelectorAll('.nav-link').forEach(link => {
                    link.classList.remove('active');
                });
                navLink.classList.add('active');
            }
        }
    }

    // Sistema de modales
    setupModals() {
        // Configurar botones de cierre
        document.querySelectorAll('.modal-close').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const modal = e.target.closest('.modal');
                if (modal) this.closeModal(modal.id);
            });
        });
    }

    openModal(modalId) {
        const modal = document.getElementById(modalId);
        if (!modal) return;

        modal.style.display = 'block';
        document.body.style.overflow = 'hidden';
        
        // Enfocar el primer input del modal
        setTimeout(() => {
            const firstInput = modal.querySelector('input, select, textarea');
            if (firstInput) firstInput.focus();
        }, 100);

        // Agregar a la pila de modales abiertos
        if (!this.openModals) this.openModals = [];
        this.openModals.push(modalId);
    }

    closeModal(modalId) {
        const modal = document.getElementById(modalId);
        if (!modal) return;

        modal.style.display = 'none';
        
        // Remover de la pila
        if (this.openModals) {
            this.openModals = this.openModals.filter(id => id !== modalId);
        }
        
        // Restaurar scroll si no hay más modales
        if (!this.openModals || this.openModals.length === 0) {
            document.body.style.overflow = '';
        }

        // Limpiar formularios
        const form = modal.querySelector('form');
        if (form) form.reset();
    }

    closeAllModals() {
        document.querySelectorAll('.modal').forEach(modal => {
            modal.style.display = 'none';
        });
        document.body.style.overflow = '';
        this.openModals = [];
    }

    // Sistema de gráficos mejorado
    setupCharts() {
        this.createWeightChart('weightChart1', this.generateWeightData('Max', 30, 33));
        this.createWeightChart('weightChart2', this.generateWeightData('Luna', 3.8, 4.2));
        this.createSalesChart();
    }

    generateWeightData(petName, minWeight, maxWeight) {
        const months = ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun'];
        const data = [];
        
        for (let i = 0; i < months.length; i++) {
            const weight = minWeight + (maxWeight - minWeight) * (i / (months.length - 1));
            const variance = (Math.random() - 0.5) * 0.5;
            data.push({
                month: months[i],
                weight: +(weight + variance).toFixed(1)
            });
        }
        
        return data;
    }

    createWeightChart(canvasId, data) {
        const canvas = document.getElementById(canvasId);
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        const rect = canvas.getBoundingClientRect();
        canvas.width = rect.width * 2; // Para alta resolución
        canvas.height = rect.height * 2;
        ctx.scale(2, 2);

        const padding = 40;
        const chartWidth = rect.width - padding * 2;
        const chartHeight = rect.height - padding * 2;

        // Limpiar canvas
        ctx.clearRect(0, 0, rect.width, rect.height);

        // Configurar estilos
        ctx.fillStyle = '#f8fafc';
        ctx.fillRect(0, 0, rect.width, rect.height);

        // Calcular rangos
        const weights = data.map(d => d.weight);
        const minWeight = Math.min(...weights);
        const maxWeight = Math.max(...weights);
        const range = maxWeight - minWeight || 1;

        // Dibujar grid
        ctx.strokeStyle = '#e2e8f0';
        ctx.lineWidth = 1;
        for (let i = 0; i <= 4; i++) {
            const y = padding + (chartHeight / 4) * i;
            ctx.beginPath();
            ctx.moveTo(padding, y);
            ctx.lineTo(rect.width - padding, y);
            ctx.stroke();
        }

        // Dibujar línea de tendencia
        ctx.strokeStyle = '#0ea5e9';
        ctx.lineWidth = 3;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        ctx.beginPath();

        const stepX = chartWidth / (data.length - 1);

        data.forEach((point, index) => {
            const x = padding + index * stepX;
            const normalizedWeight = (point.weight - minWeight) / range;
            const y = padding + chartHeight - (normalizedWeight * chartHeight);

            if (index === 0) {
                ctx.moveTo(x, y);
            } else {
                ctx.lineTo(x, y);
            }
        });

        ctx.stroke();

        // Dibujar puntos
        data.forEach((point, index) => {
            const x = padding + index * stepX;
            const normalizedWeight = (point.weight - minWeight) / range;
            const y = padding + chartHeight - (normalizedWeight * chartHeight);

            // Punto principal
            ctx.fillStyle = '#0ea5e9';
            ctx.beginPath();
            ctx.arc(x, y, 6, 0, 2 * Math.PI);
            ctx.fill();

            // Punto interno
            ctx.fillStyle = 'white';
            ctx.beginPath();
            ctx.arc(x, y, 3, 0, 2 * Math.PI);
            ctx.fill();
        });

        // Etiquetas de meses
        ctx.fillStyle = '#64748b';
        ctx.font = '12px Inter';
        ctx.textAlign = 'center';

        data.forEach((point, index) => {
            const x = padding + index * stepX;
            ctx.fillText(point.month, x, rect.height - 10);
        });

        // Etiquetas de peso
        ctx.textAlign = 'right';
        for (let i = 0; i <= 4; i++) {
            const weight = minWeight + (range / 4) * (4 - i);
            const y = padding + (chartHeight / 4) * i + 4;
            ctx.fillText(weight.toFixed(1) + ' kg', padding - 10, y);
        }

        // Guardar referencia del gráfico
        this.charts[canvasId] = { canvas, ctx, data };
    }

    createSalesChart() {
        const canvas = document.getElementById('salesChart');
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        const rect = canvas.getBoundingClientRect();
        canvas.width = rect.width * 2;
        canvas.height = rect.height * 2;
        ctx.scale(2, 2);

        const salesData = [
            { month: 'Ene', sales: 85000, color: '#10b981' },
            { month: 'Feb', sales: 92000, color: '#0ea5e9' },
            { month: 'Mar', sales: 108000, color: '#6366f1' },
            { month: 'Abr', sales: 89000, color: '#8b5cf6' },
            { month: 'May', sales: 125000, color: '#f59e0b' },
            { month: 'Jun', sales: 142000, color: '#ef4444' }
        ];

        const padding = 50;
        const chartWidth = rect.width - padding * 2;
        const chartHeight = rect.height - padding * 2;
        const barWidth = chartWidth / salesData.length - 20;
        const maxSales = Math.max(...salesData.map(d => d.sales));

        // Limpiar canvas
        ctx.clearRect(0, 0, rect.width, rect.height);

        // Fondo
        ctx.fillStyle = '#f8fafc';
        ctx.fillRect(0, 0, rect.width, rect.height);

        // Dibujar barras
        salesData.forEach((data, index) => {
            const barHeight = (data.sales / maxSales) * chartHeight;
            const x = padding + index * (barWidth + 20) + 10;
            const y = rect.height - padding - barHeight;

            // Gradiente para la barra
            const gradient = ctx.createLinearGradient(0, y, 0, y + barHeight);
            gradient.addColorStop(0, data.color);
            gradient.addColorStop(1, data.color + '80');

            // Dibujar barra
            ctx.fillStyle = gradient;
            ctx.fillRect(x, y, barWidth, barHeight);

            // Etiqueta del mes
            ctx.fillStyle = '#64748b';
            ctx.font = 'bold 12px Inter';
            ctx.textAlign = 'center';
            ctx.fillText(data.month, x + barWidth/2, rect.height - 15);

            // Valor de ventas
            ctx.fillStyle = '#1e293b';
            ctx.font = '11px Inter';
            const salesText = '$' + (data.sales/1000) + 'k';
            ctx.fillText(salesText, x + barWidth/2, y - 8);
        });

        this.charts.salesChart = { canvas, ctx, data: salesData };
    }

    // Sistema de calendario
    setupCalendar() {
        this.generateCalendar();
    }

    generateCalendar() {
        const calendarGrid = document.querySelector('.calendar-grid');
        if (!calendarGrid) return;

        // Limpiar calendario existente
        calendarGrid.innerHTML = '';

        // Días de la semana
        const weekdays = ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'];
        weekdays.forEach(day => {
            const dayElement = document.createElement('div');
            dayElement.className = 'calendar-weekday';
            dayElement.textContent = day;
            calendarGrid.appendChild(dayElement);
        });

        // Días del mes (julio 2025)
        const appointmentDays = [5, 12, 18, 25, 28, 30];
        
        for (let i = 1; i <= 31; i++) {
            const dayElement = document.createElement('div');
            dayElement.className = 'calendar-day';
            dayElement.textContent = i;
            
            if (appointmentDays.includes(i)) {
                dayElement.classList.add('has-appointment');
                dayElement.title = `${appointmentDays.filter(d => d === i).length} cita(s) programada(s)`;
            }
            
            dayElement.addEventListener('click', () => this.handleCalendarDayClick(i));
            calendarGrid.appendChild(dayElement);
        }
    }

    handleCalendarDayClick(day) {
        this.showNotification(`Día ${day} seleccionado. Funcionalidad en desarrollo.`, 'info');
    }

    // Validación de formularios
    setupFormValidation() {
        document.querySelectorAll('form').forEach(form => {
            form.addEventListener('submit', (e) => this.handleFormSubmit(e));
        });

        // Validación en tiempo real
        document.querySelectorAll('input, select, textarea').forEach(field => {
            field.addEventListener('blur', (e) => this.validateField(e.target));
            field.addEventListener('input', (e) => this.clearFieldError(e.target));
        });
    }

    validateField(field) {
        const value = field.value.trim();
        let isValid = true;
        let errorMessage = '';

        // Remover errores previos
        this.clearFieldError(field);

        // Validaciones básicas
        if (field.hasAttribute('required') && !value) {
            isValid = false;
            errorMessage = 'Este campo es obligatorio';
        } else if (field.type === 'email' && value && !this.isValidEmail(value)) {
            isValid = false;
            errorMessage = 'Ingresa un email válido';
        } else if (field.type === 'number' && value && (isNaN(value) || Number(value) < 0)) {
            isValid = false;
            errorMessage = 'Ingresa un número válido';
        }

        // Mostrar error si existe
        if (!isValid) {
            this.showFieldError(field, errorMessage);
        }

        return isValid;
    }

    showFieldError(field, message) {
        field.style.borderColor = '#ef4444';
        
        // Crear o actualizar mensaje de error
        let errorElement = field.parentNode.querySelector('.field-error');
        if (!errorElement) {
            errorElement = document.createElement('span');
            errorElement.className = 'field-error';
            errorElement.style.cssText = 'color: #ef4444; font-size: 0.875rem; margin-top: 0.25rem; display: block;';
            field.parentNode.appendChild(errorElement);
        }
        errorElement.textContent = message;
    }

    clearFieldError(field) {
        field.style.borderColor = '';
        const errorElement = field.parentNode.querySelector('.field-error');
        if (errorElement) {
            errorElement.remove();
        }
    }

    isValidEmail(email) {
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    }

    // Manejo de formularios
    setupFormSubmissions() {
        // Formulario de nueva mascota
        const addPetForm = document.querySelector('#addPetModal form');
        if (addPetForm) {
            addPetForm.addEventListener('submit', (e) => this.handleAddPet(e));
        }

        // Formulario de nueva cita
        const appointmentForm = document.querySelector('#newAppointmentModal form');
        if (appointmentForm) {
            appointmentForm.addEventListener('submit', (e) => this.handleNewAppointment(e));
        }
    }

    handleFormSubmit(e) {
        e.preventDefault();
        
        const form = e.target;
        const formData = new FormData(form);
        const fields = form.querySelectorAll('input, select, textarea');
        
        // Validar todos los campos
        let isFormValid = true;
        fields.forEach(field => {
            if (!this.validateField(field)) {
                isFormValid = false;
            }
        });

        if (!isFormValid) {
            this.showNotification('Por favor, corrige los errores en el formulario', 'error');
            return;
        }

        // Procesar formulario según el modal
        const modal = form.closest('.modal');
        if (modal) {
            switch(modal.id) {
                case 'addPetModal':
                    this.handleAddPet(e);
                    break;
                case 'newAppointmentModal':
                    this.handleNewAppointment(e);
                    break;
                default:
                    this.showNotification('Formulario enviado correctamente', 'success');
                    this.closeModal(modal.id);
            }
        }
    }

    handleAddPet(e) {
        e.preventDefault();
        
        const form = e.target;
        const formData = new FormData(form);
        
        const petData = {
            id: Date.now(),
            name: formData.get('name') || form.querySelector('input[placeholder*="nombre"]').value,
            species: formData.get('species') || form.querySelector('select').value,
            breed: formData.get('breed') || form.querySelector('input[placeholder*="raza"]').value,
            age: formData.get('age') || form.querySelector('input[placeholder*="edad"]').value,
            weight: formData.get('weight') || form.querySelector('input[placeholder*="peso"]').value,
            owner: formData.get('owner') || form.querySelector('input[placeholder*="propietario"]').value,
            createdAt: new Date().toISOString()
        };

        // Agregar a la lista de mascotas
        this.pets.push(petData);
        
        // Actualizar UI
        this.updatePetsList();
        
        this.showNotification(`Mascota ${petData.name} agregada correctamente`, 'success');
        this.closeModal('addPetModal');
        
        // Redirigir al monitor de peso si estamos en dashboard
        if (this.currentSection === 'dashboard') {
            setTimeout(() => {
                this.showSection('weight-monitor');
                document.querySelector('[href="#weight-monitor"]').classList.add('active');
                document.querySelectorAll('.nav-link').forEach(link => {
                    if (!link.getAttribute('href').includes('weight-monitor')) {
                        link.classList.remove('active');
                    }
                });
            }, 1000);
        }
    }

    handleNewAppointment(e) {
        e.preventDefault();
        
        const form = e.target;
        const formData = new FormData(form);
        
        const appointmentData = {
            id: Date.now(),
            owner: formData.get('owner') || form.querySelector('input[placeholder*="dueño"]').value,
            pet: formData.get('pet') || form.querySelector('input[placeholder*="mascota"]').value,
            date: formData.get('date') || form.querySelector('input[type="date"]').value,
            time: formData.get('time') || form.querySelector('input[type="time"]').value,
            type: formData.get('type') || form.querySelector('select').value,
            notes: formData.get('notes') || form.querySelector('textarea')?.value || '',
            status: 'pending',
            createdAt: new Date().toISOString()
        };

        // Agregar a la lista de citas
        this.appointments.push(appointmentData);
        
        // Actualizar UI
        this.updateAppointmentsList();
        
        this.showNotification('Cita agendada correctamente', 'success');
        this.closeModal('newAppointmentModal');
        
        // Actualizar contador en dashboard
        this.updateDashboardStats();
    }

    // Subida de archivos
    setupFileUploads() {
        document.querySelectorAll('.upload-area').forEach(area => {
            const fileInput = area.querySelector('input[type="file"]');
            const selectButton = area.querySelector('.btn-outline');
            
            // Click en el botón
            if (selectButton) {
                selectButton.addEventListener('click', (e) => {
                    e.preventDefault();
                    fileInput.click();
                });
            }
            
            // Click en el área
            area.addEventListener('click', (e) => {
                if (e.target === area || e.target.closest('.upload-icon, h3, p')) {
                    fileInput.click();
                }
            });
            
            // Drag and drop
            area.addEventListener('dragover', (e) => {
                e.preventDefault();
                area.style.borderColor = '#0ea5e9';
                area.style.backgroundColor = '#f0f9ff';
            });
            
            area.addEventListener('dragleave', (e) => {
                e.preventDefault();
                area.style.borderColor = '';
                area.style.backgroundColor = '';
            });
            
            area.addEventListener('drop', (e) => {
                e.preventDefault();
                area.style.borderColor = '';
                area.style.backgroundColor = '';
                
                const files = e.dataTransfer.files;
                if (files.length > 0) {
                    this.handleFileUpload(files[0], area);
                }
            });
            
            // Cambio de archivo
            fileInput.addEventListener('change', (e) => {
                if (e.target.files.length > 0) {
                    this.handleFileUpload(e.target.files[0], area);
                }
            });
        });
    }

    handleFileUpload(file, uploadArea) {
        if (!file.type.startsWith('image/')) {
            this.showNotification('Por favor, sube solo archivos de imagen', 'error');
            return;
        }

        // Mostrar estado de carga
        const originalContent = uploadArea.innerHTML;
        uploadArea.innerHTML = `
            <div class="upload-loading">
                <div class="spinner"></div>
                <h3>Subiendo archivo...</h3>
                <p>${file.name}</p>
            </div>
        `;

        // Simular proceso de análisis
        setTimeout(() => {
            uploadArea.innerHTML = `
                <div class="upload-success">
                    <div class="upload-icon" style="background: #10b981; color: white;">
                        <i class="fas fa-check"></i>
                    </div>
                    <h3>Archivo subido</h3>
                    <p>Analizando imagen...</p>
                </div>
            `;
            
            this.showNotification('Foto subida correctamente. Analizando peso...', 'success');
            
            setTimeout(() => {
                this.showNotification('Análisis completado. Se detectaron signos de sobrepeso leve.', 'info');
                
                // Restaurar contenido original después de 3 segundos
                setTimeout(() => {
                    uploadArea.innerHTML = originalContent;
                    this.setupFileUploads(); // Re-setup event listeners
                }, 3000);
            }, 2000);
        }, 1500);
    }

    // Búsqueda
    handleSearch(e) {
        const query = e.target.value.toLowerCase().trim();
        
        if (query.length < 2) {
            this.clearSearchResults();
            return;
        }

        // Simular búsqueda con debounce
        clearTimeout(this.searchTimeout);
        this.searchTimeout = setTimeout(() => {
            this.performSearch(query);
        }, 300);
    }

    performSearch(query) {
        const searchResults = this.pets.filter(pet => 
            pet.name.toLowerCase().includes(query) ||
            pet.owner.toLowerCase().includes(query) ||
            pet.breed.toLowerCase().includes(query)
        );

        this.displaySearchResults(searchResults, query);
        
        if (searchResults.length > 0) {
            this.showNotification(`Se encontraron ${searchResults.length} resultado(s) para "${query}"`, 'info');
        }
    }

    displaySearchResults(results, query) {
        const recordsList = document.querySelector('.records-grid');
        if (!recordsList) return;

        if (results.length === 0) {
            recordsList.innerHTML = `
                <div class="no-results">
                    <i class="fas fa-search"></i>
                    <h4>No se encontraron resultados</h4>
                    <p>No hay mascotas que coincidan con "${query}"</p>
                </div>
            `;
            return;
        }

        recordsList.innerHTML = results.map(pet => `
            <div class="record-card">
                <div class="record-avatar">
                    <img src="https://images.unsplash.com/photo-1552053831-71594a27632d?w=60&h=60&fit=crop&crop=face" alt="${pet.name}">
                </div>
                <div class="record-info">
                    <h4>${pet.name}</h4>
                    <p>${pet.breed} • ${pet.age} años</p>
                    <span class="last-visit">Propietario: ${pet.owner}</span>
                </div>
                <div class="record-actions">
                    <button class="btn btn-outline btn-sm" onclick="vetCare.viewPetRecord('${pet.id}')">
                        <i class="fas fa-eye"></i>
                        Ver Ficha
                    </button>
                </div>
            </div>
        `).join('');
    }

    clearSearchResults() {
        // Restaurar lista original si existe
        this.loadMedicalRecords();
    }

    // Diagnóstico por IA
    runDiagnosis() {
        const resultsDiv = document.getElementById('diagnosisResults');
        const confidenceBar = document.querySelector('.confidence-fill');
        const confidenceValue = document.querySelector('.confidence-value');
        
        if (!resultsDiv) return;

        // Obtener datos del formulario
        const form = document.querySelector('.symptoms-form');
        const formData = new FormData(form);
        const symptoms = Array.from(form.querySelectorAll('input[type="checkbox"]:checked'))
            .map(cb => cb.nextElementSibling.nextElementSibling.textContent);

        if (symptoms.length === 0) {
            this.showNotification('Por favor, selecciona al menos un síntoma', 'warning');
            return;
        }

        // Mostrar estado de carga
        resultsDiv.innerHTML = `
            <div class="diagnosis-loading">
                <div class="spinner"></div>
                <h4>Analizando síntomas...</h4>
                <p>La IA está procesando la información médica</p>
            </div>
        `;

        // Simular análisis
        let progress = 0;
        const interval = setInterval(() => {
            progress += Math.random() * 15;
            if (progress > 100) progress = 100;
            
            confidenceBar.style.width = progress + '%';
            confidenceValue.textContent = Math.floor(progress) + '%';
            
            if (progress >= 100) {
                clearInterval(interval);
                this.displayDiagnosisResults(symptoms);
            }
        }, 200);
    }

    displayDiagnosisResults(symptoms) {
        const resultsDiv = document.getElementById('diagnosisResults');
        
        // Generar diagnósticos basados en síntomas
        const possibleDiagnoses = this.generateDiagnoses(symptoms);
        
        const resultsHTML = `
            <div class="diagnosis-results-content">
                <div class="diagnoses-section">
                    <h4><i class="fas fa-stethoscope"></i> Posibles Diagnósticos:</h4>
                    ${possibleDiagnoses.map(diagnosis => `
                        <div class="diagnosis-item ${diagnosis.severity}">
                            <div class="diagnosis-header">
                                <h5>${diagnosis.name}</h5>
                                <span class="probability">${diagnosis.probability}%</span>
                            </div>
                            <p class="diagnosis-description">${diagnosis.description}</p>
                            <div class="matching-symptoms">
                                <strong>Síntomas coincidentes:</strong> ${diagnosis.matchingSymptoms.join(', ')}
                            </div>
                        </div>
                    `).join('')}
                </div>
                
                <div class="recommendations-section">
                    <h4><i class="fas fa-clipboard-list"></i> Recomendaciones:</h4>
                    <div class="recommendations-grid">
                        <div class="recommendation-item">
                            <i class="fas fa-utensils"></i>
                            <div>
                                <h5>Manejo Alimentario</h5>
                                <p>Ayuno de 12-24 horas, introducir dieta blanda gradualmente</p>
                            </div>
                        </div>
                        <div class="recommendation-item">
                            <i class="fas fa-tint"></i>
                            <div>
                                <h5>Hidratación</h5>
                                <p>Mantener hidratación con suero fisiológico subcutáneo si es necesario</p>
                            </div>
                        </div>
                        <div class="recommendation-item">
                            <i class="fas fa-flask"></i>
                            <div>
                                <h5>Exámenes</h5>
                                <p>Hemograma completo, bioquímica sanguínea, análisis coprológico</p>
                            </div>
                        </div>
                        <div class="recommendation-item">
                            <i class="fas fa-pills"></i>
                            <div>
                                <h5>Medicación</h5>
                                <p>Antieméticos, protectores gástricos según criterio clínico</p>
                            </div>
                        </div>
                    </div>
                </div>
                
                <div class="ai-disclaimer">
                    <i class="fas fa-exclamation-triangle"></i>
                    <div>
                        <strong>Nota Importante:</strong>
                        <p>Este diagnóstico es orientativo y generado por IA. Se requiere confirmación mediante examen físico y evaluación veterinaria profesional.</p>
                    </div>
                </div>
            </div>
        `;
        
        resultsDiv.innerHTML = resultsHTML;
        this.showNotification('Diagnóstico IA completado', 'success');
    }

    generateDiagnoses(symptoms) {
        const diagnoses = [
            {
                name: 'Gastroenteritis',
                probability: 85,
                severity: 'high',
                description: 'Inflamación del tracto gastrointestinal, posiblemente de origen alimentario',
                matchingSymptoms: symptoms.filter(s => ['Vómito', 'Diarrea', 'Pérdida de apetito'].includes(s))
            },
            {
                name: 'Intoxicación Alimentaria',
                probability: 60,
                severity: 'medium',
                description: 'Posible ingesta de alimento en mal estado o tóxico',
                matchingSymptoms: symptoms.filter(s => ['Vómito', 'Letargo'].includes(s))
            },
            {
                name: 'Parasitosis Intestinal',
                probability: 45,
                severity: 'low',
                description: 'Presencia de parásitos intestinales',
                matchingSymptoms: symptoms.filter(s => ['Diarrea', 'Pérdida de apetito'].includes(s))
            }
        ];

        return diagnoses.filter(d => d.matchingSymptoms.length > 0);
    }

    resetDiagnosisForm() {
        const form = document.querySelector('.symptoms-form');
        if (form) form.reset();
        
        const resultsDiv = document.getElementById('diagnosisResults');
        const confidenceBar = document.querySelector('.confidence-fill');
        const confidenceValue = document.querySelector('.confidence-value');
        
        if (resultsDiv) {
            resultsDiv.innerHTML = `
                <div class="results-placeholder">
                    <div class="placeholder-icon">
                        <i class="fas fa-brain"></i>
                    </div>
                    <h4>Listo para Analizar</h4>
                    <p>Completa la información de síntomas para obtener un diagnóstico asistido por IA</p>
                </div>
            `;
        }
        
        if (confidenceBar) confidenceBar.style.width = '0%';
        if (confidenceValue) confidenceValue.textContent = '0%';
    }

    // Sistema de notificaciones
    setupNotificationSystem() {
        // Crear contenedor de notificaciones si no existe
        if (!document.querySelector('.notifications-container')) {
            const container = document.createElement('div');
            container.className = 'notifications-container';
            container.style.cssText = `
                position: fixed;
                top: 100px;
                right: 20px;
                z-index: 3000;
                display: flex;
                flex-direction: column;
                gap: 12px;
                max-width: 400px;
            `;
            document.body.appendChild(container);
        }
    }

    showNotification(message, type = 'info', duration = 4000) {
        const container = document.querySelector('.notifications-container');
        if (!container) return;

        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        
        const icons = {
            success: 'fa-check-circle',
            error: 'fa-exclamation-circle',
            warning: 'fa-exclamation-triangle',
            info: 'fa-info-circle'
        };

        const colors = {
            success: { bg: '#10b981', border: '#059669' },
            error: { bg: '#ef4444', border: '#dc2626' },
            warning: { bg: '#f59e0b', border: '#d97706' },
            info: { bg: '#0ea5e9', border: '#0284c7' }
        };

        notification.style.cssText = `
            background: ${colors[type].bg};
            color: white;
            padding: 16px 20px;
            border-radius: 12px;
            border-left: 4px solid ${colors[type].border};
            box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05);
            display: flex;
            align-items: center;
            gap: 12px;
            transform: translateX(400px);
            transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
            cursor: pointer;
            font-weight: 500;
            backdrop-filter: blur(8px);
        `;

        notification.innerHTML = `
            <i class="fas ${icons[type]}" style="font-size: 1.25rem; opacity: 0.9;"></i>
            <span style="flex: 1;">${message}</span>
            <i class="fas fa-times" style="opacity: 0.7; font-size: 0.875rem;"></i>
        `;

        // Agregar al contenedor
        container.appendChild(notification);

        // Animar entrada
        setTimeout(() => {
            notification.style.transform = 'translateX(0)';
        }, 50);

        // Auto-dismiss
        const timeoutId = setTimeout(() => {
            this.dismissNotification(notification);
        }, duration);

        // Click para cerrar
        notification.addEventListener('click', () => {
            clearTimeout(timeoutId);
            this.dismissNotification(notification);
        });

        // Agregar a la lista de notificaciones
        this.notifications.push({ element: notification, timeoutId });
    }

    dismissNotification(notification) {
        notification.style.transform = 'translateX(400px)';
        notification.style.opacity = '0';
        
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 300);

        // Remover de la lista
        this.notifications = this.notifications.filter(n => n.element !== notification);
    }

    // Carga de datos
    loadInitialData() {
        // Datos de ejemplo
        this.pets = [
            {
                id: 1,
                name: 'Max',
                species: 'Canino',
                breed: 'Golden Retriever',
                age: 3,
                weight: 33.2,
                owner: 'Carlos Mendoza',
                createdAt: '2025-01-15T10:00:00Z'
            },
            {
                id: 2,
                name: 'Luna',
                species: 'Felino',
                breed: 'Persa',
                age: 2,
                weight: 4.1,
                owner: 'María González',
                createdAt: '2025-02-20T14:30:00Z'
            }
        ];

        this.appointments = [
            {
                id: 1,
                owner: 'Carlos Mendoza',
                pet: 'Max',
                date: '2025-07-26',
                time: '09:00',
                type: 'Control General',
                status: 'pending',
                phone: '+56 9 8765 4321'
            },
            {
                id: 2,
                owner: 'María González',
                pet: 'Luna',
                date: '2025-07-26',
                time: '10:30',
                type: 'Vacunación',
                status: 'completed',
                phone: '+56 9 1234 5678'
            }
        ];

        // Cargar datos en UI
        this.updateDashboardStats();
        this.updateAppointmentsList();
        this.loadMedicalRecords();
    }

    updateDashboardStats() {
        // Actualizar contadores en las estadísticas
        const stats = {
            patients: this.pets.length,
            appointments: this.appointments.filter(a => a.date === '2025-07-26').length,
            pending: this.appointments.filter(a => a.status === 'pending').length
        };

        // Actualizar elementos en el DOM
        document.querySelectorAll('.stat-content h3').forEach((element, index) => {
            switch(index) {
                case 0:
                    element.textContent = stats.patients;
                    break;
                case 1:
                    element.textContent = stats.appointments;
                    break;
            }
        });

        // Actualizar badges en feature cards
        document.querySelectorAll('.feature-badge span').forEach((badge, index) => {
            switch(index) {
                case 0:
                    badge.textContent = `${stats.patients} monitoreadas`;
                    break;
                case 1:
                    badge.textContent = `${stats.appointments} citas hoy`;
                    break;
            }
        });
    }

    updateAppointmentsList() {
        const appointmentsGrid = document.querySelector('.appointments-grid');
        if (!appointmentsGrid) return;

        appointmentsGrid.innerHTML = this.appointments.map(appointment => `
            <div class="appointment-card" data-id="${appointment.id}">
                <div class="appointment-time">
                    <span class="time">${appointment.time}</span>
                    <span class="duration">30 min</span>
                </div>
                <div class="appointment-info">
                    <h4>${appointment.pet} - ${appointment.type}</h4>
                    <p><i class="fas fa-user"></i> ${appointment.owner}</p>
                    <p><i class="fas fa-phone"></i> ${appointment.phone || 'Sin teléfono'}</p>
                </div>
                <div class="appointment-status ${appointment.status}">
                    <i class="fas fa-${appointment.status === 'completed' ? 'check' : 'clock'}"></i>
                    <span>${appointment.status === 'completed' ? 'Completada' : 'Pendiente'}</span>
                </div>
            </div>
        `).join('');

        // Agregar event listeners para cambiar estado
        appointmentsGrid.querySelectorAll('.appointment-card').forEach(card => {
            card.addEventListener('click', () => this.toggleAppointmentStatus(card));
        });
    }

    toggleAppointmentStatus(card) {
        const appointmentId = parseInt(card.dataset.id);
        const appointment = this.appointments.find(a => a.id === appointmentId);
        
        if (appointment && appointment.status === 'pending') {
            appointment.status = 'completed';
            this.updateAppointmentsList();
            this.showNotification(`Cita de ${appointment.pet} marcada como completada`, 'success');
        }
    }

    loadMedicalRecords() {
        const recordsGrid = document.querySelector('.records-grid');
        if (!recordsGrid) return;

        recordsGrid.innerHTML = this.pets.map(pet => `
            <div class="record-card">
                <div class="record-avatar">
                    <img src="https://images.unsplash.com/photo-${pet.species === 'Canino' ? '1552053831-71594a27632d' : '1514888286974-6c03e2ca1dba'}?w=60&h=60&fit=crop&crop=face" alt="${pet.name}">
                </div>
                <div class="record-info">
                    <h4>${pet.name}</h4>
                    <p>${pet.breed} • ${pet.age} años</p>
                    <span class="last-visit">Propietario: ${pet.owner}</span>
                </div>
                <div class="record-actions">
                    <button class="btn btn-outline btn-sm" onclick="vetCare.viewPetRecord('${pet.id}')">
                        <i class="fas fa-eye"></i>
                        Ver Ficha
                    </button>
                </div>
            </div>
        `).join('');
    }

    viewPetRecord(petId) {
        const pet = this.pets.find(p => p.id == petId);
        if (pet) {
            this.showNotification(`Abriendo ficha médica de ${pet.name}`, 'info');
            // Aquí implementarías la lógica para mostrar la ficha completa
        }
    }

    // Métodos para cargar datos específicos
    loadWeightData() {
        // Regenerar gráficos de peso
        this.setupCharts();
    }

    loadClinicData() {
        this.updateAppointmentsList();
    }

    loadAppointments() {
        this.updateAppointmentsList();
    }

    loadVaccineData() {
        // Cargar datos de vacunas y tratamientos
        this.generateCalendar();
    }

    updateBillingData() {
        // Actualizar datos de facturación
        const today = new Date().toLocaleDateString('es-CL', {
            day: '2-digit',
            month: '2-digit',
            year: 'numeric'
        });
        
        // Simular cálculos
        const dailyRevenue = this.appointments
            .filter(a => a.status === 'completed')
            .length * 25000; // Promedio por consulta
            
        document.querySelectorAll('.summary-content h3').forEach((element, index) => {
            if (index === 0) {
                element.textContent = `${dailyRevenue.toLocaleString()}`;
            }
        });
    }

    checkInventoryLevels() {
        // Verificar niveles de inventario y mostrar alertas
        const lowStockItems = [
            { name: 'Antiparasitario', stock: 3, minimum: 10 }
        ];

        lowStockItems.forEach(item => {
            setTimeout(() => {
                this.showNotification(`Stock bajo: ${item.name} (${item.stock} unidades)`, 'warning');
            }, 1000);
        });
    }

    updateSalesChart() {
        this.createSalesChart();
    }
    loadWeightData() {
        // Regenerar gráficos de peso
        this.setupCharts();
    }

    loadClinicData() {
        this.updateAppointmentsList();
    }

    loadVaccineData() {
        // Cargar datos de vacunas y tratamientos
        this.generateCalendar();
    }

    updateBillingData() {
        // Actualizar datos de facturación
        const today = new Date().toLocaleDateString('es-CL', {
            day: '2-digit',
            month: '2-digit',
            year: 'numeric'
        });
        
        // Simular cálculos
        const dailyRevenue = this.appointments
            .filter(a => a.status === 'completed')
            .length * 25000; // Promedio por consulta
            
        document.querySelectorAll('.summary-content h3').forEach((element, index) => {
            if (index === 0) {
                element.textContent = `$${dailyRevenue.toLocaleString()}`;
            }
        });
    }

    checkInventoryLevels() {
        // Verificar niveles de inventario y mostrar alertas
        const lowStockItems = [
            { name: 'Antiparasitario', stock: 3, minimum: 10 }
        ];

        lowStockItems.forEach(item => {
            setTimeout(() => {
                this.showNotification(`Stock bajo: ${item.name} (${item.stock} unidades)`, 'warning');
            }, 1000);
        });
    }

    updateSalesChart() {
        this.createSalesChart();
    }

    // Navegación móvil
    toggleMobileNav() {
        const navMenu = document.querySelector('.nav-menu');
        if (navMenu) {
            navMenu.style.display = navMenu.style.display === 'flex' ? 'none' : 'flex';
        }
    }

    // Métodos públicos para uso global
    static getInstance() {
        if (!VetCareSystem.instance) {
            VetCareSystem.instance = new VetCareSystem();
        }
        return VetCareSystem.instance;
    }
}

// Inicializar sistema cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', function() {
    window.vetCare = VetCareSystem.getInstance();
});

// Funciones globales para compatibilidad con HTML existente
function showSection(sectionId) {
    if (window.vetCare) {
        window.vetCare.showSection(sectionId);
    }
}

function showTab(tabId) {
    if (window.vetCare) {
        window.vetCare.showTab(tabId);
    }
}

function openModal(modalId) {
    if (window.vetCare) {
        window.vetCare.openModal(modalId);
    }
}

function closeModal(modalId) {
    if (window.vetCare) {
        window.vetCare.closeModal(modalId);
    }
}

function runDiagnosis() {
    if (window.vetCare) {
        window.vetCare.runDiagnosis();
    }
}

// Manejo de errores globales
window.addEventListener('error', function(e) {
    console.error('Error en VetCare Pro:', e.error);
    if (window.vetCare) {
        window.vetCare.showNotification('Ha ocurrido un error. Reintentando...', 'error');
    }
});

// Prevenir salida accidental
window.addEventListener('beforeunload', function(e) {
    const hasUnsavedData = document.querySelectorAll('input:not([type="checkbox"]):not([type="radio"]), textarea, select').some(input => input.value.trim() !== '');
    
    if (hasUnsavedData) {
        e.preventDefault();
        e.returnValue = '¿Estás seguro de que deseas salir? Los cambios no guardados se perderán.';
        return e.returnValue;
    }
});
