// VetCare Pro - Veterinary Database
// Base de datos de veterinarias en la Región del Biobío, Chile

const veterinaryDatabase = [
    {
        id: 'vet_001',
        name: 'Clínica Veterinaria Concepción',
        specialty: 'general',
        specialties: ['general', 'surgery', 'dentistry'],
        phone: '+56 41 2234567',
        whatsapp: '+56987654321',
        email: 'contacto@vetconcepcion.cl',
        website: 'https://www.veterinariaconcepcion.cl',
        address: 'Av. Libertador Bernardo O\'Higgins 1456, Concepción',
        hours: 'Lun-Vie 8:00-20:00, Sáb 9:00-14:00',
        coordinates: {
            lat: -36.8270,
            lng: -73.0498
        },
        rating: 4.7,
        reviewCount: 156,
        price: '$18.000 - $28.000',
        emergency: false,
        image: 'https://images.unsplash.com/photo-1629901925121-8a141c2a42f4?w=300&h=300&fit=crop&crop=center',
        description: 'Clínica veterinaria moderna en el centro de Concepción con más de 20 años de experiencia. Equipamiento de última generación y veterinarios especializados.',
        services: [
            'Consultas generales',
            'Cirugías menores y mayores',
            'Vacunación completa',
            'Limpieza dental',
            'Radiografías digitales',
            'Análisis clínicos',
            'Hospitalización'
        ]
    },
    {
        id: 'vet_002',
        name: 'Hospital Veterinario del Biobío',
        specialty: 'emergency',
        specialties: ['emergency', 'surgery', 'cardiology'],
        phone: '+56 41 2345678',
        whatsapp: '+56976543210',
        email: 'emergencias@hospitalvetbiobio.cl',
        website: 'https://www.hospitalvetbiobio.cl',
        address: 'Av. Paicaví 3847, Concepción',
        hours: '24 horas todos los días',
        coordinates: {
            lat: -36.8201,
            lng: -73.0444
        },
        rating: 4.9,
        reviewCount: 234,
        price: '$25.000 - $45.000',
        emergency: true,
        image: 'https://images.unsplash.com/photo-1551601651-2a8555f1a136?w=300&h=300&fit=crop&crop=center',
        description: 'Hospital veterinario de emergencias 24 horas con UCI para mascotas. Referente en la región para casos críticos y cirugías complejas.',
        services: [
            'Emergencias 24/7',
            'UCI veterinaria',
            'Cirugía de emergencia',
            'Cardiología',
            'Hospitalización intensiva',
            'Imagenología avanzada',
            'Medicina interna'
        ]
    },
    {
        id: 'vet_003',
        name: 'Veterinaria San Pedro - Dr. Morales',
        specialty: 'general',
        specialties: ['general', 'exotic'],
        phone: '+56 41 2456789',
        whatsapp: '+56965432109',
        email: 'drmorales@vetsanpedro.cl',
        address: 'Av. Arturo Prat 2341, San Pedro de la Paz',
        hours: 'Lun-Vie 9:00-19:00, Sáb 9:00-13:00',
        coordinates: {
            lat: -36.8324,
            lng: -73.1120
        },
        rating: 4.4,
        reviewCount: 89,
        price: '$15.000 - $25.000',
        emergency: false,
        image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?w=300&h=300&fit=crop&crop=center',
        description: 'Veterinaria familiar especializada en medicina general y animales exóticos. Atención personalizada en San Pedro de la Paz.',
        services: [
            'Consultas generales',
            'Atención de animales exóticos',
            'Vacunación',
            'Esterilización',
            'Desparasitación',
            'Consultas nutricionales'
        ]
    },
    {
        id: 'vet_004',
        name: 'Centro Veterinario Talcahuano',
        specialty: 'surgery',
        specialties: ['surgery', 'general', 'dentistry'],
        phone: '+56 41 2567890',
        whatsapp: '+56954321098',
        email: 'contacto@vettalcahuano.cl',
        address: 'Av. Colón 1247, Talcahuano',
        hours: 'Lun-Vie 8:30-18:30, Sáb 9:00-14:00',
        coordinates: {
            lat: -36.7167,
            lng: -73.1167
        },
        rating: 4.3,
        reviewCount: 76,
        price: '$16.000 - $26.000',
        emergency: false,
        image: 'https://images.unsplash.com/photo-1607734834519-d8576ae60ea4?w=300&h=300&fit=crop&crop=center',
        description: 'Centro veterinario especializado en cirugías y procedimientos dentales. Atendemos toda la zona portuaria de Talcahuano.',
        services: [
            'Cirugías laparoscópicas',
            'Odontología veterinaria',
            'Ortopedia',
            'Oftalmología',
            'Consultas generales',
            'Vacunación'
        ]
    },
    {
        id: 'vet_005',
        name: 'Clínica Veterinaria Chillán',
        specialty: 'general',
        specialties: ['general', 'dermatology'],
        phone: '+56 42 2678901',
        whatsapp: '+56943210987',
        email: 'info@vetchillan.cl',
        address: 'Av. Libertad 756, Chillán',
        hours: 'Lun-Vie 9:00-18:00, Sáb 9:00-13:00',
        coordinates: {
            lat: -36.6062,
            lng: -72.1038
        },
        rating: 4.2,
        reviewCount: 54,
        price: '$12.000 - $22.000',
        emergency: false,
        image: 'https://images.unsplash.com/photo-1415369629372-26f2fe60c467?w=300&h=300&fit=crop&crop=center',
        description: 'Clínica veterinaria con enfoque en dermatología y medicina preventiva. Serving the greater Chillán area.',
        services: [
            'Dermatología veterinaria',
            'Consultas generales',
            'Medicina preventiva',
            'Vacunación',
            'Control de pulgas y garrapatas',
            'Nutrición'
        ]
    },
    {
        id: 'vet_006',
        name: 'Veterinaria Los Ángeles - PetCare',
        specialty: 'exotic',
        specialties: ['exotic', 'general'],
        phone: '+56 43 2789012',
        whatsapp: '+56932109876',
        email: 'petcare@vetlosangeles.cl',
        address: 'Av. Ricardo Vicuña 234, Los Ángeles',
        hours: 'Lun-Vie 8:00-19:00, Sáb 9:00-15:00',
        coordinates: {
            lat: -37.4689,
            lng: -72.3540
        },
        rating: 4.6,
        reviewCount: 97,
        price: '$18.000 - $30.000',
        emergency: false,
        image: 'https://images.unsplash.com/photo-1583337130417-3346a1be7dee?w=300&h=300&fit=crop&crop=center',
        description: 'Especialistas en animales exóticos: aves, reptiles, roedores. También atención integral para perros y gatos en Los Ángeles.',
        services: [
            'Medicina de animales exóticos',
            'Aves ornamentales',
            'Reptiles y anfibios',
            'Roedores y conejos',
            'Consultas felinas y caninas',
            'Cirugía menor'
        ]
    },
    {
        id: 'vet_007',
        name: 'Hospital Veterinario Urgencias Biobío',
        specialty: 'emergency',
        specialties: ['emergency', 'surgery', 'general'],
        phone: '+56 41 2890123',
        whatsapp: '+56921098765',
        email: 'urgencias@emergenciasbiobio.cl',
        address: 'Av. Pedro de Valdivia 1876, Hualpén',
        hours: '24 horas todos los días',
        coordinates: {
            lat: -36.7833,
            lng: -73.1500
        },
        rating: 4.5,
        reviewCount: 178,
        price: '$30.000 - $50.000',
        emergency: true,
        image: 'https://images.unsplash.com/photo-1519052537078-e6302a4968d4?w=300&h=300&fit=crop&crop=center',
        description: 'Hospital de emergencias veterinarias región del Biobío. Atención 24/7 con ambulancia veterinaria para Gran Concepción.',
        services: [
            'Emergencias 24 horas',
            'Ambulancia veterinaria',
            'UCI veterinaria',
            'Cirugía de urgencia',
            'Traumatología',
            'Toxicología'
        ]
    },
    {
        id: 'vet_008',
        name: 'Clínica Veterinaria Elite - Concepción Centro',
        specialty: 'general',
        specialties: ['general', 'oncology', 'cardiology'],
        phone: '+56 41 2901234',
        whatsapp: '+56910987654',
        email: 'elite@vetconcepcion.cl',
        website: 'https://www.veteliteconce.cl',
        address: 'Calle Barros Arana 1234, Concepción',
        hours: 'Lun-Vie 8:00-20:00, Sáb 9:00-16:00',
        coordinates: {
            lat: -36.8268,
            lng: -73.0498
        },
        rating: 4.8,
        reviewCount: 189,
        price: '$22.000 - $38.000',
        emergency: false,
        image: 'https://images.unsplash.com/photo-1601758228041-f3b2795255f1?w=300&h=300&fit=crop&crop=center',
        description: 'Clínica veterinaria premium en el centro de Concepción con especialistas en oncología y cardiología. Tecnología de punta.',
        services: [
            'Oncología veterinaria',
            'Cardiología',
            'Medicina interna',
            'Quimioterapia',
            'Ecocardiografía',
            'Consultas especializadas'
        ]
    },
    {
        id: 'vet_009',
        name: 'Veterinaria Familiar Coronel',
        specialty: 'general',
        specialties: ['general'],
        phone: '+56 41 3012345',
        whatsapp: '+56909876543',
        email: 'veterinaria@coronel.cl',
        address: 'Av. Manuel Rodríguez 567, Coronel',
        hours: 'Lun-Vie 9:00-18:00, Sáb 9:00-14:00',
        coordinates: {
            lat: -37.0330,
            lng: -73.1394
        },
        rating: 4.1,
        reviewCount: 43,
        price: '$10.000 - $18.000',
        emergency: false,
        image: 'https://images.unsplash.com/photo-1560743173-567a3b5658b1?w=300&h=300&fit=crop&crop=center',
        description: 'Veterinaria de barrio con atención cálida y precios justos. Especializados en medicina preventiva en Coronel.',
        services: [
            'Consultas generales',
            'Vacunación',
            'Desparasitación',
            'Esterilización básica',
            'Control de peso',
            'Primeros auxilios'
        ]
    },
    {
        id: 'vet_010',
        name: 'Centro Veterinario Integrado - Tomé',
        specialty: 'surgery',
        specialties: ['surgery', 'general', 'emergency'],
        phone: '+56 41 3123456',
        whatsapp: '+56998765432',
        email: 'cvi@vettome.cl',
        address: 'Av. Diego Portales 890, Tomé',
        hours: 'Lun-Vie 8:00-20:00, Sáb-Dom 10:00-18:00',
        coordinates: {
            lat: -36.6166,
            lng: -72.9500
        },
        rating: 4.4,
        reviewCount: 87,
        price: '$14.000 - $28.000',
        emergency: false,
        image: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=300&h=300&fit=crop&crop=center',
        description: 'Centro veterinario integral con quirófanos modernos. Atendemos la zona costera desde Tomé hasta Penco.',
        services: [
            'Cirugías programadas',
            'Emergencias diurnas',
            'Traumatología',
            'Consultas generales',
            'Vacunación',
            'Hospitalización diurna'
        ]
    },
    {
        id: 'vet_011',
        name: 'Clínica Veterinaria Dental Biobío',
        specialty: 'dentistry',
        specialties: ['dentistry', 'general'],
        phone: '+56 41 3234567',
        whatsapp: '+56987654321',
        email: 'dental@vetbiobio.cl',
        address: 'Av. Alessandri 1456, Concepción',
        hours: 'Lun-Vie 9:00-18:00, Sáb 10:00-14:00',
        coordinates: {
            lat: -36.8201,
            lng: -73.0500
        },
        rating: 4.3,
        reviewCount: 62,
        price: '$16.000 - $35.000',
        emergency: false,
        image: 'https://images.unsplash.com/photo-1551601651-2a8555f1a136?w=300&h=300&fit=crop&crop=center',
        description: 'Especialistas en odontología veterinaria y cirugía oral. Primera clínica dental veterinaria especializada del Biobío.',
        services: [
            'Limpieza dental profesional',
            'Extracciones dentales',
            'Cirugía oral',
            'Tratamiento de gingivitis',
            'Consultas generales',
            'Profilaxis dental'
        ]
    },
    {
        id: 'vet_012',
        name: 'Veterinaria Móvil Gran Concepción',
        specialty: 'general',
        specialties: ['general'],
        phone: '+56 9 8765 4321',
        whatsapp: '+56987654321',
        email: 'movil@vetconcepcion.cl',
        website: 'https://www.veterinariamovil.cl',
        address: 'Servicio a domicilio - Gran Concepción y Región del Biobío',
        hours: 'Lun-Sáb 8:00-20:00 (Citas programadas)',
        coordinates: {
            lat: -36.8270,
            lng: -73.0498
        },
        rating: 4.7,
        reviewCount: 156,
        price: '$25.000 - $40.000 (incluye traslado)',
        emergency: false,
        image: 'https://images.unsplash.com/photo-1574158622682-e40e69881006?w=300&h=300&fit=crop&crop=center',
        description: 'Servicio veterinario a domicilio para mayor comodidad. Cubrimos todo Gran Concepción: Concepción, Talcahuano, San Pedro, Hualpén.',
        services: [
            'Consultas a domicilio',
            'Vacunación domiciliaria',
            'Toma de muestras',
            'Eutanasia humanitaria',
            'Consultas geriátricas',
            'Seguimiento post-cirugía'
        ]
    }
];

// Función para obtener veterinarias por especialidad
function getVeterinariesBySpecialty(specialty) {
    return veterinaryDatabase.filter(vet => 
        vet.specialty === specialty || 
        (vet.specialties && vet.specialties.includes(specialty))
    );
}

// Función para obtener veterinarias abiertas ahora
function getOpenVeterinaries() {
    const now = new Date();
    const currentHour = now.getHours();
    const currentDay = now.getDay();
    
    return veterinaryDatabase.filter(vet => {
        if (vet.emergency) return true;
        if (currentDay === 0 || currentDay === 6) return false; // Weekend
        return currentHour >= 9 && currentHour < 18;
    });
}

// Función para obtener veterinarias de emergencia
function getEmergencyVeterinaries() {
    return veterinaryDatabase.filter(vet => vet.emergency);
}

// Función para buscar veterinarias por texto
function searchVeterinaries(searchTerm) {
    const term = searchTerm.toLowerCase();
    return veterinaryDatabase.filter(vet => 
        vet.name.toLowerCase().includes(term) ||
        vet.address.toLowerCase().includes(term) ||
        vet.description.toLowerCase().includes(term) ||
        vet.services.some(service => service.toLowerCase().includes(term))
    );
}

// Función para obtener veterinarias por ciudad
function getVeterinariesByCity(city) {
    const cityKeywords = {
        'concepcion': ['concepción', 'concepcion'],
        'talcahuano': ['talcahuano'],
        'chillan': ['chillán', 'chillan'],
        'losangeles': ['los ángeles', 'los angeles'],
        'sanpedro': ['san pedro'],
        'hualpen': ['hualpén', 'hualpen'],
        'coronel': ['coronel'],
        'tome': ['tomé', 'tome'],
        'penco': ['penco']
    };
    
    const cityLower = city.toLowerCase();
    return veterinaryDatabase.filter(vet => {
        const address = vet.address.toLowerCase();
        return Object.values(cityKeywords).some(keywords => 
            keywords.some(keyword => 
                address.includes(keyword) || cityLower.includes(keyword)
            )
        );
    });
}

// Exportar funciones utilitarias
window.veterinaryUtils = {
    getVeterinariesBySpecialty,
    getOpenVeterinaries,
    getEmergencyVeterinaries,
    searchVeterinaries,
    getVeterinariesByCity
};

console.log('🏥 Veterinary Database Loaded (Región del Biobío):', veterinaryDatabase.length, 'veterinaries');