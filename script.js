// ==============================
// TRANSLATIONS DATABASE
// ==============================
const translations = {
    es: {
        loader: "Descubriendo el Paraíso...",
        nav_home: "Inicio",
        nav_experiences: "Experiencias",
        nav_excursions: "Excursiones",
        nav_gallery: "Galería",
        nav_testimonials: "Testimonios",
        nav_map: "Mapa",
        nav_contact: "Contacto",
        nav_book: "Reservar Ahora",
        hero_badge: "✨ Destino #1 del Caribe",
        hero_title1: "Descubre la Magia de",
        hero_subtitle: "Vive experiencias únicas en el paraíso caribeño. Playas cristalinas, montañas majestuosas, cultura vibrante y aventuras inolvidables te esperan.",
        hero_btn1: "Explorar Excursiones",
        hero_btn2: "Ver Video",
        stat1: "Excursiones",
        stat2: "Viajeros Felices",
        stat3: "Destinos",
        scroll: "Desliza hacia abajo",
        exp_tag: "¿POR QUÉ ELEGIRNOS?",
        exp_title: "Experiencias que ",
        exp_desc: "No somos una agencia más. Creamos momentos mágicos que recordarás por siempre.",
        exp1_title: "Aventuras Acuáticas",
        exp1_desc: "Snorkel en arrecifes vírgenes, buceo con mantarrayas, kayak en manglares bioluminiscentes y surf en olas perfectas.",
        exp2_title: "Montaña & Naturaleza",
        exp2_desc: "Senderismo en Pico Duarte, rafting en Jarabacoa, tirolesas sobre cascadas y campamentos bajo las estrellas.",
        exp3_title: "Cultura & Historia",
        exp3_desc: "Recorre la Ciudad Colonial, descubre el merengue, degusta gastronomía local y vive el carnaval dominicano.",
        exp4_title: "Relax & Bienestar",
        exp4_desc: "Spa en resorts de lujo, yoga frente al mar, retiros de meditación y terapias con productos naturales locales.",
        exp5_title: "Gastronomía",
        exp5_desc: "Tours de ron y cacao, cenas en la playa, cocina criolla con chefs locales y experiencias de maridaje tropical.",
        exp6_title: "Experiencias VIP",
        exp6_desc: "Helicóptero sobre las costas, yate privado a islas secretas, cenas exclusivas y tours fotográficos con drone.",
        exp_activities: "actividades",
        video_tag: "🎬 DESCUBRE EN VIDEO",
        video_title: "Siente el Caribe en Cada Segundo",
        video_desc: "Un vistazo a lo que te espera en la República Dominicana",
        exc_tag: "🗺️ NUESTRAS EXCURSIONES",
        exc_title: "Excursiones ",
        exc_desc: "Cada excursión es una aventura diseñada para crear recuerdos que durarán toda la vida.",
        filter_all: "Todas",
        filter_beach: "Playas",
        filter_adventure: "Aventura",
        filter_culture: "Cultura",
        filter_nature: "Naturaleza",
        filter_luxury: "Lujo",
        badge_hot: "🔥 Popular",
        badge_new: "✨ Nuevo",
        badge_adv: "Aventura",
        badge_cult: "Cultural",
        badge_lux: "Premium",
        price_from: "Desde",
        included: "Incluido",
        premium_inc: "Premium",
        exc1_name: "Isla Saona Paradise",
        exc1_desc: "Navega en catamarán a la isla más hermosa del Caribe. Piscinas naturales, estrellas de mar y playas vírgenes.",
        exc2_name: "Ballenas Jorobadas de Samaná",
        exc2_desc: "Observa las majestuosas ballenas jorobadas en su migración anual. Una experiencia única de enero a marzo.",
        exc3_name: "Aventura Extrema en Jarabacoa",
        exc3_desc: "Rafting en el Río Yaque del Norte, rappel en cascadas, canyoning y parapente con vistas espectaculares.",
        exc4_name: "Ciudad Colonial: 500 Años de Historia",
        exc4_desc: "Recorre la primera ciudad del Nuevo Mundo. Alcázar de Colón, la Catedral Primada y calles empedradas.",
        exc5_name: "Catamarán VIP al Atardecer",
        exc5_desc: "Navegación privada en catamarán de lujo, champagne, snorkel en arrecifes y cena gourmet bajo las estrellas.",
        exc6_name: "27 Charcos de Damajagua",
        exc6_desc: "Escala y salta por 27 cascadas naturales en la selva tropical. Una aventura acuática que te quitará el aliento.",
        book_now: "Reservar Ahora",
        load_more: "Cargar Más Excursiones",
        gal_tag: "📸 GALERÍA",
        gal_title: "Momentos que ",
        gal_desc: "Imágenes capturadas por nuestros viajeros que demuestran la belleza de cada rincón.",
        test_tag: "💬 TESTIMONIOS",
        test_title: "Lo que Dicen Nuestros ",
        test1_text: '"La excursión a Isla Saona fue absolutamente mágica. El catamarán, las estrellas de mar, las piscinas naturales... ¡100% recomendado!"',
        test2_text: '"Ver las ballenas jorobadas en Samaná fue una experiencia que cambió mi vida. Lloramos de emoción."',
        test3_text: '"El rafting en Jarabacoa fue increíble. Adrenalina pura combinada con paisajes impresionantes. ¡Volveremos!"',
        test4_text: '"La visita a la Ciudad Colonial fue fascinante. Nuestro guía conocía cada rincón. ¡Un día perfecto!"',
        map_tag: "🗺️ EXPLORA EL MAPA",
        map_title: "Descubre Cada ",
        map_desc: "Haz clic en cada punto para descubrir las excursiones disponibles en cada destino.",
        pin_pp: "27 Charcos, Teleférico, Playas doradas",
        pin_sam: "Ballenas, El Limón, Las Terrenas",
        pin_jar: "Rafting, Pico Duarte, Cascadas",
        pin_sd: "Ciudad Colonial, Museos, Gastronomía",
        pin_pc: "Playas, Catamarán, Isla Saona",
        pin_bay: "Buceo, Isla Saona, Parque Nacional",
        pin_exc: "excursiones",
        cta_title: "¿Listo para la Aventura de tu Vida?",
        cta_desc: "Reserva hoy y obtén un 15% de descuento en tu primera excursión.",
        cta_btn1: "Reservar con Descuento",
        cta_btn2: "WhatsApp Directo",
        trust1: "Pago Seguro",
        trust2: "Cancelación Gratis",
        trust3: "Soporte 24/7",
        contact_tag: "📩 CONTÁCTANOS",
        contact_title: "Planifica tu ",
        contact_loc: "Ubicación",
        contact_phone: "Teléfono",
        contact_hours: "Horario",
        contact_schedule: "Lun - Dom: 7:00 AM - 10:00 PM",
        form_name: "Nombre Completo",
        form_phone: "Teléfono",
        form_date: "Fecha del Viaje",
        form_excursion: "Excursión de Interés",
        form_select: "Selecciona una excursión",
        form_other: "Otra",
        form_message: "Mensaje",
        form_msg_placeholder: "Cuéntanos sobre tu viaje ideal...",
        form_submit: "Enviar Solicitud",
        footer_desc: "Tu puerta al paraíso caribeño. Creamos experiencias únicas e inolvidables desde 2010.",
        footer_exc: "Excursiones",
        footer_dest: "Destinos",
        footer_info: "Información",
        footer_about: "Sobre Nosotros",
        footer_faq: "Preguntas Frecuentes",
        footer_terms: "Términos y Condiciones",
        footer_privacy: "Política de Privacidad",
        footer_cancel: "Política de Cancelación",
        footer_blog: "Blog de Viajes",
        footer_rights: "Todos los derechos reservados.",
        wa_text: "¿Necesitas ayuda?"
    },
    en: {
        loader: "Discovering Paradise...",
        nav_home: "Home",
        nav_experiences: "Experiences",
        nav_excursions: "Excursions",
        nav_gallery: "Gallery",
        nav_testimonials: "Testimonials",
        nav_map: "Map",
        nav_contact: "Contact",
        nav_book: "Book Now",
        hero_badge: "✨ #1 Caribbean Destination",
        hero_title1: "Discover the Magic of",
        hero_subtitle: "Live unique experiences in the Caribbean paradise. Crystal-clear beaches, majestic mountains, vibrant culture and unforgettable adventures await you.",
        hero_btn1: "Explore Excursions",
        hero_btn2: "Watch Video",
        stat1: "Excursions",
        stat2: "Happy Travelers",
        stat3: "Destinations",
        scroll: "Scroll down",
        exp_tag: "WHY CHOOSE US?",
        exp_title: "Life-Changing ",
        exp_desc: "We are not just another agency. We create magical moments you'll remember forever.",
        exp1_title: "Water Adventures",
        exp1_desc: "Snorkeling in pristine reefs, diving with manta rays, kayaking in bioluminescent mangroves and surfing perfect waves.",
        exp2_title: "Mountain & Nature",
        exp2_desc: "Hiking at Pico Duarte, rafting in Jarabacoa, zip-lining over waterfalls and camping under the stars.",
        exp3_title: "Culture & History",
        exp3_desc: "Explore the Colonial City, discover merengue, taste local cuisine and experience the Dominican carnival.",
        exp4_title: "Relax & Wellness",
        exp4_desc: "Luxury resort spa, beachfront yoga, meditation retreats and therapies with local natural products.",
        exp5_title: "Gastronomy",
        exp5_desc: "Rum and cacao tours, beach dinners, Creole cooking with local chefs and tropical pairing experiences.",
        exp6_title: "VIP Experiences",
        exp6_desc: "Helicopter over the coasts, private yacht to secret islands, exclusive dinners and drone photo tours.",
        exp_activities: "activities",
        video_tag: "🎬 DISCOVER ON VIDEO",
        video_title: "Feel the Caribbean Every Second",
        video_desc: "A glimpse of what awaits you in the Dominican Republic",
        exc_tag: "🗺️ OUR EXCURSIONS",
        exc_title: "Unforgettable ",
        exc_desc: "Each excursion is an adventure designed to create memories that will last a lifetime.",
        filter_all: "All",
        filter_beach: "Beaches",
        filter_adventure: "Adventure",
        filter_culture: "Culture",
        filter_nature: "Nature",
        filter_luxury: "Luxury",
        badge_hot: "🔥 Popular",
        badge_new: "✨ New",
        badge_adv: "Adventure",
        badge_cult: "Cultural",
        badge_lux: "Premium",
        price_from: "From",
        included: "Included",
        premium_inc: "Premium",
        exc1_name: "Saona Island Paradise",
        exc1_desc: "Sail by catamaran to the most beautiful island in the Caribbean. Natural pools, starfish and pristine white sand beaches.",
        exc2_name: "Samaná Humpback Whales",
        exc2_desc: "Watch the majestic humpback whales on their annual migration. A unique experience from January to March.",
        exc3_name: "Extreme Adventure in Jarabacoa",
        exc3_desc: "Rafting on the Yaque del Norte River, waterfall rappelling, canyoning and paragliding with spectacular views.",
        exc4_name: "Colonial City: 500 Years of History",
        exc4_desc: "Walk through the first city of the New World. Alcázar de Colón, the Cathedral and cobblestone streets.",
        exc5_name: "VIP Sunset Catamaran",
        exc5_desc: "Private luxury catamaran sailing, champagne, reef snorkeling and gourmet dinner under the stars.",
        exc6_name: "27 Waterfalls of Damajagua",
        exc6_desc: "Climb and jump through 27 natural waterfalls in the tropical forest. A breathtaking aquatic adventure.",
        book_now: "Book Now",
        load_more: "Load More Excursions",
        gal_tag: "📸 GALLERY",
        gal_title: "Moments that ",
        gal_desc: "Images captured by our travelers showcasing the beauty of every corner.",
        test_tag: "💬 TESTIMONIALS",
        test_title: "What Our ",
        test1_text: '"The Saona Island excursion was absolutely magical. The catamaran, the starfish, the natural pools... 100% recommended!"',
        test2_text: '"Seeing the humpback whales in Samaná was a life-changing experience. We cried with emotion."',
        test3_text: '"The rafting in Jarabacoa was incredible! Pure adrenaline combined with breathtaking landscapes. We will return!"',
        test4_text: '"The Colonial City tour was fascinating! Our guide knew every corner and every story. A perfect day!"',
        map_tag: "🗺️ EXPLORE THE MAP",
        map_title: "Discover Every ",
        map_desc: "Click each point to discover available excursions at each destination.",
        pin_pp: "27 Waterfalls, Cable Car, Golden Beaches",
        pin_sam: "Whales, El Limón, Las Terrenas",
        pin_jar: "Rafting, Pico Duarte, Waterfalls",
        pin_sd: "Colonial City, Museums, Gastronomy",
        pin_pc: "Beaches, Catamaran, Saona Island",
        pin_bay: "Diving, Saona Island, National Park",
        pin_exc: "excursions",
        cta_title: "Ready for the Adventure of Your Life?",
        cta_desc: "Book today and get 15% off your first excursion.",
        cta_btn1: "Book with Discount",
        cta_btn2: "Direct WhatsApp",
        trust1: "Secure Payment",
        trust2: "Free Cancellation",
        trust3: "24/7 Support",
        contact_tag: "📩 CONTACT US",
        contact_title: "Plan Your ",
        contact_loc: "Location",
        contact_phone: "Phone",
        contact_hours: "Hours",
        contact_schedule: "Mon - Sun: 7:00 AM - 10:00 PM",
        form_name: "Full Name",
        form_phone: "Phone",
        form_date: "Travel Date",
        form_excursion: "Excursion of Interest",
        form_select: "Select an excursion",
        form_other: "Other",
        form_message: "Message",
        form_msg_placeholder: "Tell us about your ideal trip...",
        form_submit: "Send Request",
        footer_desc: "Your gateway to Caribbean paradise. Creating unique and unforgettable experiences since 2010.",
        footer_exc: "Excursions",
        footer_dest: "Destinations",
        footer_info: "Information",
        footer_about: "About Us",
        footer_faq: "FAQ",
        footer_terms: "Terms & Conditions",
        footer_privacy: "Privacy Policy",
        footer_cancel: "Cancellation Policy",
        footer_blog: "Travel Blog",
        footer_rights: "All rights reserved.",
        wa_text: "Need help?"
    },
    pt: {
        loader: "Descobrindo o Paraíso...",
        nav_home: "Início",
        nav_experiences: "Experiências",
        nav_excursions: "Excursões",
        nav_gallery: "Galeria",
        nav_testimonials: "Depoimentos",
        nav_map: "Mapa",
        nav_contact: "Contato",
        nav_book: "Reservar Agora",
        hero_badge: "✨ Destino #1 do Caribe",
        hero_title1: "Descubra a Magia da",
        hero_subtitle: "Viva experiências únicas no paraíso caribenho. Praias cristalinas, montanhas majestosas, cultura vibrante e aventuras inesquecíveis.",
        hero_btn1: "Explorar Excursões",
        hero_btn2: "Ver Vídeo",
        stat1: "Excursões",
        stat2: "Viajantes Felizes",
        stat3: "Destinos",
        scroll: "Deslize para baixo",
        exp_tag: "POR QUE NOS ESCOLHER?",
        exp_title: "Experiências que ",
        exp_desc: "Não somos apenas mais uma agência. Criamos momentos mágicos que você lembrará para sempre.",
        exp1_title: "Aventuras Aquáticas",
        exp1_desc: "Snorkel em recifes virgens, mergulho com arraias, caiaque em manguezais bioluminescentes e surf em ondas perfeitas.",
        exp2_title: "Montanha & Natureza",
        exp2_desc: "Trilha no Pico Duarte, rafting em Jarabacoa, tirolesa sobre cachoeiras e acampamento sob as estrelas.",
        exp3_title: "Cultura & História",
        exp3_desc: "Percorra a Cidade Colonial, descubra o merengue, deguste a gastronomia local e viva o carnaval dominicano.",
        exp4_title: "Relax & Bem-estar",
        exp4_desc: "Spa em resorts de luxo, yoga à beira-mar, retiros de meditação e terapias com produtos naturais locais.",
        exp5_title: "Gastronomia",
        exp5_desc: "Tours de rum e cacau, jantares na praia, culinária crioula com chefs locais e harmonização tropical.",
        exp6_title: "Experiências VIP",
        exp6_desc: "Helicóptero sobre as costas, iate privado para ilhas secretas, jantares exclusivos e tours com drone.",
        exp_activities: "atividades",
        video_tag: "🎬 DESCUBRA EM VÍDEO",
        video_title: "Sinta o Caribe a Cada Segundo",
        video_desc: "Um vislumbre do que te espera na República Dominicana",
        exc_tag: "🗺️ NOSSAS EXCURSÕES",
        exc_title: "Excursões ",
        exc_desc: "Cada excursão é uma aventura projetada para criar memórias que durarão a vida toda.",
        filter_all: "Todas",
        filter_beach: "Praias",
        filter_adventure: "Aventura",
        filter_culture: "Cultura",
        filter_nature: "Natureza",
        filter_luxury: "Luxo",
        badge_hot: "🔥 Popular",
        badge_new: "✨ Novo",
        badge_adv: "Aventura",
        badge_cult: "Cultural",
        badge_lux: "Premium",
        price_from: "A partir de",
        included: "Incluído",
        premium_inc: "Premium",
        exc1_name: "Ilha Saona Paraíso",
        exc1_desc: "Navegue de catamarã até a ilha mais bonita do Caribe. Piscinas naturais, estrelas do mar e praias virgens.",
        exc2_name: "Baleias Jubarte de Samaná",
        exc2_desc: "Observe as majestosas baleias jubarte em sua migração anual. Experiência única de janeiro a março.",
        exc3_name: "Aventura Extrema em Jarabacoa",
        exc3_desc: "Rafting no Rio Yaque del Norte, rapel em cachoeiras, canyoning e parapente com vistas espetaculares.",
        exc4_name: "Cidade Colonial: 500 Anos de História",
        exc4_desc: "Percorra a primeira cidade do Novo Mundo. Alcázar de Colón, a Catedral Primada e ruas de paralelepípedo.",
        exc5_name: "Catamarã VIP ao Pôr do Sol",
        exc5_desc: "Navegação privada em catamarã de luxo, champagne, snorkel em recifes e jantar gourmet sob as estrelas.",
        exc6_name: "27 Cachoeiras de Damajagua",
        exc6_desc: "Escale e salte por 27 cachoeiras naturais na floresta tropical. Uma aventura de tirar o fôlego.",
        book_now: "Reservar Agora",
        load_more: "Carregar Mais Excursões",
        gal_tag: "📸 GALERIA",
        gal_title: "Momentos que ",
        gal_desc: "Imagens capturadas por nossos viajantes que mostram a beleza de cada canto.",
        test_tag: "💬 DEPOIMENTOS",
        test_title: "O que Dizem Nossos ",
        test1_text: '"A excursão à Ilha Saona foi absolutamente m��gica. O catamarã, as estrelas do mar... 100% recomendado!"',
        test2_text: '"Ver as baleias jubarte em Samaná foi uma experiência que mudou minha vida. Choramos de emoção."',
        test3_text: '"O rafting em Jarabacoa foi incrível! Adrenalina pura com paisagens de tirar o fôlego. Voltaremos!"',
        test4_text: '"A visita à Cidade Colonial foi fascinante! Nosso guia conhecia cada canto. Um dia perfeito!"',
        map_tag: "🗺️ EXPLORE O MAPA",
        map_title: "Descubra Cada ",
        map_desc: "Clique em cada ponto para descobrir as excursões dispon��veis em cada destino.",
        pin_pp: "27 Cachoeiras, Teleférico, Praias douradas",
        pin_sam: "Baleias, El Limón, Las Terrenas",
        pin_jar: "Rafting, Pico Duarte, Cachoeiras",
        pin_sd: "Cidade Colonial, Museus, Gastronomia",
        pin_pc: "Praias, Catamarã, Ilha Saona",
        pin_bay: "Mergulho, Ilha Saona, Parque Nacional",
        pin_exc: "excursões",
        cta_title: "Pronto para a Aventura da Sua Vida?",
        cta_desc: "Reserve hoje e ganhe 15% de desconto na sua primeira excursão.",
        cta_btn1: "Reservar com Desconto",
        cta_btn2: "WhatsApp Direto",
        trust1: "Pagamento Seguro",
        trust2: "Cancelamento Grátis",
        trust3: "Suporte 24/7",
        contact_tag: "📩 FALE CONOSCO",
        contact_title: "Planeje Sua ",
        contact_loc: "Localização",
        contact_phone: "Telefone",
        contact_hours: "Horário",
        contact_schedule: "Seg - Dom: 7:00 AM - 10:00 PM",
        form_name: "Nome Completo",
        form_phone: "Telefone",
        form_date: "Data da Viagem",
        form_excursion: "Excursão de Interesse",
        form_select: "Selecione uma excursão",
        form_other: "Outra",
        form_message: "Mensagem",
        form_msg_placeholder: "Conte-nos sobre sua viagem ideal...",
        form_submit: "Enviar Solicitação",
        footer_desc: "Sua porta para o paraíso caribenho. Criamos experiências únicas e inesquecíveis desde 2010.",
        footer_exc: "Excursões",
        footer_dest: "Destinos",
        footer_info: "Informação",
        footer_about: "Sobre Nós",
        footer_faq: "Perguntas Frequentes",
        footer_terms: "Termos e Condições",
        footer_privacy: "Política de Privacidade",
        footer_cancel: "Política de Cancelamento",
        footer_blog: "Blog de Viagens",
        footer_rights: "Todos os direitos reservados.",
        wa_text: "Precisa de ajuda?"
    },
    de: {
        loader: "Paradies entdecken...",
        nav_home: "Startseite",
        nav_experiences: "Erlebnisse",
        nav_excursions: "Ausflüge",
        nav_gallery: "Galerie",
        nav_testimonials: "Bewertungen",
        nav_map: "Karte",
        nav_contact: "Kontakt",
        nav_book: "Jetzt Buchen",
        hero_badge: "✨ #1 Karibik-Reiseziel",
        hero_title1: "Entdecke die Magie der",
        hero_subtitle: "Erlebe einzigartige Abenteuer im karibischen Paradies. Kristallklare Strände, majestätische Berge und unvergessliche Abenteuer.",
        hero_btn1: "Ausflüge Entdecken",
        hero_btn2: "Video Ansehen",
        stat1: "Ausflüge",
        stat2: "Glückliche Reisende",
        stat3: "Reiseziele",
        scroll: "Nach unten scrollen",
        exp_tag: "WARUM UNS WÄHLEN?",
        exp_title: "Lebensverändernde ",
        exp_desc: "Wir sind nicht nur eine weitere Agentur. Wir schaffen magische Momente.",
        exp1_title: "Wasserabenteuer",
        exp1_desc: "Schnorcheln an unberührten Riffen, Tauchen mit Mantarochen, Kajakfahren in biolumineszenten Mangroven und Surfen.",
        exp2_title: "Berge & Natur",
        exp2_desc: "Wandern am Pico Duarte, Rafting in Jarabacoa, Zipline über Wasserfälle und Camping unter den Sternen.",
        exp3_title: "Kultur & Geschichte",
        exp3_desc: "Erkunde die Kolonialstadt, entdecke Merengue, genieße lokale Küche und erlebe den dominikanischen Karneval.",
        exp4_title: "Entspannung & Wellness",
        exp4_desc: "Luxus-Resort-Spa, Yoga am Meer, Meditationsretreats und Therapien mit lokalen Naturprodukten.",
        exp5_title: "Gastronomie",
        exp5_desc: "Rum- und Kakao-Touren, Strandessen, kreolisches Kochen mit lokalen Köchen und tropische Verkostungen.",
        exp6_title: "VIP-Erlebnisse",
        exp6_desc: "Helikopter über die Küsten, private Yacht zu geheimen Inseln, exklusive Abendessen und Drohnen-Fototouren.",
        exp_activities: "Aktivitäten",
        video_tag: "🎬 IM VIDEO ENTDECKEN",
        video_title: "Spüre die Karibik in Jeder Sekunde",
        video_desc: "Ein Einblick in das, was dich in der Dominikanischen Republik erwartet",
        exc_tag: "🗺️ UNSERE AUSFLÜGE",
        exc_title: "Unvergessliche ",
        exc_desc: "Jeder Ausflug ist ein Abenteuer, das Erinnerungen für die Ewigkeit schafft.",
        filter_all: "Alle",
        filter_beach: "Strände",
        filter_adventure: "Abenteuer",
        filter_culture: "Kultur",
        filter_nature: "Natur",
        filter_luxury: "Luxus",
        badge_hot: "🔥 Beliebt",
        badge_new: "✨ Neu",
        badge_adv: "Abenteuer",
        badge_cult: "Kulturell",
        badge_lux: "Premium",
        price_from: "Ab",
        included: "Inklusive",
        premium_inc: "Premium",
        exc1_name: "Saona Insel Paradies",
        exc1_desc: "Segeln Sie mit dem Katamaran zur schönsten Insel der Karibik. Natürliche Pools, Seesterne und weiße Sandstrände.",
        exc2_name: "Samaná Buckelwale",
        exc2_desc: "Beobachten Sie die majestätischen Buckelwale auf ihrer jährlichen Migration. Januar bis März.",
        exc3_name: "Extremabenteuer in Jarabacoa",
        exc3_desc: "Rafting auf dem Yaque del Norte, Abseilen an Wasserfällen, Canyoning und Gleitschirmfliegen.",
        exc4_name: "Kolonialstadt: 500 Jahre Geschichte",
        exc4_desc: "Erkunden Sie die erste Stadt der Neuen Welt. Alcázar de Colón, die Kathedrale und Kopfsteinpflaster.",
        exc5_name: "VIP-Katamaran bei Sonnenuntergang",
        exc5_desc: "Private Luxus-Katamaran-Fahrt, Champagner, Riff-Schnorcheln und Gourmet-Dinner unter den Sternen.",
        exc6_name: "27 Wasserfälle von Damajagua",
        exc6_desc: "Klettern und springen Sie durch 27 natürliche Wasserfälle im Tropenwald. Atemberaubend!",
        book_now: "Jetzt Buchen",
        load_more: "Mehr Ausflüge Laden",
        gal_tag: "📸 GALERIE",
        gal_title: "Momente die ",
        gal_desc: "Von unseren Reisenden eingefangene Bilder, die die Schönheit jeder Ecke zeigen.",
        test_tag: "💬 BEWERTUNGEN",
        test_title: "Was Unsere ",
        test1_text: '"Der Ausflug zur Insel Saona war absolut magisch. Der Katamaran, die Seesterne... 100% empfehlenswert!"',
        test2_text: '"Die Buckelwale in Samaná zu sehen war eine lebensverändernde Erfahrung. Wir weinten vor Emotionen."',
        test3_text: '"Das Rafting in Jarabacoa war unglaublich! Pures Adrenalin mit atemberaubenden Landschaften. Wir kommen zurück!"',
        test4_text: '"Die Tour durch die Kolonialstadt war faszinierend! Unser Guide kannte jede Ecke. Ein perfekter Tag!"',
        map_tag: "🗺️ KARTE ERKUNDEN",
        map_title: "Entdecke Jede ",
        map_desc: "Klicken Sie auf jeden Punkt, um die verfügbaren Ausflüge zu entdecken.",
        pin_pp: "27 Wasserfälle, Seilbahn, Goldene Strände",
        pin_sam: "Wale, El Limón, Las Terrenas",
        pin_jar: "Rafting, Pico Duarte, Wasserfälle",
        pin_sd: "Kolonialstadt, Museen, Gastronomie",
        pin_pc: "Strände, Katamaran, Saona Insel",
        pin_bay: "Tauchen, Saona Insel, Nationalpark",
        pin_exc: "Ausflüge",
        cta_title: "Bereit für das Abenteuer deines Lebens?",
        cta_desc: "Buche heute und erhalte 15% Rabatt auf deinen ersten Ausflug.",
        cta_btn1: "Mit Rabatt Buchen",
        cta_btn2: "Direktes WhatsApp",
        trust1: "Sichere Zahlung",
        trust2: "Kostenlose Stornierung",
        trust3: "24/7 Support",
        contact_tag: "📩 KONTAKTIERE UNS",
        contact_title: "Plane Dein ",
        contact_loc: "Standort",
        contact_phone: "Telefon",
        contact_hours: "Öffnungszeiten",
        contact_schedule: "Mo - So: 7:00 - 22:00 Uhr",
        form_name: "Vollständiger Name",
        form_phone: "Telefon",
        form_date: "Reisedatum",
        form_excursion: "Gewünschter Ausflug",
        form_select: "Ausflug auswählen",
        form_other: "Andere",
        form_message: "Nachricht",
        form_msg_placeholder: "Erzähle uns von deiner idealen Reise...",
        form_submit: "Anfrage Senden",
        footer_desc: "Dein Tor zum karibischen Paradies. Einzigartige und unvergessliche Erlebnisse seit 2010.",
        footer_exc: "Ausflüge",
        footer_dest: "Reiseziele",
        footer_info: "Information",
        footer_about: "Über Uns",
        footer_faq: "Häufige Fragen",
        footer_terms: "AGB",
        footer_privacy: "Datenschutz",
        footer_cancel: "Stornierungsrichtlinie",
        footer_blog: "Reiseblog",
        footer_rights: "Alle Rechte vorbehalten.",
        wa_text: "Brauchen Sie Hilfe?"
    },
    fr: {
        loader: "À la découverte du Paradis...",
        nav_home: "Accueil",
        nav_experiences: "Expériences",
        nav_excursions: "Excursions",
        nav_gallery: "Galerie",
        nav_testimonials: "Témoignages",
        nav_map: "Carte",
        nav_contact: "Contact",
        nav_book: "Réserver",
        hero_badge: "✨ Destination #1 des Caraïbes",
        hero_title1: "Découvrez la Magie de la",
        hero_subtitle: "Vivez des expériences uniques au paradis des Caraïbes. Plages cristallines, montagnes majestueuses et aventures inoubliables.",
        hero_btn1: "Explorer les Excursions",
        hero_btn2: "Voir la Vidéo",
        stat1: "Excursions",
        stat2: "Voyageurs Heureux",
        stat3: "Destinations",
        scroll: "Défiler vers le bas",
        exp_tag: "POURQUOI NOUS CHOISIR ?",
        exp_title: "Expériences qui ",
        exp_desc: "Nous ne sommes pas une agence ordinaire. Nous créons des moments magiques.",
        exp1_title: "Aventures Aquatiques",
        exp1_desc: "Snorkeling dans des récifs vierges, plongée avec des raies manta, kayak dans des mangroves bioluminescentes et surf.",
        exp2_title: "Montagne & Nature",
        exp2_desc: "Randonnée au Pico Duarte, rafting à Jarabacoa, tyrolienne au-dessus des cascades et camping sous les étoiles.",
        exp3_title: "Culture & Histoire",
        exp3_desc: "Parcourez la Ville Coloniale, découvrez le merengue, dégustez la cuisine locale et vivez le carnaval dominicain.",
        exp4_title: "Détente & Bien-être",
        exp4_desc: "Spa de luxe en resort, yoga face à la mer, retraites de méditation et thérapies naturelles.",
        exp5_title: "Gastronomie",
        exp5_desc: "Tours de rhum et cacao, dîners sur la plage, cuisine créole avec des chefs locaux et accords tropicaux.",
        exp6_title: "Expériences VIP",
        exp6_desc: "Hélicoptère sur les côtes, yacht privé vers des îles secrètes, dîners exclusifs et tours photo par drone.",
        exp_activities: "activités",
        video_tag: "🎬 DÉCOUVREZ EN VIDÉO",
        video_title: "Ressentez les Caraïbes à Chaque Seconde",
        video_desc: "Un aperçu de ce qui vous attend en République Dominicaine",
        exc_tag: "🗺️ NOS EXCURSIONS",
        exc_title: "Excursions ",
        exc_desc: "Chaque excursion est une aventure conçue pour créer des souvenirs éternels.",
        filter_all: "Toutes",
        filter_beach: "Plages",
        filter_adventure: "Aventure",
        filter_culture: "Culture",
        filter_nature: "Nature",
        filter_luxury: "Luxe",
        badge_hot: "🔥 Populaire",
        badge_new: "✨ Nouveau",
        badge_adv: "Aventure",
        badge_cult: "Culturel",
        badge_lux: "Premium",
        price_from: "À partir de",
        included: "Inclus",
        premium_inc: "Premium",
        exc1_name: "Île Saona Paradis",
        exc1_desc: "Naviguez en catamaran vers la plus belle île des Caraïbes. Piscines naturelles, étoiles de mer et plages de sable blanc.",
        exc2_name: "Baleines à Bosse de Samaná",
        exc2_desc: "Observez les majestueuses baleines à bosse lors de leur migration annuelle. Janvier à mars.",
        exc3_name: "Aventure Extrême à Jarabacoa",
        exc3_desc: "Rafting sur le Río Yaque del Norte, rappel en cascade, canyoning et parapente spectaculaire.",
        exc4_name: "Ville Coloniale : 500 Ans d'Histoire",
        exc4_desc: "Parcourez la première ville du Nouveau Monde. Alcázar de Colón, la Cathédrale et rues pavées.",
        exc5_name: "Catamaran VIP au Coucher du Soleil",
        exc5_desc: "Navigation privée en catamaran de luxe, champagne, snorkeling et dîner gastronomique sous les étoiles.",
        exc6_name: "27 Cascades de Damajagua",
        exc6_desc: "Escaladez et sautez à travers 27 cascades naturelles dans la forêt tropicale. À couper le souffle!",
        book_now: "Réserver Maintenant",
        load_more: "Charger Plus d'Excursions",
        gal_tag: "📸 GALERIE",
        gal_title: "Des Moments qui ",
        gal_desc: "Images capturées par nos voyageurs montrant la beauté de chaque recoin.",
        test_tag: "💬 TÉMOIGNAGES",
        test_title: "Ce que Disent Nos ",
        test1_text: '"L\'excursion à l\'île Saona était absolument magique. Le catamaran, les étoiles de mer... 100% recommandé!"',
        test2_text: '"Voir les baleines à bosse à Samaná a été une expérience qui a changé ma vie."',
        test3_text: '"Le rafting à Jarabacoa était incroyable! Adrénaline pure avec des paysages à couper le souffle!"',
        test4_text: '"La visite de la Ville Coloniale était fascinante! Notre guide connaissait chaque recoin. Parfait!"',
        map_tag: "🗺️ EXPLOREZ LA CARTE",
        map_title: "Découvrez Chaque ",
        map_desc: "Cliquez sur chaque point pour découvrir les excursions disponibles.",
        pin_pp: "27 Cascades, Téléphérique, Plages dorées",
        pin_sam: "Baleines, El Limón, Las Terrenas",
        pin_jar: "Rafting, Pico Duarte, Cascades",
        pin_sd: "Ville Coloniale, Musées, Gastronomie",
        pin_pc: "Plages, Catamaran, Île Saona",
        pin_bay: "Plongée, Île Saona, Parc National",
        pin_exc: "excursions",
        cta_title: "Prêt pour l'Aventure de Votre Vie?",
        cta_desc: "Réservez aujourd'hui et obtenez 15% de réduction sur votre première excursion.",
        cta_btn1: "Réserver avec Réduction",
        cta_btn2: "WhatsApp Direct",
        trust1: "Paiement Sécurisé",
        trust2: "Annulation Gratuite",
        trust3: "Support 24/7",
        contact_tag: "📩 CONTACTEZ-NOUS",
        contact_title: "Planifiez Votre ",
        contact_loc: "Emplacement",
        contact_phone: "Téléphone",
        contact_hours: "Horaires",
        contact_schedule: "Lun - Dim: 7h00 - 22h00",
        form_name: "Nom Complet",
        form_phone: "Téléphone",
        form_date: "Date du Voyage",
        form_excursion: "Excursion Souhaitée",
        form_select: "Sélectionnez une excursion",
        form_other: "Autre",
        form_message: "Message",
        form_msg_placeholder: "Parlez-nous de votre voyage idéal...",
        form_submit: "Envoyer la Demande",
        footer_desc: "Votre porte vers le paradis des Caraïbes. Expériences uniques et inoubliables depuis 2010.",
        footer_exc: "Excursions",
        footer_dest: "Destinations",
        footer_info: "Information",
        footer_about: "À Propos",
        footer_faq: "FAQ",
        footer_terms: "Conditions Générales",
        footer_privacy: "Politique de Confidentialité",
        footer_cancel: "Politique d'Annulation",
        footer_blog: "Blog Voyage",
        footer_rights: "Tous droits réservés.",
        wa_text: "Besoin d'aide?"
    }
};

// ==============================
// LANGUAGE SYSTEM
// ==============================
let currentLang = 'es';

function changeLang(lang) {
    currentLang = lang;
    const t = translations[lang];
    if (!t) return;

    document.querySelectorAll('[data-translate]').forEach(el => {
        const key = el.getAttribute('data-translate');
        if (t[key]) {
            if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
                el.placeholder = t[key];
            } else {
                el.innerHTML = t[key];
            }
        }
    });

    document.querySelectorAll('[data-translate-placeholder]').forEach(el => {
        const key = el.getAttribute('data-translate-placeholder');
        if (t[key]) el.placeholder = t[key];
    });

    const labels = { es: 'ES', en: 'EN', pt: 'PT', de: 'DE', fr: 'FR' };
    document.getElementById('currentLangLabel').textContent = labels[lang];

    document.querySelectorAll('.lang-option').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.lang === lang);
    });

    document.documentElement.lang = lang;
    localStorage.setItem('dr_lang', lang);
}

// ==============================
// DOM READY
// ==============================
document.addEventListener('DOMContentLoaded', () => {

    // LOADER
    setTimeout(() => {
        document.getElementById('loader').classList.add('hidden');
    }, 2500);

    // SAVED LANGUAGE
    const savedLang = localStorage.getItem('dr_lang');
    if (savedLang && translations[savedLang]) {
        changeLang(savedLang);
    }

    // LANGUAGE SELECTOR
    const langToggle = document.getElementById('langToggle');
    const langDropdown = document.getElementById('langDropdown');

    langToggle.addEventListener('click', (e) => {
        e.stopPropagation();
        langDropdown.classList.toggle('show');
    });

    document.querySelectorAll('.lang-option').forEach(btn => {
        btn.addEventListener('click', () => {
            changeLang(btn.dataset.lang);
            langDropdown.classList.remove('show');
        });
    });

    document.addEventListener('click', () => {
        langDropdown.classList.remove('show');
    });

    // NAVBAR SCROLL
    const navbar = document.getElementById('navbar');
    const backToTop = document.getElementById('backToTop');

    window.addEventListener('scroll', () => {
        const scrollY = window.scrollY;
        navbar.classList.toggle('scrolled', scrollY > 80);
        backToTop.classList.toggle('show', scrollY > 500);

        const sections = document.querySelectorAll('section[id]');
        sections.forEach(sec => {
            const top = sec.offsetTop - 150;
            const height = sec.offsetHeight;
            const id = sec.getAttribute('id');
            const link = document.querySelector('.nav-link[href="#' + id + '"]');
            if (link) {
                link.classList.toggle('active', scrollY >= top && scrollY < top + height);
            }
        });
    });

    backToTop.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // HAMBURGER MENU
    const hamburger = document.getElementById('hamburger');
    const navLinks = document.getElementById('navLinks');

    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('open');
        navLinks.classList.toggle('open');
    });

    navLinks.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('open');
            navLinks.classList.remove('open');
        });
    });

    // HERO SLIDER
    const slides = document.querySelectorAll('.hero-slide');
    const dotsContainer = document.getElementById('heroDots');
    let currentSlide = 0;
    let slideInterval;

    slides.forEach((_, i) => {
        const dot = document.createElement('div');
        dot.className = 'slider-dot' + (i === 0 ? ' active' : '');
        dot.addEventListener('click', () => goToSlide(i));
        dotsContainer.appendChild(dot);
    });

    function goToSlide(n) {
        slides[currentSlide].classList.remove('active');
        dotsContainer.children[currentSlide].classList.remove('active');
        currentSlide = (n + slides.length) % slides.length;
        slides[currentSlide].classList.add('active');
        dotsContainer.children[currentSlide].classList.add('active');
    }

    function nextSlide() { goToSlide(currentSlide + 1); }
    function prevSlide() { goToSlide(currentSlide - 1); }

    document.getElementById('heroNext').addEventListener('click', () => {
        nextSlide();
        resetSlideInterval();
    });
    document.getElementById('heroPrev').addEventListener('click', () => {
        prevSlide();
        resetSlideInterval();
    });

    function resetSlideInterval() {
        clearInterval(slideInterval);
        slideInterval = setInterval(nextSlide, 6000);
    }

    slideInterval = setInterval(nextSlide, 6000);

    // PARTICLES
    const particlesContainer = document.getElementById('particles');
    for (let i = 0; i < 30; i++) {
        const p = document.createElement('div');
        p.className = 'particle';
        const size = Math.random() * 4 + 2;
        p.style.width = size + 'px';
        p.style.height = size + 'px';
        p.style.left = Math.random() * 100 + '%';
        p.style.animationDuration = (Math.random() * 10 + 10) + 's';
        p.style.animationDelay = (Math.random() * 10) + 's';
        particlesContainer.appendChild(p);
    }

    // COUNTER ANIMATION
    const counters = document.querySelectorAll('.stat-number');
    let counterStarted = false;

    function animateCounters() {
        counters.forEach(counter => {
            const target = parseInt(counter.getAttribute('data-count'));
            const duration = 2000;
            const start = performance.now();

            function update(now) {
                const elapsed = now - start;
                const progress = Math.min(elapsed / duration, 1);
                const eased = 1 - Math.pow(1 - progress, 3);
                counter.textContent = Math.floor(eased * target).toLocaleString();
                if (progress < 1) requestAnimationFrame(update);
            }

            requestAnimationFrame(update);
        });
    }

    // SCROLL ANIMATIONS
    const observerOptions = { threshold: 0.15, rootMargin: '0px 0px -50px 0px' };
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                if (entry.target.closest('.hero') && !counterStarted) {
                    counterStarted = true;
                    animateCounters();
                }
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    document.querySelectorAll('[data-aos]').forEach(el => observer.observe(el));

    setTimeout(() => {
        if (!counterStarted) {
            counterStarted = true;
            animateCounters();
        }
    }, 3000);

    // EXCURSION FILTERS
    const filterTabs = document.querySelectorAll('.filter-tab');
    const excCards = document.querySelectorAll('.exc-card');

    filterTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            filterTabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            const filter = tab.dataset.filter;

            excCards.forEach(card => {
                const categories = card.dataset.category;
                if (filter === 'all' || categories.includes(filter)) {
                    card.classList.remove('hidden');
                    card.style.position = 'relative';
                } else {
                    card.classList.add('hidden');
                }
            });
        });
    });

    // WISHLIST TOGGLE
    document.querySelectorAll('.exc-wishlist').forEach(btn => {
        btn.addEventListener('click', () => {
            btn.classList.toggle('active');
            const icon = btn.querySelector('i');
            icon.classList.toggle('far');
            icon.classList.toggle('fas');
        });
    });

    // VIDEO MODAL
    const playBtn = document.getElementById('playBtn');
    const videoModal = document.getElementById('videoModal');
    const videoClose = document.getElementById('videoClose');
    const videoFrame = document.getElementById('videoFrame');
    const videoUrl = 'https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1';

    playBtn.addEventListener('click', () => {
        videoFrame.src = videoUrl;
        videoModal.classList.add('show');
        document.body.style.overflow = 'hidden';
    });

    function closeVideo() {
        videoModal.classList.remove('show');
        videoFrame.src = '';
        document.body.style.overflow = '';
    }

    videoClose.addEventListener('click', closeVideo);
    videoModal.addEventListener('click', (e) => {
        if (e.target === videoModal) closeVideo();
    });

    // GALLERY LIGHTBOX
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightboxImg');
    const lightboxCaption = document.getElementById('lightboxCaption');
    const galleryItems = document.querySelectorAll('.gallery-item');
    let currentGallery = 0;

    const galleryImages = [];
    galleryItems.forEach((item, i) => {
        const img = item.querySelector('img');
        const loc = item.querySelector('.gallery-location');
        galleryImages.push({
            src: img.src,
            caption: loc ? loc.textContent : ''
        });

        item.addEventListener('click', () => {
            currentGallery = i;
            openLightbox(i);
        });
    });

    function openLightbox(index) {
        lightboxImg.src = galleryImages[index].src;
        lightboxCaption.textContent = galleryImages[index].caption;
        lightbox.classList.add('show');
        document.body.style.overflow = 'hidden';
    }

    function closeLightbox() {
        lightbox.classList.remove('show');
        document.body.style.overflow = '';
    }

    document.getElementById('lightboxClose').addEventListener('click', closeLightbox);
    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) closeLightbox();
    });

    document.getElementById('lightboxNext').addEventListener('click', () => {
        currentGallery = (currentGallery + 1) % galleryImages.length;
        openLightbox(currentGallery);
    });

    document.getElementById('lightboxPrev').addEventListener('click', () => {
        currentGallery = (currentGallery - 1 + galleryImages.length) % galleryImages.length;
        openLightbox(currentGallery);
    });

    document.addEventListener('keydown', (e) => {
        if (lightbox.classList.contains('show')) {
            if (e.key === 'Escape') closeLightbox();
            if (e.key === 'ArrowRight') {
                currentGallery = (currentGallery + 1) % galleryImages.length;
                openLightbox(currentGallery);
            }
            if (e.key === 'ArrowLeft') {
                currentGallery = (currentGallery - 1 + galleryImages.length) % galleryImages.length;
                openLightbox(currentGallery);
            }
        }
        if (videoModal.classList.contains('show') && e.key === 'Escape') {
            closeVideo();
        }
    });

    // TESTIMONIALS SLIDER
    const testCards = document.querySelectorAll('.testimonial-card');
    const testDotsContainer = document.getElementById('testDots');
    let currentTest = 0;

    testCards.forEach((_, i) => {
        const dot = document.createElement('div');
        dot.className = 'test-dot' + (i === 0 ? ' active' : '');
        dot.addEventListener('click', () => goToTest(i));
        testDotsContainer.appendChild(dot);
    });

    function goToTest(n) {
        testCards[currentTest].classList.remove('active');
        testDotsContainer.children[currentTest].classList.remove('active');
        currentTest = (n + testCards.length) % testCards.length;
        testCards[currentTest].classList.add('active');
        testDotsContainer.children[currentTest].classList.add('active');
    }

    document.getElementById('testNext').addEventListener('click', () => goToTest(currentTest + 1));
    document.getElementById('testPrev').addEventListener('click', () => goToTest(currentTest - 1));

    setInterval(() => goToTest(currentTest + 1), 7000);

    // CONTACT FORM
    document.getElementById('contactForm').addEventListener('submit', (e) => {
        e.preventDefault();
        const btn = e.target.querySelector('button[type="submit"]');
        const originalText = btn.innerHTML;
        btn.innerHTML = '<i class="fas fa-check"></i> ¡Enviado!';
        btn.style.background = 'linear-gradient(135deg, #06d6a0, #118ab2)';

        setTimeout(() => {
            btn.innerHTML = originalText;
            btn.style.background = '';
            e.target.reset();
        }, 3000);
    });

    // SMOOTH SCROLL
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                e.preventDefault();
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });

    // TILT EFFECT
    document.querySelectorAll('[data-tilt]').forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            const rotateX = (y - centerY) / 20;
            const rotateY = (centerX - x) / 20;
            card.style.transform = 'perspective(1000px) rotateX(' + rotateX + 'deg) rotateY(' + rotateY + 'deg) translateY(-8px)';
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = '';
        });
    });

    // MAP PINS
    document.querySelectorAll('.map-pin').forEach(pin => {
        pin.addEventListener('click', () => {
            document.querySelectorAll('.map-pin').forEach(p => p.classList.remove('active'));
            pin.classList.add('active');
        });
    });

    // BOOKING BUTTONS
    document.querySelectorAll('.exc-book-btn, .cta-nav').forEach(btn => {
        btn.addEventListener('click', () => {
            document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
        });
    });

    // LOAD MORE
    const loadMoreBtn = document.querySelector('.load-more');
    if (loadMoreBtn) {
        loadMoreBtn.addEventListener('click', function() {
            this.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Cargando...';
            setTimeout(() => {
                this.innerHTML = '<i class="fas fa-check-circle"></i> Todas cargadas!';
                this.disabled = true;
                this.style.opacity = '0.6';
            }, 2000);
        });
    }

});