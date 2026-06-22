import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

const resources = {
    en: {
        translation: {
            nav: {
                home: 'Home',
                solutions: 'Our Solutions',
                approach: 'Our Approach',
                contact: 'Contact',
                about: 'About Us',
            },
            hero: {
                kicker: 'Premium Tourism & Event Management',
                title: 'Excellence in Every Journey',
                desc: "Formice Turizm offers bespoke travel experiences and professional event organization tailored to your highest expectations.",
                cta: 'Discover More',
                scroll: 'Scroll',
            },
            common: {
                next: 'Next',
                getStarted: 'Get Started',
                learnMore: 'Learn More',
                learnMoreLower: 'Learn more',
            },
            about: {
                hero: {
                    titleLeft: 'ABOUT',
                    titleRight: 'US',
                    words: {
                        first: 'TRUSTED',
                        second: 'CLEAR',
                        third: 'HUMAN',
                    },
                },
                storyTitle: 'About Formice | Our Story',
                storyP1:
                    'Founded with a commitment to precision, trust, and long-term partnerships, Formice is a MICE-focused travel and event management company delivering tailored experiences at international standards.',
                storyP2:
                    'We believe that exceptional journeys are not created by chance they are the result of thoughtful planning, disciplined execution, and attention to every detail.',
                badgeTitle: 'Built on Trust',
                badgeSubtitle: 'Precision. Partnership. Delivery.',
                bullets: {
                    b1Title: 'Reliable & Disciplined Approach',
                    b1Desc:
                        'We operate with clarity, structure, and accountability, ensuring every project is managed with consistency and care.',
                    b2Title: 'International Standards',
                    b2Desc:
                        'From meetings to large-scale conferences, we deliver solutions aligned with global MICE practices and expectations.',
                    b3Title: 'Personal & Accessible',
                    b3Desc:
                        'While working at an international level, we remain approachable, transparent, and closely involved at every stage.',
                },
            },
            features: {
                title: 'What is MICE?',
                subtitle: 'The approach at the heart of Formice',
                desc:
                    "At Formice, MICE sits at the core of everything we do. It represents the four essential pillars of the global meetings and events landscape. For us, though, it’s not just a definition it’s a disciplined, strategic journey shaped by precision, trust, and thoughtful execution.",
                cards: {
                    mTitle: 'Meetings',
                    mDesc:
                        'From executive gatherings to high-level corporate meetings, we design goal-driven, precisely planned, and highly efficient events.',
                    iTitle: 'Incentives',
                    iDesc:
                        'We curate memorable incentive experiences that inspire teams, strengthen engagement, and build long-term brand loyalty.',
                    cTitle: 'Conferences',
                    cDesc:
                        'At both national and international scale, we deliver conferences with seamless flow, strong discipline, and international standards.',
                    eTitle: 'Exhibitions',
                    eDesc:
                        'We create well-structured exhibition experiences that connect brands with the right audience, on the right stage.',
                },
            },
            home: {
                title: 'A Journey,',
                titleAccent: 'Thoughtfully Built',
                body:
                    'Every enduring structure begins with a small but deliberate step.\nFormice Turizm was founded on the belief that lasting success comes from patience, collaboration, and a long-term vision.\n\nInspired by the ant a symbol of discipline, unity, and resilience we design journeys that are built to endure, not to rush.',
                banner: {
                    titleLine1: 'WE',
                    titleLine2: 'PLAN',
                    w1: 'PREMIUM',
                    w2: 'RELIABLE',
                    w3: 'SMOOTH',
                },
            },
            approach: {
                hero: {
                    titleLeft: 'OUR',
                    titleRight: 'WAY',
                    words: {
                        first: 'FOCUSED',
                        second: 'CLEAR',
                        third: 'DELIVERED',
                    },
                },
                introTitle: 'A methodology refined',
                introAccent: 'for meaningful journeys.',
                introBody:
                    "We don’t chase trends or temporary hype. We design travel and event experiences built on precision, trust, and long-term partnerships.\n\nOur approach combines international standards with a hands-on mindset ensuring every journey is thoughtfully planned and flawlessly delivered.",
                steps: {
                    s1Title: 'Strategic Planning',
                    s1Desc:
                        'We take the time to understand your objectives, expectations, and operational needs to create clear, reliable, and scalable travel and event strategies.',
                    s2Title: 'Tailored MICE Solutions',
                    s2Desc:
                        'Every organization, every journey, every detail is different. We develop customized MICE solutions aligned with your purpose, culture, and priorities without unnecessary complexity.',
                    s3Title: 'Seamless Execution',
                    s3Desc:
                        'From first planning to final delivery, we manage every detail with discipline and care. Our focus is simple: consistency, precision, and a smooth experience at every stage.',
                    s4Title: 'Continuous Improvement',
                    s4Desc:
                        'The world of travel evolves and so do we. We continuously review, refine, and enhance our processes to maintain quality, adaptability, and long-term value.',
                },
            },
            customers: {
                kicker: '2,157 people have said how good Rareblocks',
                title: 'Our happy clients say about us',
                cta: 'Check all 2,157 reviews',
            },
            contact: {
                heroTitle: 'Contact Us',
                heroDesc: "Have questions? We'd love to hear from you. Send us a message and we'll respond as soon as possible.",
                formTitle: 'Send us a message',
                firstName: 'First Name',
                lastName: 'Last Name',
                email: 'Email Address',
                subject: 'Subject',
                message: 'Message',
                placeholders: {
                    firstName: 'John',
                    lastName: 'Doe',
                    email: 'john@example.com',
                    subject: 'How can we help?',
                    message: 'Your message here...',
                },
                send: 'Send Message',
                locationTitle: 'Our Location',
                locationDesc:
                    "Visit us at our office in the heart of Fenerbahçe. We're always happy to welcome visitors and discuss new opportunities.",
                addressLabel: 'Address',
                address: 'Fenerbahce Mahallesi Ahmet Mithat Efendi Caddesi No:18 Daire:13 Kadikoy/Istanbul',
                phoneLabel: 'Phone',
            },
            solutions: {
                pageTitleLeft: 'OUR',
                pageTitleAccent: 'SOLUTIONS',
                pageIntro: 'Innovative approaches to gathering, learning, and celebrating in a changing world.',
                inPerson: {
                    title: 'In-Person Events',
                    subtitle: 'The Power of Human Connection',
                    desc:
                        'Physical events remain the most impactful way to build trust and lasting relationships. We manage everything from venue selection to onsite coordination.',
                },
                virtual: {
                    title: 'Virtual Events',
                    subtitle: 'Global Reach, Digital Excellence',
                    desc:
                        'Break geographical barriers. Our state-of-the-art virtual platforms ensure high engagement and seamless streaming for your global audience.',
                },
                hybrid: {
                    title: 'Hybrid Events',
                    subtitle: 'The Best of Both Worlds',
                    desc:
                        'Combine the energy of physical attendance with the accessibility of virtual participation. We create synchronized experiences for everyone.',
                },
                sectionTitleLeft: 'OUR',
                sectionTitleAccent: 'SOLUTIONS',
                section: {
                    inPersonTitle1: 'IN-PERSON',
                    inPersonTitle2: 'EVENTS',
                    inPersonDesc: 'The Power of In-Person Connections',
                    virtualTitle1: 'VIRTUAL',
                    virtualTitle2: 'EVENTS',
                    virtualDesc: 'Available Anytime Anywhere',
                    hybridTitle1: 'HYBRID',
                    hybridTitle2: 'EVENTS',
                    hybridDesc: 'When In-Person meets the Virtual World',
                },
            },
            management: {
                leftTop:
                    'For almost 20 years, Formice Turizm has been creating a bridge between luxury and accessibility, connecting global travelers to the heart of Turkey through bespoke experiences.',
                leftBottom1: 'PROFESSIONAL',
                leftBottom2: 'LUXURY TOURISM',
                leftBottom3: 'SERVICE PROVIDERS',
                rightTop1: 'PREMIUM',
                rightTop2: 'EXPERIENCE',
                rightTop3: 'ORGANIZERS',
                rightBottom:
                    'Formice Turizm brings excellence to every journey, delivering dynamic learning and cultural immersion by producing inclusive travel plans.',
                rightBottomStrong:
                    "Because a well-traveled life is a richer life, that's what we believe in!",
            },
            banners: {
                features: {
                    titleLine1: 'WE',
                    titleLine2: 'DELIVER',
                    w1: 'FAST',
                    w2: 'CLEAN',
                    w3: 'FLAWLESS',
                },
                management: {
                    titleLine1: 'WE',
                    titleLine2: 'MANAGE',
                    w1: 'FOCUS',
                    w2: 'CONTROL',
                    w3: 'SUCCESS',
                },
            },
            footer: {
                contactTitle: 'Contact',
                companyTitle: 'Company',
                legal: {
                    terms: 'Terms',
                    privacy: 'Privacy',
                    cookies: 'Cookies',
                    accessibility: 'Accessibility',
                },
            },
            services: {
                title: 'Our Services',
                cards: {
                    c1Title: 'Exclusive Transport',
                    c1Desc: 'Private jets and luxury chauffeured vehicles.',
                    c2Title: 'Premium Accommodation',
                    c2Desc: "Access to the world's finest 7-star hotels.",
                    c3Title: 'Tailored Experiences',
                    c3Desc: 'Custom itineraries designed for the elite.',
                },
            },
        },
    },
    tr: {
        translation: {
            nav: {
                home: 'Ana Sayfa',
                solutions: 'Çözümlerimiz',
                approach: 'Yaklaşımımız',
                contact: 'İletişim',
                about: 'Hakkımızda',
            },
            hero: {
                kicker: 'Premium Turizm & Etkinlik Yönetimi',
                title: 'Her Yolculukta Mükemmellik',
                desc: 'Formice Turizm, yüksek beklentilerinize özel butik seyahat deneyimleri ve profesyonel etkinlik organizasyonu sunar.',
                cta: 'Keşfet',
                scroll: 'Kaydır',
            },
            common: {
                next: 'Sonraki',
                getStarted: 'Başlayalım',
                learnMore: 'Daha Fazla Bilgi',
                learnMoreLower: 'Daha fazla bilgi',
            },
            about: {
                hero: {
                    titleLeft: 'HAKKINDA',
                    titleRight: 'BİZ',
                    words: {
                        first: 'GÜVENİLİR',
                        second: 'NET',
                        third: 'İNSAN ODAKLI',
                    },
                },
                storyTitle: 'Formice Hakkında | Hikâyemiz',
                storyP1:
                    'Hassasiyet, güven ve uzun vadeli iş ortaklıkları odağıyla kurulan Formice; MICE odaklı, uluslararası standartlarda özel çözümler sunan bir seyahat ve etkinlik yönetimi markasıdır.',
                storyP2:
                    'Bizce iyi yolculuklar tesadüfen oluşmaz; özenli planlama, disiplinli uygulama ve her detayda titizlikle şekillenir.',
                badgeTitle: 'Güven Üzerine Kurulu',
                badgeSubtitle: 'Hassasiyet. İş Ortaklığı. Kusursuz Teslim.',
                bullets: {
                    b1Title: 'Güvenilir ve Disiplinli Yaklaşım',
                    b1Desc:
                        'Her işi netlik, yapı ve sorumlulukla yönetir; projeleri tutarlılık ve özenle yürütürüz.',
                    b2Title: 'Uluslararası Standartlar',
                    b2Desc:
                        'Toplantılardan büyük ölçekli konferanslara kadar, global MICE uygulamalarıyla uyumlu çözümler sunarız.',
                    b3Title: 'Kişisel ve Ulaşılabilir',
                    b3Desc:
                        'Uluslararası ölçekte çalışırken bile şeffaf, erişilebilir ve sürecin her anında yakın iletişimdeyiz.',
                },
            },
            features: {
                title: 'MICE Nedir?',
                subtitle: 'Formice’nin merkezindeki yaklaşım',
                desc:
                    'Formice’de MICE, yaptığımız her şeyin merkezindedir. Global toplantı ve etkinlik dünyasının dört temel ayağını temsil eder. Ancak bizim için bu sadece bir tanım değil; hassasiyet, güven ve özenli uygulamayla şekillenen disiplinli ve stratejik bir yolculuktur.',
                cards: {
                    mTitle: 'Toplantılar',
                    mDesc:
                        'Üst düzey buluşmalardan kurumsal toplantılara kadar, hedef odaklı, titizlikle planlanan ve verimliliği yüksek etkinlikler tasarlarız.',
                    iTitle: 'Teşvik Seyahatleri',
                    iDesc:
                        'Ekipleri motive eden, bağlılığı güçlendiren ve marka sadakatini artıran unutulmaz teşvik deneyimleri kurgularız.',
                    cTitle: 'Konferanslar',
                    cDesc:
                        'Ulusal ve uluslararası ölçekte, akıcı bir akış, güçlü disiplin ve global standartlarla konferanslar hayata geçiririz.',
                    eTitle: 'Fuarlar',
                    eDesc:
                        'Markaları doğru sahnede doğru kitleyle buluşturan, iyi kurgulanmış fuar deneyimleri tasarlarız.',
                },
            },
            home: {
                title: 'Bir Yolculuk,',
                titleAccent: 'Özenle İnşa Edilir',
                body:
                    'Kalıcı her yapı, küçük ama bilinçli bir adımla başlar.\nFormice Turizm; kalıcı başarının sabır, iş birliği ve uzun vadeli bir vizyondan doğduğuna inanır.\n\nDisiplin, birlik ve dayanıklılığın simgesi karıncadan ilham alarak; aceleye değil, sürdürülebilirliğe dayanan yolculuklar tasarlarız.',
                banner: {
                    titleLine1: 'BİZ',
                    titleLine2: 'PLANLARIZ',
                    w1: 'PREMİUM',
                    w2: 'GÜVENİLİR',
                    w3: 'AKICI',
                },
            },
            approach: {
                hero: {
                    titleLeft: 'BİZİM',
                    titleRight: 'YOLUMUZ',
                    words: {
                        first: 'ODAKLI',
                        second: 'NET',
                        third: 'KUSURSUZ',
                    },
                },
                introTitle: 'Anlamlı yolculuklar için',
                introAccent: 'rafine edilmiş bir metodoloji.',
                introBody:
                    'Trendlerin peşinden koşmayız. Seyahat ve etkinlik deneyimlerini; hassasiyet, güven ve uzun vadeli iş ortaklıkları üzerine inşa ederiz.\n\nYaklaşımımız, uluslararası standartları “sahada” bir bakış açısıyla birleştirir; her yolculuğu özenle planlar ve kusursuzca teslim eder.',
                steps: {
                    s1Title: 'Stratejik Planlama',
                    s1Desc:
                        'Hedeflerinizi, beklentilerinizi ve operasyonel ihtiyaçlarınızı anlamak için zaman ayırır; net, güvenilir ve ölçeklenebilir seyahat/etkinlik stratejileri oluştururuz.',
                    s2Title: 'Size Özel MICE Çözümleri',
                    s2Desc:
                        'Her kurumun kültürü, her yolculuğun amacı, her detayın önceliği farklıdır. Gereksiz karmaşa olmadan; hedeflerinize uygun, özelleştirilmiş MICE çözümleri geliştiririz.',
                    s3Title: 'Kesintisiz Uygulama',
                    s3Desc:
                        'İlk planlamadan son teslimata kadar her detayı disiplin ve özenle yönetiriz. Odağımız net: tutarlılık, hassasiyet ve her aşamada akıcı bir deneyim.',
                    s4Title: 'Sürekli Gelişim',
                    s4Desc:
                        'Seyahat dünyası değişir; biz de onunla birlikte gelişiriz. Kaliteyi, uyum kabiliyetini ve uzun vadeli değeri korumak için süreçlerimizi sürekli gözden geçirir ve iyileştiririz.',
                },
            },
            customers: {
                kicker: '2.157 kişi Rareblocks’un ne kadar iyi olduğunu söyledi',
                title: 'Mutlu müşterilerimiz bizim hakkımızda neler diyor?',
                cta: 'Tüm 2.157 yorumu görüntüle',
            },
            contact: {
                heroTitle: 'İletişim',
                heroDesc: 'Sorularınız mı var? Sizden haber almak isteriz. Bize mesaj gönderin; en kısa sürede dönüş yapalım.',
                formTitle: 'Bize mesaj gönderin',
                firstName: 'Ad',
                lastName: 'Soyad',
                email: 'E-posta',
                subject: 'Konu',
                message: 'Mesaj',
                placeholders: {
                    firstName: 'Adınız',
                    lastName: 'Soyadınız',
                    email: 'ornek@eposta.com',
                    subject: 'Nasıl yardımcı olabiliriz?',
                    message: 'Mesajınızı buraya yazın...',
                },
                send: 'Mesajı Gönder',
                locationTitle: 'Konumumuz',
                locationDesc:
                    'Fenerbahçe’nin kalbinde yer alan ofisimizi ziyaret edebilirsiniz. Ziyaretçileri memnuniyetle karşılar, yeni fırsatları konuşmaktan mutluluk duyarız.',
                addressLabel: 'Adres',
                address: 'Fenerbahce Mahallesi Ahmet Mithat Efendi Caddesi No:18 Daire:13 Kadikoy/Istanbul',
                phoneLabel: 'Telefon',
            },
            solutions: {
                pageTitleLeft: 'BİZİM',
                pageTitleAccent: 'ÇÖZÜMLERİMİZ',
                pageIntro: 'Değişen dünyada buluşma, öğrenme ve kutlama için yenilikçi yaklaşımlar.',
                inPerson: {
                    title: 'Yüz Yüze Etkinlikler',
                    subtitle: 'İnsan Bağının Gücü',
                    desc:
                        'Yüz yüze etkinlikler, güven ve kalıcı ilişkiler kurmanın en etkili yoludur. Mekân seçiminden sahadaki koordinasyona kadar tüm süreci yönetiriz.',
                },
                virtual: {
                    title: 'Sanal Etkinlikler',
                    subtitle: 'Global Erişim, Dijital Mükemmellik',
                    desc:
                        'Coğrafi engelleri ortadan kaldırın. İleri seviye sanal platformlarımız; yüksek etkileşim ve kusursuz yayın deneyimi sağlar.',
                },
                hybrid: {
                    title: 'Hibrit Etkinlikler',
                    subtitle: 'İki Dünyanın En İyisi',
                    desc:
                        'Fiziksel katılımın enerjisini, sanal katılımın erişilebilirliğiyle birleştirin. Herkes için senkronize deneyimler tasarlarız.',
                },
                sectionTitleLeft: 'ÇÖZÜM',
                sectionTitleAccent: 'ALANLARI',
                section: {
                    inPersonTitle1: 'YÜZ YÜZE',
                    inPersonTitle2: 'ETKİNLİKLER',
                    inPersonDesc: 'Yüz yüze bağlantıların gücü',
                    virtualTitle1: 'SANAL',
                    virtualTitle2: 'ETKİNLİKLER',
                    virtualDesc: 'Her zaman, her yerde erişilebilir',
                    hybridTitle1: 'HİBRİT',
                    hybridTitle2: 'ETKİNLİKLER',
                    hybridDesc: 'Yüz yüze ile sanalın buluştuğu yer',
                },
            },
            management: {
                leftTop:
                    'Yaklaşık 20 yıldır Formice Turizm; lüks ile erişilebilirlik arasında bir köprü kurarak, dünya çapındaki gezginleri özel deneyimlerle Türkiye’nin kalbine bağlıyor.',
                leftBottom1: 'PROFESYONEL',
                leftBottom2: 'LÜKS TURİZM',
                leftBottom3: 'HİZMET SAĞLAYICILARI',
                rightTop1: 'PREMİUM',
                rightTop2: 'DENEYİM',
                rightTop3: 'ORGANİZATÖRLERİ',
                rightBottom:
                    'Formice Turizm; kapsayıcı seyahat planları üreterek her yolculuğa mükemmellik katar, dinamik öğrenme ve kültürel deneyimleri mümkün kılar.',
                rightBottomStrong:
                    'Çünkü iyi gezilmiş bir hayat daha zengindir; buna inanıyoruz!',
            },
            banners: {
                features: {
                    titleLine1: 'BİZ',
                    titleLine2: 'TESLİM EDERİZ',
                    w1: 'HIZLI',
                    w2: 'TEMİZ',
                    w3: 'KUSURSUZ',
                },
                management: {
                    titleLine1: 'BİZ',
                    titleLine2: 'YÖNETİRİZ',
                    w1: 'ODAK',
                    w2: 'KONTROL',
                    w3: 'BAŞARI',
                },
            },
            footer: {
                contactTitle: 'İletişim',
                companyTitle: 'Kurumsal',
                legal: {
                    terms: 'Kullanım Şartları',
                    privacy: 'Gizlilik',
                    cookies: 'Çerezler',
                    accessibility: 'Erişilebilirlik',
                },
            },
            services: {
                title: 'Hizmetlerimiz',
                cards: {
                    c1Title: 'Özel Ulaşım',
                    c1Desc: 'Özel jetler ve lüks şoförlü araçlar.',
                    c2Title: 'Premium Konaklama',
                    c2Desc: 'Dünyanın en seçkin 7 yıldızlı otellerine erişim.',
                    c3Title: 'Size Özel Deneyimler',
                    c3Desc: 'Seçkin misafirler için tasarlanmış özel rotalar.',
                },
            },
        },
    },
};

i18n
    .use(initReactI18next)
    .init({
        resources,
        lng: 'tr',
        fallbackLng: 'en',
        interpolation: {
            escapeValue: false,
        },
    });

export default i18n;
