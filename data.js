/**
 * Archival Data for Dr. Sunita Dube — Medical & Humanitarian Archive
 * Grounded in primary records: Master Record of Achievements (2003–2026),
 * National Healthcare Leadership Profile, Work Profile Deck, Prevention of
 * Assault National Charter (July 2026), and verified press archives.
 */

/**
 * Live Social Feed Configuration
 * - Free Curator.io Plan: Paste your Feed ID (e.g. '12345678-abcd-...') or full
 *   'https://cdn.curator.io/published/<FEED_ID>.js' script URL into `curatorFeedId`.
 * - JSON Feed (Behold.so / RSS.app): Paste the JSON URL into `jsonFeedUrl`.
 */
window.SOCIAL_FEED_CONFIG = {
  jsonFeedUrl: '',
  curatorFeedId: '',
  maxPosts: 16,
  profiles: {
    instagram: 'https://www.instagram.com/drsunitadube_official/',
    linkedin: 'https://www.linkedin.com/in/drsunitadube/',
    facebook: 'https://www.facebook.com/Dr.sunita.dube.31'
  }
};

window.ARCHIVE_DATA = {
  hero: {
    statement:
      'Helping people live the healthiest lives—building a healthy nation physically, intellectually, and mentally through responsible community awareness and affirming the intrinsic value of every individual.',
    signatureName: 'Dr. Sunita Dube',
    attribution:
      'Dr. Sunita Dube — MD Radiologist · Founder & Chairperson, MedscapeIndia–AMET · Managing Director, Aryan Hospital · President, World Medical Commission (UK)',
    image: 'assets/images/hero-portrait.jpg',
    placeholderTitle: 'Hero Portrait — Right-Weighted Editorial Frame',
    placeholderHint: 'Studio Portrait · Subject right, deep emerald backdrop left'
  },

  eras: [
    {
      id: 'clinical',
      label: 'Clinical Foundations (2003–2007)',
      color: '#164E46',
      startYear: 2002.2,
      endYear: 2007.8
    },
    {
      id: 'movements',
      label: 'Social Movements & MedscapeIndia (2008–2015)',
      color: '#9A5413',
      startYear: 2007.8,
      endYear: 2015.6
    },
    {
      id: 'leadership',
      label: 'National Health Leadership (2016–2026)',
      color: '#4B3F72',
      startYear: 2015.6,
      endYear: 2027.4
    }
  ],

  timeline: [
    {
      id: 'aryan-hospital-2003',
      year: '2003',
      startYear: 2003.2,
      dateLabel: '2003–2005',
      era: 'clinical',
      shortTitle: 'Aryan Medical & Hospital',
      title: 'Founding & Expansion of Aryan Hospital & Medical Centre',
      subtitle: 'Kurla East, Mumbai · Accessible Diagnostics & Community Care',
      body:
        'An alumna of KLE – J. N. Medical College and K. J. Somaiya Medical College with clinical training across Bombay Hospital, Nair Hospital, and Sion Medical College (Women’s Imaging, Breast Imaging, Infertility, X-Ray, and CT), Dr. Sunita Dube established Aryan Medical Centre in Kurla East in 2003 while pursuing postgraduate Radiology studies, expanding it in 2005 into an integrated hospital delivering affordable care to underserved neighborhoods.',
      image: 'assets/images/timeline-2003-aryan-hospital.jpg',
      placeholderLabel: 'Aryan Hospital & Medical Centre (Kurla East, 2003)',
      caption: 'Clinical and diagnostic care delivered through Aryan Hospital & Medical Centre in Kurla East, Mumbai.',
      credit: 'Aryan Hospital Archive',
      tags: ['Aryan Hospital', 'Kurla East', 'MD Radiology']
    },
    {
      id: 'amet-trust-2007',
      year: '2007',
      startYear: 2007.0,
      dateLabel: '2006–2007',
      era: 'clinical',
      shortTitle: 'AMET & MedscapeIndia Born',
      title: 'Aryan Medical & Educational Trust (AMET) & MedscapeIndia Genesis',
      subtitle: 'Institutional Philanthropy · Unite For Care',
      body:
        'Establishing the Aryan Medical & Educational Trust (2006–2007) as an institutional vehicle for medical education, free diagnostics, and social outreach, Dr. Dube initiated MedscapeIndia in 2007—a national platform connecting physicians, medical specialties, institutions, and citizens around preventive healthcare and shared civic responsibility.',
      image: 'assets/images/timeline-2007-amet-trust.jpg',
      placeholderLabel: 'Early AMET Community Medical Camp',
      caption: 'AMET volunteer physicians conducting preventive health and diabetes screening camps.',
      credit: 'AMET Collection',
      tags: ['AMET', 'MedscapeIndia', 'Community Camps']
    },
    {
      id: 'save-girl-child-2008',
      year: '2008',
      startYear: 2008.3,
      dateLabel: '2008–2012',
      era: 'movements',
      shortTitle: 'Save the Girl Child',
      title: '“Save the Girl Child: From Womb to Tomb” & Mass Fraternity Pledge',
      subtitle: '17 Districts of Maharashtra · Betiyon Ka Jaikara Anthem',
      body:
        'Pioneered in 2008 against female foeticide across 17 districts of Maharashtra, the movement expanded from ethical radiology practice into lifelong education and dignity. In 2012, Dr. Dube mobilised radiologists, cardiologists, dentists, and homeopathic doctors into a National Medical Fraternity Mass Pledge alongside the Girl Child Anthem (“Betiyon Ka Jaikara” with Sahil Sultanpuri and Shaan), winning appreciation from Former President Pranab Mukherjee and Nobel Laureate Kailash Satyarthi.',
      image: 'assets/images/timeline-2008-save-girl-child.jpg',
      placeholderLabel: 'Save the Girl Child Handprint Pledge & Community Outreach',
      caption: 'Schoolchildren and doctors participating in the Save the Girl Child awareness and education drive.',
      credit: 'MedscapeIndia–AMET Archive',
      tags: ['Save the Girl Child', '17 Districts', 'Betiyon Ka Jaikara']
    },
    {
      id: 'state-honors-2009',
      year: '2008–2009',
      startYear: 2009.5,
      dateLabel: '2008 & 2009',
      era: 'movements',
      shortTitle: 'UP Ratna & MH Gaurav',
      title: 'Uttar Pradesh Ratna & Maharashtra Gaurav Honors',
      subtitle: 'State & Civic Recognition Across Two Home States',
      body:
        'Honored with the Uttar Pradesh Ratna (2008) and Maharashtra Gaurav Award (2009), Dr. Dube bridged her family roots in Uttar Pradesh with her clinical and humanitarian service in Mumbai—laying the groundwork for cross-state educational and healthcare philanthropy.',
      image: 'assets/images/timeline-2009-state-honors.jpg',
      placeholderLabel: 'Honors & Institutional Recognition',
      caption: 'Dr. Sunita Dube receiving institutional recognition for medical entrepreneurship and civic service.',
      credit: 'Personal Archive',
      tags: ['Uttar Pradesh Ratna', 'Maharashtra Gaurav']
    },
    {
      id: 'medscapeindia-2011',
      year: '2011–2012',
      startYear: 2011.2,
      dateLabel: '2011–2012',
      era: 'movements',
      shortTitle: 'Awards, Radiology MSI & SMART DOC',
      title: 'MedscapeIndia National Awards, 21 Medical Bodies & Patient Safety',
      subtitle: 'Radiology MSI (6,000+ Radiologists) · Legible Handwriting Campaign',
      body:
        'Uniting 21 distinct medical bodies across Allopathy, Dental, Homeopathy, Ayurveda, and Paramedical fields, Dr. Dube instituted the 1st Socio-Scientific MedscapeIndia National Awards (2011) dedicated to Save the Girl Child. She also built Radiology MSI (growing to 6,000+ Indian radiologists for CT/MRI/sonography learning), launched the 2012 Doctors’ Legible Handwriting Campaign to prevent prescription errors, initiated SMART DOC medico-legal empowerment, and started the Fit India Cricket League for organ-donation awareness.',
      image: 'assets/images/timeline-2011-medscape-awards.jpg',
      placeholderLabel: 'MedscapeIndia National Awards Red Carpet',
      caption: 'MedscapeIndia National Awards honoring clinical integrity and unsung healthcare contributors.',
      credit: 'MedscapeIndia Media',
      tags: ['21 Medical Bodies', 'Radiology MSI', 'Legible Handwriting']
    },
    {
      id: 'aids-rally-2012',
      year: '2012–2013',
      startYear: 2012.9,
      dateLabel: '2012–2013',
      era: 'movements',
      shortTitle: '5,000-Doc AIDS Walk & Anokhee Pahal',
      title: '“HIV Go Away” 5,000-Doctor Walk & Anokhee Pahal Slum Clinics',
      subtitle: 'Stigma Elimination (NACO Acknowledged) · Community Hygiene',
      body:
        'Mobilising 5,000+ doctors for the “HIV Go Away” awareness march to prevent mother-to-child transmission and combat stigma among transgender communities, truck drivers, and vulnerable groups—receiving correspondence from NACO—Dr. Dube followed in 2013 by founding Anokhee Pahal to deliver sanitation, hygiene education, and preventive screenings in Mumbai’s underserved slums.',
      image: 'assets/images/timeline-2014-anokhee-pahal.jpg',
      placeholderLabel: '5,000-Doctor HIV Go Away Awareness Rally',
      caption: 'Doctors marching under the HIV Go Away campaign for testing, prevention, and zero stigma.',
      credit: 'AMET Outreach Archive',
      tags: ['HIV Go Away', 'NACO', 'Anokhee Pahal']
    },
    {
      id: 'bharat-lifesaver-2014',
      year: '2014',
      startYear: 2014.4,
      dateLabel: '2014 Onward',
      era: 'movements',
      shortTitle: 'Fit India & Bharat Lifesaver',
      title: 'Fit India Movement, Bharat Lifesaver Mission & Doctors’ Anthem',
      subtitle: '25 Lakh+ (2.5M+) Citizens Trained in CPR · World’s First Doctors’ Anthem',
      body:
        'Launching Fit India through MedscapeIndia alongside the Train India CPR initiative in 2014, Dr. Dube scaled a Train-the-Trainer model across schools, colleges, and civic institutions—training more than 25 lakh (2.5 million+) citizens in basic life support and advancing a vision to raise CPR literacy from 2% to 25% by 2030. In 2014 she also produced the World’s First Doctors’ Anthem celebrating medical service.',
      image: 'assets/images/timeline-2014-bharat-lifesaver.jpg',
      placeholderLabel: 'National Fit India Stage CPR Training',
      caption: 'Mass hands-on CPR training under the Fit India and Bharat Lifesaver Mission.',
      credit: 'MedscapeIndia Archive',
      tags: ['Bharat Lifesaver', '2.5M+ CPR Trained', 'Doctors Anthem']
    },
    {
      id: 'fit-india-2016',
      year: '2016',
      startYear: 2016.2,
      dateLabel: '2016',
      era: 'leadership',
      shortTitle: 'Dr. Kalam & Global Leadership',
      title: 'Dr. A.P.J. Abdul Kalam’s Mentorship, Paris Award & International Delegations',
      subtitle: 'World Women Leadership (Paris) · Defence Forces · Vietnam Delegation',
      body:
        'Mentored by former President Dr. A.P.J. Abdul Kalam, Dr. Dube won the World Women Leadership Award (Paris, 2016), partnered with the Indian Army and Territorial Army on national-benefit health initiatives, and represented Indian healthcare across Europe, China, the Middle East, and with the President of India’s delegation in Vietnam (chairing a healthcare session).',
      image: 'assets/images/timeline-2016-fit-india-cpr.jpg',
      placeholderLabel: 'Dr. Sunita Dube with Dr. A.P.J. Abdul Kalam',
      caption: 'Dr. Sunita Dube greeting former President Dr. A.P.J. Abdul Kalam at a MedscapeIndia forum.',
      credit: 'MedscapeIndia Archive',
      tags: ['Dr. APJ Kalam', 'World Women Leadership', 'Defence Outreach']
    },
    {
      id: 'mumbai-marathon-2019',
      year: '2018–2019',
      startYear: 2018.8,
      dateLabel: '2018–2019',
      era: 'leadership',
      shortTitle: 'FitIndia Conclave & Uttarakhand',
      title: 'Annual FitIndia Conclave, Tata Mumbai Marathon & Fit Uttarakhand',
      subtitle: 'Gangotri · Yamunotri · Kedarnath · Badrinath · Harshil',
      body:
        'Institutionalizing the annual Doctors’ Day FitIndia Conclave & Hero Awards from 2018 onward, Dr. Dube championed the Tata Mumbai Marathon launch (20 Jan 2019), Kurla East school CPR workshops, and high-altitude Fit Uttarakhand medical aid camps serving pilgrims and local communities across Gangotri, Yamunotri, Kedarnath, Badrinath, Harshil, Joshimath, and Rishikesh.',
      image: 'assets/images/timeline-2019-mumbai-marathon.jpg',
      placeholderLabel: 'Tata Mumbai Marathon Launch (20 Jan 2019)',
      caption: 'Dr. Sunita Dube at the Tata Mumbai Marathon launch promoting Fit India preventive cardiology.',
      credit: 'drsunitadube.com Archive',
      tags: ['FitIndia Conclave', 'Mumbai Marathon', 'Fit Uttarakhand']
    },
    {
      id: 'we-doctors-2020',
      year: '2020',
      startYear: 2020.4,
      dateLabel: '2020',
      era: 'leadership',
      shortTitle: 'Fight Corona & We Doctors Tele-ICU',
      title: 'Fight Corona Relief, Million Smiles Masks & “We Doctors” Tele-ICU',
      subtitle: '17 States · Maharashtra’s 1st Tele-ICU (Bhiwandi) · Statue of Immunity',
      body:
        'During COVID-19, Dr. Dube ran three parallel humanitarian operations: Fight Corona (patient medicine guidance, GiveIndia relief, and food rations for stranded Mumbai migrants), Million Smiles (cloth-mask distribution to citizens and police), and We Doctors (a 17-state telemedicine network, Maharashtra’s first tech-backed Tele-ICU at Bhiwandi Hospital in Aug 2020, PPE supply, and uninterrupted care at Aryan Hospital including a documented delivery of triplets). She also proposed a COVID War Memorial and the Statue of Immunity research landmark.',
      image: 'assets/images/timeline-2020-we-doctors.jpg',
      placeholderLabel: 'We Doctors COVID-19 Frontline Medical Team',
      caption: 'Frontline clinicians in PPE supporting the We Doctors campaign and Aryan Hospital COVID services.',
      credit: 'MedscapeIndia / FightCorona',
      tags: ['Fight Corona', 'Tele-ICU Bhiwandi', 'Million Smiles', 'We Doctors']
    },
    {
      id: 'fit-india-conclave-2021',
      year: '2021',
      startYear: 2021.5,
      dateLabel: '2021',
      era: 'leadership',
      shortTitle: 'Immunity Day & Thursday Insight',
      title: 'Immunity Day, Thursday Insight Radiology & National Dialogues',
      subtitle: 'Preventive Radiology Education · Doctors’ Day FitIndia Conclave',
      body:
        'Marking Doctors’ Day 2021 as Immunity Day (Hindustan Times), Dr. Dube launched Thursday Insight—demystifying CT, MRI, ultrasound, and sonomammography for the public so citizens pursue early screening without fear. She convened the Doctors’ Day FitIndia Conclave supported by Union Health Minister Dr. Harsh Vardhan and engaged RSS Chief Shri Mohan Bhagwat on Wellness Mission 2030.',
      image: 'assets/images/timeline-present-million-smiles.jpg',
      placeholderLabel: 'FitIndia Discussion with Shri Mohan Bhagwat',
      caption: 'FitIndia wellness and preventive healthcare dialogue with Shri Mohan Bhagwat.',
      credit: 'MedscapeIndia / AMET',
      tags: ['Immunity Day', 'Thursday Insight', 'Dr. Harsh Vardhan']
    },
    {
      id: 'digi-health-2022',
      year: '2022',
      startYear: 2022.4,
      dateLabel: '2022',
      era: 'leadership',
      shortTitle: 'Fit Maharashtra & Fit Kashmir',
      title: 'Fit Maharashtra (34 Districts), Fit Kashmir, Amrit Dhara & Digi Health',
      subtitle: '7 April World Health Day (Gateway of India) · Directorate of Health Kashmir',
      body:
        'On 7 April 2022, Dr. Dube launched the two-year Fit Maharashtra movement & Balloon Festival at the Gateway of India across 34 districts alongside Dy. CM Ajit Pawar, Rajesh Tope, Aditya Thackeray, and Amit Deshmukh. She also extended Fit India to the Kashmir Valley (Fit Kashmir & White Balloon Peace Release with Directorate of Health Services Kashmir), launched Amrit Dhara tele-consultations for rural girl students in UP, led Assam Flood Relief, and counseled Indian students displaced by the Ukraine crisis.',
      image: 'assets/images/timeline-2022-digi-health.jpg',
      placeholderLabel: 'Fit Maharashtra Gateway of India Launch (7 April 2022)',
      caption: 'Statewide Fit Maharashtra launch bringing government leaders, physicians, and citizens together.',
      credit: 'Government of Maharashtra / MedscapeIndia',
      tags: ['Fit Maharashtra', 'Fit Kashmir', 'Amrit Dhara', 'Digi Health Card']
    },
    {
      id: 'vigyan-bhavan-2023',
      year: '2023',
      startYear: 2023.5,
      dateLabel: '2023',
      era: 'leadership',
      shortTitle: 'Vigyan Bhavan & Assault Bill',
      title: '6th Fit India Conclave (Vigyan Bhavan) & Doctors’ Assault Bill Drive',
      subtitle: 'National Signature Campaign · Times of India Voices & HT Health',
      body:
        'Hosting the 6th Fit India Conclave at Vigyan Bhavan, New Delhi, Dr. Dube spearheaded a nationwide signature campaign demanding central legislation for the Prevention of Assault on Doctors Bill, presenting policy proposals to Union Ministers Dr. Mansukh Mandaviya and Shri Sarbananda Sonowal alongside influential columns on AI in radiology, women’s diagnostics, and preventive screening in The Times of India, Hindustan Times, and Indian Express.',
      image: 'assets/images/timeline-2023-vigyan-bhavan.jpg',
      placeholderLabel: 'Prevention of Doctors Assault Bill Signature Mobilisation',
      caption: 'Physicians and delegates backing the Prevention of Doctors’ Assault Bill signature campaign.',
      credit: 'MedscapeIndia Archive',
      tags: ['Vigyan Bhavan', 'Assault Bill', 'AI in Radiology']
    },
    {
      id: 'red-flag-2024',
      year: '2024–2025',
      startYear: 2024.8,
      dateLabel: '2024–2025',
      era: 'leadership',
      shortTitle: '#RedFlag & TARA Cancer AI',
      title: '#RedFlag Campaign, MP Forum (100+ MPs) & TARA Cancer AI',
      subtitle: '62+ Medical Bodies · 8,000+ Institutions · 25+ Parliamentary Mentions',
      body:
        'Mobilising 62+ medical bodies, 8,000+ institutions, and 100+ Members of Parliament via the MP Forum for Safety of Healthcare Professionals and #RedFlag Campaign (redflagcampaign.org), Dr. Dube’s advocacy drove 25–27+ parliamentary mentions and 4 Private Members’ Bills for a uniform central protection law. Simultaneously, she launched TARA Cancer AI & Nutrition 360 to connect women to AI-enabled breast cancer screening and holistic support, plus Doctors for Democracy.',
      image: 'assets/images/timeline-2024-red-flag.jpg',
      placeholderLabel: '#RedFlag Healthcare Safety & Conclave Mobilisation',
      caption: 'Medical leaders uniting under the #RedFlag and Fit India banner for healthcare-worker protection.',
      credit: 'MedscapeIndia / RedFlag Archive',
      tags: ['#RedFlag Campaign', 'MP Forum', 'TARA Cancer AI', 'Nutrition 360']
    },
    {
      id: 'fit-india-2026',
      year: '2026',
      startYear: 2026.2,
      dateLabel: '2026',
      era: 'leadership',
      shortTitle: 'National Charter & GRD 10',
      title: '9th Fit India Conclave, Assault Prevention Charter & GRD 10 Legacy',
      subtitle: 'Grant Thornton Bharat White Paper · Medical Sainik · 135-Country Alignment',
      body:
        'At the 9th Fit India Conclave & FitIndia 2.0 launch (July 2026), MedscapeIndia and Grant Thornton Bharat unveiled a 52-page National Charter on the Prevention of Assault on Healthcare Professionals & Health Tribunal—endorsed by 58+ medical associations and introducing the Medical Sainik preparedness framework. Dr. Dube also launched GRD 10 (in memory of Shri Ghanshyam Raj Narayan Dube) honoring achievers across traditional akhada wrestling, education, medical research, journalism, and social service.',
      image: 'assets/images/timeline-2026-fit-india-2.jpg',
      placeholderLabel: '9th Fit India Conclave & National Healthcare Charter (2026)',
      caption: 'Launching FitIndia 2.0 and the Grant Thornton Bharat workplace safety charter.',
      credit: 'MedscapeIndia / Grant Thornton Bharat',
      tags: ['National Charter 2026', 'FitIndia 2.0', 'Medical Sainik', 'GRD 10']
    }
  ],

  dossiers: [
    {
      id: 'biography',
      title: 'Biography & Credentials',
      scrimLabel: 'VIEW BIOGRAPHY',
      image: 'assets/images/card-biography.jpg',
      placeholderLabel: 'Formal Studio / Clinical Coat Portrait',
      eyebrow: 'CURRICULUM VITAE & CLINICAL FOUNDATIONS',
      lead:
        'Dr. Sunita Dube is an accomplished Mumbai-based MD Radiologist, healthcare reformer, entrepreneur, and philanthropist who bridges bedside clinical medicine with nationwide preventive health and policy reform.',
      sections: [
        {
          heading: 'Academic & Clinical Training',
          text:
            'Credentials span MBBS, MD (Radiology), DMRE, FRHS, FCCP, ADHA, PG.DND, and DCH. An alumna of KLE – J. N. Medical College and K. J. Somaiya Medical College, she brings deep clinical experience from Bombay Hospital, Nair Hospital, and Sion Medical College with specialized expertise in Women’s Imaging, Breast Imaging, Infertility, X-Ray, and CT.'
        },
        {
          heading: 'Institutional & Global Leadership',
          text:
            'She serves as Founder & Chairperson of MedscapeIndia–AMET, Managing Director of Aryan Hospital & Medical Centre and Dolphiin Healthcare LLP, Trustee of G. D. Degree College / Sewa Shram Inter College, President / General Secretary of the World Medical Commission (UK), Distinguished Member of the International Council of Jurists (UK), Chair of the IMC Health Committee, and President of KEDA—and chaired a healthcare session with the Hon’ble President of India’s delegation in Vietnam.'
        },
        {
          heading: 'Preventive Radiology & Digital Peer Networks',
          text:
            'In 2011 she founded Radiology MSI—growing into an educational network of 6,000+ Indian radiologists—followed by Thursday Insight (2021 onward) to explain CT, MRI, ultrasound, and early screening clearly to everyday citizens.'
        }
      ],
      facts: [
        { label: 'Credentials', value: 'MBBS, MD (Radiology), DMRE, FRHS, FCCP, ADHA, PG.DND, DCH' },
        { label: 'Global Roles', value: 'President, World Medical Commission (UK) · Distinguished Member, ICJ (UK)' },
        { label: 'Measurable Reach', value: '1,000+ Medical Camps · 2.5M+ CPR Trained · 135 Countries Aligned' },
        { label: 'Organizations', value: 'MedscapeIndia–AMET · Aryan Hospital · Dolphiin Healthcare LLP' }
      ]
    },
    {
      id: 'save-girl-child',
      title: 'Save the Girl Child & Women’s Health',
      scrimLabel: 'EXPLORE CAMPAIGN',
      image: 'assets/images/card-save-girl-child.jpg',
      placeholderLabel: 'Save the Girl Child Campaign Event',
      eyebrow: 'SOCIAL REFORM · 2008 ONWARD · TARA CANCER AI & AMRIT DHARA',
      lead:
        'From stopping female foeticide across 17 districts of Maharashtra to building AI-assisted cancer detection and rural student telemedicine, women’s dignity anchors Dr. Dube’s mission.',
      sections: [
        {
          heading: 'Save the Girl Child (From Womb to Tomb) & Mass Pledge',
          text:
            'Launched in 2008 and scaled through the 2012 National Medical Fraternity Mass Pledge uniting radiologists, cardiologists, dentists, and homeopathic doctors, the campaign sparked the Girl Child Anthem (“Betiyon Ka Jaikara” with Sahil Sultanpuri & Shaan) and received formal appreciation from Former President Pranab Mukherjee and Nobel Laureate Kailash Satyarthi.'
        },
        {
          heading: 'TARA Cancer AI, Nutrition 360 & Million Smiles',
          text:
            'Extending clinical radiology to community screening, Dr. Dube leads Breast Cancer Early Detection camps, TARA Cancer AI digital screening guidance, Nutrition 360 supportive wellbeing, and Million Smiles self-defence and women’s empowerment programs.'
        },
        {
          heading: 'Amrit Dhara — Remote Girl Student Telemedicine',
          text:
            'Partnering with MBA student volunteers and local medicine providers across remote regions of Uttar Pradesh, Amrit Dhara connects college-going young women and their families to free or subsidized online medical consultations and prescriptions.'
        }
      ],
      facts: [
        { label: 'Campaign Reach', value: '17 Districts of Maharashtra · National Medical Fraternity Pledge' },
        { label: 'Women & Cancer', value: 'TARA Cancer AI · Nutrition 360 · Million Smiles' },
        { label: 'Student Telemedicine', value: 'Amrit Dhara (Remote College Outreach in UP)' }
      ]
    },
    {
      id: 'medscape-awards',
      title: 'MedscapeIndia & National Awards',
      scrimLabel: 'VIEW ARCHIVE',
      image: 'assets/images/card-medscape-awards.jpg',
      placeholderLabel: 'MedscapeIndia National Awards Ceremony',
      eyebrow: 'INSTITUTIONAL PLATFORM · EST. 2007 / AWARDS EST. 2011',
      lead:
        'Created under AMET with the motto “Unite For Care”, MedscapeIndia brings 21 medical bodies onto one shared civic and socio-scientific platform.',
      sections: [
        {
          heading: 'MedscapeIndia National Awards & Unsung Heroes',
          text:
            'Following her 6,000-doctor survey, Dr. Dube instituted India’s first Socio-Scientific National Awards in 2011—honoring Allopathy, Dental, Homeopathy, Physiotherapy, Ayurveda, and Paramedical practitioners alongside grassroots social contributors on a televised Red Carpet platform.'
        },
        {
          heading: 'Patient Safety, Conclaves & National Voices',
          text:
            'Programs span SMART DOC medico-legal empowerment, the 2012 Doctors’ Legible Handwriting Campaign, World’s First Doctors’ Anthem (2014), MedscapeIndia Magazine, and annual FitIndia Conclave White Papers (2018–2026)—honored by Former Presidents Dr. A.P.J. Abdul Kalam, Pranab Mukherjee, Ram Nath Kovind, His Holiness the Dalai Lama, and Dr. Harsh Vardhan.'
        }
      ],
      facts: [
        { label: 'Specialties United', value: '21 Medical Bodies (Allopathy, AYUSH, Dental & Paramedical)' },
        { label: 'Key Programs', value: 'National Awards (2011) · SMART DOC · Legible Handwriting · Doctors’ Anthem' },
        { label: 'Portals', value: 'medscapeindia.com · awards.medscapeindia.com · conclave.medscapeindia.com' }
      ]
    },
    {
      id: 'aryan-hospital',
      title: 'Aryan Hospital, AMET & GRD 10',
      scrimLabel: 'EXPLORE INSTITUTIONS',
      image: 'assets/images/card-aryan-hospital.jpg',
      placeholderLabel: 'Aryan Hospital & Community Outreach',
      eyebrow: 'HEALTHCARE & PHILANTHROPY · EST. 2003',
      lead:
        'Rooted in Kurla East since 2003, Aryan Hospital, AMET, Anokhee Pahal, Fight Corona, and GRD 10 translate clinical compassion into long-term community institutions.',
      sections: [
        {
          heading: 'Aryan Hospital, Anokhee Pahal & HIV Go Away',
          text:
            'Expanded in 2005 with Dolphiin Healthcare LLP complementing diagnostic innovation, Aryan Hospital anchored maternity and emergency COVID services—including delivering triplets during lockdown. Through AMET’s Anokhee Pahal (2013) and the 5,000-doctor HIV Go Away march (acknowledged by NACO), Dr. Dube built slum clinics, hygiene drives, and 1,000+ free medical camps.'
        },
        {
          heading: 'Fight Corona & Assam Flood Relief',
          text:
            'Separate from We Doctors’ physician network, Fight Corona mobilized volunteer medicine counseling, GiveIndia disaster relief, and food rations for stranded Mumbai migrants, alongside emergency Assam Flood Relief drives.'
        },
        {
          heading: 'GRD 10 — Legacy of Shri Ghanshyam Raj Narayan Dube',
          text:
            'Founded under AMET in memory of her late father (“10 Achievers · 1 Legacy · Infinite Possibilities”), GRD 10 presents the GRD National Awards across traditional akhada wrestling, education, medical research, journalism, and social service while building the GRD Circle and supporting cancer patients and girl-child education.'
        }
      ],
      facts: [
        { label: 'Established', value: '2003 in Kurla East, Mumbai (Expanded 2005; AMET 2006–2007)' },
        { label: 'Community Drives', value: '1,000+ Medical Camps · Anokhee Pahal · HIV Go Away · Assam Flood Relief' },
        { label: 'Legacy Program', value: 'GRD 10 National Awards & GRD Circle (Shri Ghanshyam Raj Narayan Dube)' }
      ]
    },
    {
      id: 'fit-india',
      title: 'Fit India, Bharat Lifesaver & We Doctors',
      scrimLabel: 'READ INITIATIVES',
      image: 'assets/images/card-fit-india.jpg',
      placeholderLabel: 'Fit India, CPR Training & We Doctors',
      eyebrow: 'PREVENTIVE WELLNESS · 25 LAKH+ CPR TRAINED · COVID-19 NETWORK',
      lead:
        'Combining grassroots fitness across states with mass emergency-response literacy and tele-health infrastructure.',
      sections: [
        {
          heading: 'Bharat Lifesaver Mission (2.5M+ CPR) & Fit India Movement',
          text:
            'Started in 2014 via Train India CPR, Dr. Dube’s Train-the-Trainer model has reached more than 25 lakh (2.5 million+) citizens toward raising national CPR literacy from ~2% to 25% by 2030. Highlights span FitIndia On Wheels, Fit India Cricket League (2012+), Green India plantation drives (400–500 saplings in Ayodhya), and Indian Army / Territorial Army outreach.'
        },
        {
          heading: 'Fit Maharashtra (34 Districts), Fit Kashmir & Fit Uttarakhand',
          text:
            'Launched the 7 April 2022 Fit Maharashtra Balloon Festival at Gateway of India across 34 districts with state ministers; brought the Fit India Conclave & White Balloon Peace Release to Kashmir with the Directorate of Health Services Kashmir; and led high-altitude aid camps at Gangotri, Yamunotri, Kedarnath, and Badrinath.'
        },
        {
          heading: 'We Doctors, Tele-ICU, Digi Health Card & Statue of Immunity',
          text:
            'Connecting specialists across 17 states during COVID-19, We Doctors launched Maharashtra’s first tech-backed Tele-ICU at Bhiwandi Hospital (Aug 2020), the We Doctors Digi Health Card, and proposals for a COVID War Memorial and the Statue of Immunity research landmark.'
        }
      ],
      facts: [
        { label: 'CPR Reach', value: '25 Lakh+ (2.5M+) Citizens Trained · Target 25% Literacy by 2030' },
        { label: 'State Drives', value: 'Fit Maharashtra (34 Districts) · Fit Kashmir · Fit Uttarakhand' },
        { label: 'Digital & Emergency', value: 'We Doctors (17 States) · Bhiwandi Tele-ICU · Digi Health Card' }
      ]
    },
    {
      id: 'honors-press',
      title: 'Honors, #RedFlag Law & Press',
      scrimLabel: 'VIEW RECOGNITIONS',
      image: 'assets/images/card-honors-press.jpg',
      placeholderLabel: 'Awards, Dignitaries & Media Appearances',
      eyebrow: 'SAFETY LEGISLATION · 100+ MPS · GLOBAL & NATIONAL HONORS',
      lead:
        'Championing “Safe Doctors · Safe Healthcare · Safer Patients” from state honors to Parliamentary advocacy and the July 2026 National Charter.',
      sections: [
        {
          heading: '#RedFlag Campaign, MP Forum & July 2026 National Charter',
          text:
            'Leading the MP Forum for Safety of Healthcare Professionals and #RedFlag Campaign (redflagcampaign.org) with 62+ medical bodies, 8,000+ institutions, and 100+ MPs, Dr. Dube’s advocacy sparked 25–27+ Parliamentary mentions and 4 Private Members’ Bills—culminating in the 52-page Grant Thornton Bharat × MedscapeIndia Prevention of Assault National Charter & Medical Sainik framework (July 2026), aligned across 135 countries.'
        },
        {
          heading: 'Major National & International Honors',
          text:
            'Named among the Top 10 Healthcare Reformers in India; recipient of the World Women Leadership Award (Paris, 2016), Nari Shakti Governor Award, Rashtriya Gaurav Samman, Karamveer Puraskar, Dr. Babasaheb Ambedkar Corona Warrior Award, Sarojini Naidu National Award, Great Indian Women Award (GIWA), Nation Pride Award, Pride of Nation Woman Entrepreneur Award, Global Peace Ambassador, Women of Impact, Maharashtra Gaurav (2009), and Uttar Pradesh Ratna (2008).'
        },
        {
          heading: 'Advisory Committees & 23+ Years of Media',
          text:
            'Active across IRIA, IMA, AMC, CII, IMC, International Scholastic Federation, and Maharashtra Government panels (Sanjay Gandhi Niradhara Committee & Special Executive Officer), and widely featured in The Times of India, Hindustan Times, The Indian Express, Express Healthcare, ET Healthworld, Deccan Herald, ANI, Femina, The Tribune, and Navbharat Times.'
        }
      ],
      facts: [
        { label: 'Safety Coalition', value: '62+ Medical Bodies · 8,000+ Institutions · 100+ MPs · 25+ Parl. Mentions' },
        { label: 'Top Recognitions', value: 'World Women Leadership (Paris) · Nari Shakti · Karmveer Puraskar' },
        { label: 'Global Alignment', value: '135 Countries Aligned · Grant Thornton Bharat National Charter (2026)' },
        { label: 'Media Coverage', value: 'TOI Voices · HT · Indian Express · Express Healthcare · Deccan Herald · ANI' }
      ]
    }
  ],

  mosaic: [
    {
      id: 'm1',
      featured: true,
      tone: 'emerald',
      title: 'Greeting Former President Dr. A.P.J. Abdul Kalam',
      year: 'Mentorship',
      category: 'Dignitary Archive',
      excerpt:
        'Mentored by Former President Dr. A.P.J. Abdul Kalam—inspiring Bharat Lifesaver CPR readiness and youth preventive health drives.',
      image: 'assets/images/mosaic-01.jpg',
      placeholderLabel: 'Meeting Prof. A.P.J. Abdul Kalam (2×2 Feature)'
    },
    {
      id: 'm2',
      featured: false,
      tone: 'saffron',
      title: 'Save the Girl Child Handprint Pledge',
      year: '2008–2012',
      category: 'Social Reform',
      excerpt:
        'From Womb to Tomb across 17 Maharashtra districts—mobilising radiologists and communities for girl-child dignity.',
      image: 'assets/images/mosaic-02.jpg',
      placeholderLabel: 'Save the Girl Child Pledge'
    },
    {
      id: 'm3',
      featured: false,
      tone: 'obsidian',
      title: 'Mumbai Marathon in Action',
      year: 'Fit India',
      category: 'Preventive Health',
      excerpt:
        'Carrying the Fit India preventive health message from hospital corridors onto Mumbai’s streets during the annual marathon.',
      image: 'assets/images/mosaic-03.jpg',
      placeholderLabel: 'Mumbai Marathon in Action'
    },
    {
      id: 'm4',
      featured: false,
      tone: 'indigo',
      title: 'Dr. Sunita Dube — Studio Portrait',
      year: 'MD Radiologist',
      category: 'Portrait',
      excerpt:
        'MD Radiologist, Managing Director of Aryan Hospital & Dolphiin Healthcare, and President of World Medical Commission (UK).',
      image: 'assets/images/mosaic-04.jpg',
      placeholderLabel: 'Formal Studio Portrait'
    },
    {
      id: 'm5',
      featured: false,
      tone: 'emerald',
      title: 'CPR Training at Kurla East, Mumbai',
      year: 'Bharat Lifesaver',
      category: 'Preventive Health',
      excerpt:
        'Training students and citizens in emergency CPR toward the 25 lakh+ Bharat Lifesaver Mission milestone.',
      image: 'assets/images/mosaic-05.jpg',
      placeholderLabel: 'CPR Training at Kurla East'
    },
    {
      id: 'm6',
      featured: false,
      tone: 'saffron',
      title: 'Tata Mumbai Marathon Launch (20 Jan 2019)',
      year: '2019',
      category: 'Fit India',
      excerpt:
        'Physicians and community runners rallying together at the Tata Mumbai Marathon launch for cardiovascular fitness.',
      image: 'assets/images/mosaic-06.jpg',
      placeholderLabel: 'Tata Mumbai Marathon Launch'
    },
    {
      id: 'm7',
      featured: true,
      tone: 'indigo',
      title: 'FitIndia Discussion with Shri Mohan Bhagwat',
      year: 'National Forum',
      category: 'Fit India',
      excerpt:
        'Advancing grassroots wellness, preventive health awareness, and Wellness Mission 2030 in national leadership dialogues.',
      image: 'assets/images/mosaic-07.jpg',
      placeholderLabel: 'FitIndia Discussion (2×2 Feature)'
    },
    {
      id: 'm8',
      featured: false,
      tone: 'obsidian',
      title: 'We Doctors COVID-19 Frontline Medical Team',
      year: '2020',
      category: 'Frontline Support',
      excerpt:
        'Frontline clinicians across 17 states delivering Tele-ICU care, PPE mobilization, and Fight Corona relief.',
      image: 'assets/images/mosaic-08.jpg',
      placeholderLabel: 'We Doctors PPE Mobilization'
    },
    {
      id: 'm9',
      featured: false,
      tone: 'emerald',
      title: 'Doctors Serving at Aryan Hospital in PPE',
      year: '2020',
      category: 'Aryan Hospital',
      excerpt:
        'Uninterrupted COVID and maternity services in Kurla East—recognized on @NamoApp Social Media Corner.',
      image: 'assets/images/mosaic-09.jpg',
      placeholderLabel: 'Aryan Hospital COVID-19 Care'
    },
    {
      id: 'm10',
      featured: false,
      tone: 'saffron',
      title: 'With His Holiness the Dalai Lama',
      year: 'Peace & Compassion',
      category: 'Dignitary Archive',
      excerpt:
        'International humanitarian and interfaith health dialogue with His Holiness the Dalai Lama celebrating compassionate care.',
      image: 'assets/images/mosaic-10.jpg',
      placeholderLabel: 'With His Holiness the Dalai Lama'
    },
    {
      id: 'm11',
      featured: false,
      tone: 'obsidian',
      title: '5,000-Doctor AIDS Day Rally & HIV Go Away',
      year: '2012',
      category: 'Public Health',
      excerpt:
        'Uniting 5,000+ doctors to eliminate HIV stigma and champion mother-to-child prevention—acknowledged by NACO.',
      image: 'assets/images/mosaic-11.jpg',
      placeholderLabel: '5,000-Doctor AIDS Rally'
    },
    {
      id: 'm12',
      featured: false,
      tone: 'indigo',
      title: 'Navbharat Times (NBT) Public Health Interview',
      year: '2020',
      category: 'Print Media',
      excerpt:
        'Addressing public fears during COVID-19 with clear, science-backed precautions and hospital readiness insights.',
      image: 'assets/images/mosaic-12.jpg',
      placeholderLabel: 'NBT Newspaper Interview'
    },
    {
      id: 'm13',
      featured: false,
      tone: 'saffron',
      title: 'MedscapeIndia National Awards Red Carpet',
      year: 'Awards',
      category: 'MedscapeIndia',
      excerpt:
        'Celebrating clinical integrity and unsung heroes across 21 medical specialties on a national televised stage.',
      image: 'assets/images/mosaic-13.jpg',
      placeholderLabel: 'MedscapeIndia Awards Red Carpet'
    },
    {
      id: 'm14',
      featured: false,
      tone: 'emerald',
      title: 'Anokhee Pahal School & Community Outreach',
      year: '2013 Onward',
      category: 'AMET',
      excerpt:
        'Delivering preventive screenings, nutrition guidance, and girl-child education outreach across underserved communities.',
      image: 'assets/images/mosaic-14.jpg',
      placeholderLabel: 'Anokhee Pahal Community Team'
    },
    {
      id: 'm15',
      featured: false,
      tone: 'indigo',
      title: 'Walking for Cancer Patients Aid — Million Smiles',
      year: 'TARA Cancer AI',
      category: 'Women’s Health',
      excerpt:
        'Raising breast cancer awareness, survival support, and AI-assisted early screening access under TARA Cancer & Nutrition 360.',
      image: 'assets/images/mosaic-15.jpg',
      placeholderLabel: 'Walking for Cancer Patients Aid'
    },
    {
      id: 'm16',
      featured: false,
      tone: 'obsidian',
      title: 'Doctors’ Day Fit India CPR — Le Meridien, New Delhi',
      year: 'New Delhi',
      category: 'Bharat Lifesaver',
      excerpt:
        'Leading live Fit India Train-the-Trainer CPR demonstrations alongside medical dignitaries on National Doctors’ Day.',
      image: 'assets/images/mosaic-16.jpg',
      placeholderLabel: 'Doctors Day CPR Training New Delhi'
    },
    {
      id: 'm17',
      featured: false,
      tone: 'saffron',
      title: 'Fit Maharashtra Statewide Launch (34 Districts)',
      year: '7 Apr 2022',
      category: 'Fit Maharashtra',
      excerpt:
        'World Health Day launch at Gateway of India alongside Maharashtra cabinet ministers championing preventive wellness across 34 districts.',
      image: 'assets/images/mosaic-17.jpg',
      placeholderLabel: 'Fit Maharashtra Launch Stage'
    },
    {
      id: 'm18',
      featured: false,
      tone: 'emerald',
      title: 'Presenting We Doctors to Union Health Minister',
      year: '2020–2021',
      category: 'Policy & COVID-19',
      excerpt:
        'Submitting We Doctors frontline findings and healthcare safety recommendations with Union Health Minister Dr. Harsh Vardhan.',
      image: 'assets/images/mosaic-18.jpg',
      placeholderLabel: 'With Union Health Minister Dr. Harsh Vardhan'
    },
    {
      id: 'm19',
      featured: false,
      tone: 'obsidian',
      title: 'Fit India Outreach with Indian Army & Territorial Army',
      year: 'Rajasthan',
      category: 'Defence & Fit India',
      excerpt:
        'Conducting preventive health and emergency readiness sessions alongside Indian Army personnel in Jaisalmer, Rajasthan.',
      image: 'assets/images/mosaic-19.jpg',
      placeholderLabel: 'Fit India with Indian Army'
    },
    {
      id: 'm20',
      featured: false,
      tone: 'indigo',
      title: '#RedFlag & Doctors’ Assault Bill Signature Drive',
      year: '2023–2026',
      category: 'Safe Healthcare',
      excerpt:
        'Uniting 62+ medical bodies, 8,000+ institutions, and 100+ MPs behind central protection law and the 2026 National Charter.',
      image: 'assets/images/mosaic-20.jpg',
      placeholderLabel: 'Doctors Assault Bill Signature Drive'
    }
  ],

  initiativesMarquee: [
    {
      id: 'medscapeindia',
      name: 'MedscapeIndia',
      sub: '21 Medical Bodies · Est. 2007',
      icon: 'caduceus',
      dossierId: 'medscape-awards',
      logoImage: 'assets/logos/medscapeindia.png'
    },
    {
      id: 'fit-india-2',
      name: '9th Fit India Conclave',
      sub: 'FitIndia 2.0 · Doctors’ Day',
      icon: 'flame',
      dossierId: 'fit-india',
      logoImage: 'assets/logos/fit-india-conclave.jpg'
    },
    {
      id: 'bharat-lifesaver',
      name: 'Bharat Lifesaver (12 Yrs)',
      sub: '25 Lakh+ CPR · Target 25%',
      icon: 'heart',
      dossierId: 'fit-india',
      logoImage: 'assets/logos/fit-india-12yr.jpg'
    },
    {
      id: 'fit-maharashtra',
      name: 'Fit Maharashtra',
      sub: '34 Districts · Govt. Partner',
      icon: 'flame',
      dossierId: 'fit-india',
      logoImage: 'assets/logos/fit-india.png'
    },
    {
      id: 'fit-kashmir-uttarakhand',
      name: 'Fit Kashmir & Uttarakhand',
      sub: 'Peace · Char Dham Camps',
      icon: 'mountain',
      dossierId: 'fit-india',
      logoImage: 'assets/logos/fit-india.png'
    },
    {
      id: 'aryan-hospital',
      name: 'Aryan Hospital',
      sub: 'Kurla East · Est. 2003',
      icon: 'hospital',
      dossierId: 'aryan-hospital',
      logoImage: ''
    },
    {
      id: 'amet-trust',
      name: 'Aryan Trust (AMET)',
      sub: '1,000+ Camps · Since 2006',
      icon: 'seal',
      dossierId: 'aryan-hospital',
      logoImage: ''
    },
    {
      id: 'dolphiin-healthcare',
      name: 'Dolphiin Healthcare',
      sub: 'Diagnostic Solutions',
      icon: 'pulse',
      dossierId: 'biography',
      logoImage: ''
    },
    {
      id: 'save-girl-child',
      name: 'Save the Girl Child',
      sub: '17 Districts · Womb to Tomb',
      icon: 'shield',
      dossierId: 'save-girl-child',
      logoImage: ''
    },
    {
      id: 'red-flag',
      name: '#RedFlag · Medical Sainik',
      sub: '62+ Bodies · 100+ MPs',
      icon: 'flag',
      dossierId: 'honors-press',
      logoImage: ''
    },
    {
      id: 'we-doctors',
      name: 'We Doctors & Tele-ICU',
      sub: '17 States · Digi Health Card',
      icon: 'heart',
      dossierId: 'fit-india',
      logoImage: ''
    },
    {
      id: 'fight-corona',
      name: 'Fight Corona Relief',
      sub: 'Patient Aid · Migrants · GiveIndia',
      icon: 'hands',
      dossierId: 'aryan-hospital',
      logoImage: ''
    },
    {
      id: 'tara-cancer',
      name: 'TARA Cancer AI',
      sub: 'Early Detection · Nutrition 360',
      icon: 'ribbon',
      dossierId: 'save-girl-child',
      logoImage: ''
    },
    {
      id: 'amrit-dhara',
      name: 'Amrit Dhara',
      sub: 'Rural Student Telemedicine',
      icon: 'compass',
      dossierId: 'save-girl-child',
      logoImage: ''
    },
    {
      id: 'radiology-msi',
      name: 'Radiology MSI · Thu. Insight',
      sub: '6,000+ Radiologists Network',
      icon: 'pulse',
      dossierId: 'biography',
      logoImage: ''
    },
    {
      id: 'anokhee-pahal',
      name: 'Anokhee Pahal & Million Smiles',
      sub: 'Slum Hygiene · Mask & Aid',
      icon: 'hands',
      dossierId: 'aryan-hospital',
      logoImage: ''
    },
    {
      id: 'grd-10',
      name: 'GRD 10 Legacy Awards',
      sub: 'Shri Ghanshyam Raj N. Dube',
      icon: 'seal',
      dossierId: 'aryan-hospital',
      logoImage: ''
    },
    {
      id: 'hiv-go-away',
      name: 'HIV Go Away · Statue of Immunity',
      sub: '5,000-Doctor March · NACO',
      icon: 'globe',
      dossierId: 'aryan-hospital',
      logoImage: ''
    }
  ],

  contactInfo: {
    title: 'Archive, Media & Institutional Inquiries',
    eyebrow: 'OFFICIAL CONTACTS & AFFILIATED INSTITUTIONS',
    lead:
      'Connect with the offices of Dr. Sunita Dube, MedscapeIndia–AMET, Aryan Hospital, and the #RedFlag Healthcare Safety Secretariat for archival materials, speaking invitations, medical outreach collaborations, and press inquiries.',
    sections: [
      {
        heading: 'Mumbai Office & Helpline',
        text:
          '1102, Sri Krishna Complex, New Link Road, Andheri (West), Mumbai, Maharashtra 400053 · Phone: +91 - (022) 26740000.'
      },
      {
        heading: 'Official Portals & Social Channels',
        text:
          'drsunitadube.com · medscapeindia.com · awards.medscapeindia.com · redflagcampaign.org · aryanhospitals.com · Instagram (@drsunitadube_official & @redflag_platform) · LinkedIn (/in/drsunitadube) · X (@SunitaDube & @MedscapeIndia) · Facebook (Dr.sunita.dube.31).'
      },
      {
        heading: 'Archive Media Status',
        text:
          'Populated with verified primary records and original archival photography across all 15 timeline milestones, 6 dossiers, and 20 mosaic gallery tiles.'
      }
    ],
    facts: [
      { label: 'Mumbai Office', value: '1102, Sri Krishna Complex, Andheri (West), Mumbai 400053' },
      { label: 'Telephone', value: '+91 - (022) 26740000' },
      { label: 'Instagram & LinkedIn', value: '@drsunitadube_official · /in/drsunitadube' },
      { label: 'Portals & Advocacy', value: 'drsunitadube.com · medscapeindia.com · redflagcampaign.org' }
    ]
  },

  socialPosts: [
    {
      id: 'sp-1',
      platform: 'instagram',
      author: 'Dr. Sunita Dube',
      handle: '@redflag_platform · redflagcampaign.org',
      date: 'National Charter 2026',
      timestamp: '2026-12-13T01:06:00Z',
      caption:
        'Safe Doctors · Safe Healthcare · Safer Patients — uniting 62+ medical bodies, 8,000+ institutions, and 100+ MPs under the #RedFlag Campaign and July 2026 Grant Thornton Bharat National Charter.',
      image: 'assets/images/mosaic-20.jpg',
      url: 'https://www.instagram.com/redflag_platform'
    },
    {
      id: 'sp-2',
      platform: 'linkedin',
      author: 'Dr. Sunita Dube',
      handle: '/in/drsunitadube · Public Health Policy',
      date: 'Policy Leadership',
      timestamp: '2026-11-28T09:30:00Z',
      caption:
        'Collaborating with Union Health Ministers Dr. Mansukh Mandaviya & Dr. Harsh Vardhan to advance preventive health policy, Tele-ICU access, and central legal protection for doctors.',
      image: 'assets/images/mosaic-18.jpg',
      url: 'https://www.linkedin.com/posts/drsunitadube_publichealth-publicpolicy-health-activity-7042829476686106624-NmFx'
    },
    {
      id: 'sp-3',
      platform: 'facebook',
      author: 'Dr. Sunita Dube',
      handle: 'Fit Maharashtra · The Times of India',
      date: '34 Districts',
      timestamp: '2026-11-20T14:15:00Z',
      caption:
        'Fit Maharashtra Balloon Festival launched on World Health Day at Gateway of India—spanning 34 districts with state leadership to build preventive wellness.',
      image: 'assets/images/mosaic-17.jpg',
      url: 'https://timesofindia.indiatimes.com/entertainment/events/mumbai/aditya-thackeray-rajesh-tope-ajit-pawar-launch-fit-maharashtra-balloon-festival-on-world-health-day/articleshow/90702412.cms'
    },
    {
      id: 'sp-4',
      platform: 'linkedin',
      author: 'Dr. Sunita Dube',
      handle: 'TOI Voices · AI in Radiology',
      date: 'Published Op-Ed',
      timestamp: '2026-11-15T10:00:00Z',
      caption:
        'Writing in The Times of India Voices on AI in Radiology—how computer-assisted diagnostics and Radiology MSI (6,000+ radiologists) accelerate early detection across India.',
      image: 'assets/images/mosaic-04.jpg',
      url: 'https://timesofindia.indiatimes.com/blogs/voices/ai-in-radiology/'
    },
    {
      id: 'sp-5',
      platform: 'instagram',
      author: 'Dr. Sunita Dube',
      handle: 'Hindustan Times · TARA Cancer AI',
      date: 'Breast Cancer Awareness',
      timestamp: '2026-11-10T08:00:00Z',
      caption:
        'With 1 in 22 urban women facing breast cancer risk, timely sonomammography and TARA Cancer AI + Nutrition 360 make early detection life-saving.',
      image: 'assets/images/mosaic-15.jpg',
      url: 'https://www.hindustantimes.com/lifestyle/health/expert-on-how-to-manage-breast-cancer-prevention-tips-to-keep-it-away-101671762969048.html'
    },
    {
      id: 'sp-6',
      platform: 'linkedin',
      author: 'Dr. Sunita Dube',
      handle: 'Express Healthcare · Women’s Diagnostics',
      date: 'Featured Interview',
      timestamp: '2026-11-04T11:20:00Z',
      caption:
        'Express Healthcare feature on women’s health diagnostics coming of age—honoring mentors like Dr. A.P.J. Abdul Kalam who inspired preventive screening for every citizen.',
      image: 'assets/images/mosaic-01.jpg',
      url: 'https://www.expresshealthcare.in/news/diagnostics-for-womens-health-coming-of-age/438383/'
    },
    {
      id: 'sp-7',
      platform: 'facebook',
      author: 'Dr. Sunita Dube',
      handle: 'Deccan Herald · We Doctors Tele-ICU',
      date: '17 States Response',
      timestamp: '2026-10-28T08:45:00Z',
      caption:
        'Launching Maharashtra’s first tech-backed Tele-ICU at Bhiwandi Hospital alongside the 17-state We Doctors network and Fight Corona relief drives.',
      image: 'assets/images/mosaic-08.jpg',
      url: 'https://www.deccanherald.com/national/west/maharashtras-first-tele-icu-unit-starts-873295.html'
    },
    {
      id: 'sp-8',
      platform: 'instagram',
      author: 'Dr. Sunita Dube',
      handle: '@drsunitadube_official · Bharat Lifesaver',
      date: '25 Lakh+ Trained',
      timestamp: '2026-10-22T07:00:00Z',
      caption:
        'Every Citizen Can Be a Lifesaver: training over 25 lakh citizens across schools, universities, and Defence campuses toward raising India’s CPR literacy to 25% by 2030.',
      image: 'assets/images/mosaic-16.jpg',
      url: 'https://www.instagram.com/drsunitadube_official/'
    },
    {
      id: 'sp-9',
      platform: 'linkedin',
      author: 'Dr. Sunita Dube',
      handle: 'ANI News · We Doctors Digi Health Card',
      date: 'Digital Health ID',
      timestamp: '2026-10-18T16:00:00Z',
      caption:
        'Introducing the We Doctors Digi Health Card with 5,000+ doctors and advancing Wellness Mission 2030 across national thought-leadership forums.',
      image: 'assets/images/mosaic-07.jpg',
      url: 'https://www.aninews.in/news/business/dr-sunita-dube-introduces-we-doctors-digi-health-card20200814141711/'
    },
    {
      id: 'sp-10',
      platform: 'facebook',
      author: 'Dr. Sunita Dube',
      handle: 'Dr.sunita.dube.31 · Save the Girl Child',
      date: 'Since 2008',
      timestamp: '2026-10-12T12:00:00Z',
      caption:
        'From Womb to Tomb across 17 districts of Maharashtra—continuing Save the Girl Child, Anokhee Pahal slum clinics, and Amrit Dhara rural student telemedicine.',
      image: 'assets/images/mosaic-02.jpg',
      url: 'https://www.facebook.com/Dr.sunita.dube.31'
    }
  ]
};
