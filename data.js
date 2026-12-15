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
        'An alumna of KLE – J. N. Medical College and K. J. Somaiya Medical College with clinical training across Bombay Hospital, Nair Hospital, and Sion Medical College (Women’s Imaging, Breast Imaging, Infertility, X-Ray, and CT), Dr. Sunita Dube established Aryan Medical Centre in Kurla East in 2003 while pursuing postgraduate Radiology studies, expanding it in 2005 into an integrated hospital.',
      image: 'assets/images/timeline-2003-aryan-hospital.jpg',
      placeholderLabel: 'Clinical Diagnostics & Consultation Care',
      caption: 'Patient consultation and community diagnostics anchored at Aryan Medical Centre in Mumbai.',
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
        'Establishing the Aryan Medical & Educational Trust (2006–2007) for medical education, free diagnostics, and community relief, Dr. Dube initiated MedscapeIndia in 2007—a national platform connecting physicians, medical specialties, institutions, and citizens around preventive healthcare and civic responsibility.',
      image: 'assets/images/timeline-2007-amet-trust.jpg',
      placeholderLabel: 'Early AMET Community Diabetes Camp',
      caption: 'AMET volunteer physicians conducting free preventive screening and diabetes camps.',
      credit: 'AMET Collection',
      tags: ['AMET', 'MedscapeIndia', 'Community Camps']
    },
    {
      id: 'save-girl-child-2008',
      year: '2008',
      startYear: 2008.2,
      dateLabel: '2008',
      era: 'movements',
      shortTitle: 'Save the Girl Child',
      title: '“Save the Girl Child: From Womb to Tomb” & Fraternity Pledge',
      subtitle: '17 Districts of Maharashtra · Betiyon Ka Jaikara Anthem',
      body:
        'Pioneered in 2008 against female foeticide across 17 districts of Maharashtra, the movement expanded from ethical radiology practice into lifelong education and dignity. By 2012, Dr. Dube mobilised radiologists, cardiologists, dentists, and homeopathic doctors into a National Medical Fraternity Mass Pledge alongside the Girl Child Anthem (“Betiyon Ka Jaikara”), winning appreciation from Former President Pranab Mukherjee and Kailash Satyarthi.',
      image: 'assets/images/timeline-2008-save-girl-child.jpg',
      placeholderLabel: 'Save the Girl Child School Workshop',
      caption: 'Schoolchildren participating in a Save the Girl Child educational workshop.',
      credit: 'MedscapeIndia–AMET Archive',
      tags: ['Save the Girl Child', '17 Districts', 'Betiyon Ka Jaikara']
    },
    {
      id: 'state-honors-2009',
      year: '2009',
      startYear: 2009.5,
      dateLabel: '2009',
      era: 'movements',
      shortTitle: 'UP Ratna & MH Gaurav',
      title: 'Uttar Pradesh Ratna & Maharashtra Gaurav Honors',
      subtitle: 'State & Civic Recognition Across Two Home States',
      body:
        'Honored with the Uttar Pradesh Ratna (2008) and Maharashtra Gaurav Award (2009), Dr. Dube bridged her family roots in Uttar Pradesh with her clinical and humanitarian service in Mumbai—laying the groundwork for cross-state educational and healthcare philanthropy.',
      image: 'assets/images/timeline-2009-state-honors.jpg',
      placeholderLabel: 'Institutional Recognition Ceremony',
      caption: 'Dr. Sunita Dube receiving formal institutional recognition for medical and civic service.',
      credit: 'Personal Archive',
      tags: ['Uttar Pradesh Ratna', 'Maharashtra Gaurav']
    },
    {
      id: 'medscapeindia-2011',
      year: '2011',
      startYear: 2011.2,
      dateLabel: '2011',
      era: 'movements',
      shortTitle: 'Awards, Radiology MSI & SMART DOC',
      title: 'MedscapeIndia National Awards, 21 Medical Bodies & Patient Safety',
      subtitle: 'Radiology MSI (6,000+ Radiologists) · Legible Handwriting Campaign',
      body:
        'Uniting 21 distinct medical bodies across Allopathy, Dental, Homeopathy, Ayurveda, and Paramedical fields, Dr. Dube instituted the 1st Socio-Scientific MedscapeIndia National Awards in 2011 dedicated to Save the Girl Child. She built Radiology MSI (6,000+ Indian radiologists), followed in 2012 by the Doctors’ Legible Handwriting Campaign, SMART DOC medico-legal empowerment, and the Fit India Cricket League.',
      image: 'assets/images/timeline-2011-medscape-awards.jpg',
      placeholderLabel: 'MedscapeIndia Awards & Fit India on Wheels',
      caption: 'MedscapeIndia National Awards gathering honoring clinical integrity and outreach.',
      credit: 'MedscapeIndia Media',
      tags: ['21 Medical Bodies', 'Radiology MSI', 'Legible Handwriting']
    },
    {
      id: 'aids-rally-2012',
      year: '2012–2013',
      startYear: 2012.8,
      dateLabel: '2012–2013',
      era: 'movements',
      shortTitle: '5,000-Doc AIDS Walk & Anokhee Pahal',
      title: '“HIV Go Away” 5,000-Doctor Walk & Anokhee Pahal Slum Clinics',
      subtitle: 'Stigma Elimination (NACO Acknowledged) · Community Hygiene',
      body:
        'Mobilising 5,000+ doctors for the “HIV Go Away” march to prevent mother-to-child transmission and combat stigma among transgender communities, transport workers, and vulnerable populations—acknowledged by NACO—Dr. Dube followed in 2013 by founding Anokhee Pahal to deliver sanitation and preventive clinics across underserved neighborhoods.',
      image: 'assets/images/timeline-2014-anokhee-pahal.jpg',
      placeholderLabel: '5,000-Doctor HIV Go Away Awareness Rally',
      caption: 'Physicians marching under the HIV Go Away campaign for testing, prevention, and zero stigma.',
      credit: 'AMET Outreach Archive',
      tags: ['HIV Go Away', 'NACO', 'Anokhee Pahal']
    },
    {
      id: 'bharat-lifesaver-2014',
      year: '2014',
      startYear: 2014.4,
      dateLabel: '2014',
      era: 'movements',
      shortTitle: 'Fit India & Bharat Lifesaver',
      title: 'Fit India Movement, Bharat Lifesaver Mission & Doctors’ Anthem',
      subtitle: '25 Lakh+ (2.5M+) Citizens Trained in CPR · World’s First Doctors’ Anthem',
      body:
        'Launching Fit India through MedscapeIndia alongside the Train India CPR initiative in 2014, Dr. Dube scaled a Train-the-Trainer model across schools, colleges, and civic institutions—training over 25 lakh (2.5 million+) citizens in basic life support toward raising CPR literacy from 2% to 25% by 2030, alongside producing the World’s First Doctors’ Anthem.',
      image: 'assets/images/timeline-2014-bharat-lifesaver.jpg',
      placeholderLabel: 'National Fit India Stage CPR Training',
      caption: 'Large-scale hands-on CPR training under the Fit India and Bharat Lifesaver Mission.',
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
      title: 'Dr. A.P.J. Abdul Kalam’s Mentorship, Paris Award & Global Delegations',
      subtitle: 'World Women Leadership (Paris) · Defence Forces · Vietnam Delegation',
      body:
        'Mentored by former President Dr. A.P.J. Abdul Kalam, Dr. Dube received the World Women Leadership Award (Paris, 2016), collaborated with the Indian Army and Territorial Army on national-benefit health initiatives, and represented Indian healthcare across Europe, China, the Middle East, and with the President of India’s delegation in Vietnam.',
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
        'Institutionalizing the annual Doctors’ Day FitIndia Conclave & Hero Awards from 2018 onward, Dr. Dube championed the Tata Mumbai Marathon Fit India pledge (Jan 2019), school CPR workshops in Kurla East, and high-altitude Fit Uttarakhand medical aid camps serving pilgrims and residents across Gangotri, Yamunotri, Kedarnath, Badrinath, Harshil, and Joshimath.',
      image: 'assets/images/timeline-2019-mumbai-marathon.jpg',
      placeholderLabel: 'Tata Mumbai Marathon Fit India Pledge',
      caption: 'Runners carrying the “I Pledge for Fit India” placard alongside Dr. Sunita Dube at the Mumbai Marathon.',
      credit: 'MedscapeIndia Fit India Archive',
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
        'During COVID-19, Dr. Dube led three distinct relief efforts: Fight Corona (medicine counseling, GiveIndia aid, and food rations for stranded Mumbai migrants), Million Smiles (cloth-mask distribution to citizens and police), and We Doctors (17-state specialist network, Maharashtra’s first tech-backed Tele-ICU at Bhiwandi Hospital in Aug 2020, and uninterrupted Aryan Hospital care including a lockdown delivery of triplets), plus proposals for a COVID War Memorial and Statue of Immunity.',
      image: 'assets/images/timeline-2020-we-doctors.jpg',
      placeholderLabel: 'Maharashtra First Tele-ICU Monitoring Center',
      caption: 'Maharashtra’s first tech-backed Tele-ICU monitoring command center established during COVID-19.',
      credit: 'We Doctors / MedscapeIndia',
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
        'Marking Doctors’ Day 2021 as Immunity Day, Dr. Dube launched Thursday Insight—demystifying CT, MRI, ultrasound, and sonomammography for the public so families seek timely screening without fear. She convened the Doctors’ Day FitIndia Conclave supported by Union Health Minister Dr. Harsh Vardhan and held wellness dialogues with Shri Mohan Bhagwat.',
      image: 'assets/images/timeline-present-million-smiles.jpg',
      placeholderLabel: 'Preventive Healthcare Dialogue with Shri Mohan Bhagwat',
      caption: 'FitIndia and preventive healthcare discussion with RSS Chief Shri Mohan Bhagwat.',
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
        'On 7 April 2022, Dr. Dube launched the two-year Fit Maharashtra movement & Balloon Festival at the Gateway of India across 34 districts alongside state cabinet ministers. She also took the Fit India Conclave & White Balloon Peace Release to Kashmir with the Directorate of Health Services Kashmir, launched Amrit Dhara telemedicine for remote girl students in UP, led Assam Flood Relief, and counseled Indian students affected by the Ukraine conflict.',
      image: 'assets/images/timeline-2022-digi-health.jpg',
      placeholderLabel: 'Fit Maharashtra Gateway of India Stage Launch',
      caption: 'Government leaders and clinicians launching Fit Maharashtra across 34 districts on World Health Day.',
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
      subtitle: 'National Signature Campaign · Union Ministry Briefings',
      body:
        'Hosting the 6th Fit India Conclave at Vigyan Bhavan, New Delhi, Dr. Dube spearheaded a nationwide signature campaign for a central Prevention of Assault on Doctors Bill, engaging Union Ministers Dr. Mansukh Mandaviya and Shri Sarbananda Sonowal while authoring columns on AI in radiology and women’s diagnostics in national dailies.',
      image: 'assets/images/timeline-2023-vigyan-bhavan.jpg',
      placeholderLabel: 'Prevention of Doctors Assault Bill 2023 Campaign',
      caption: 'Physicians and delegates rallying behind the Prevention of Doctors’ Assault Bill in 2023.',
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
        'Mobilising 62+ medical bodies, 8,000+ institutions, and 100+ Members of Parliament via the MP Forum for Safety of Healthcare Professionals and #RedFlag Campaign (redflagcampaign.org), Dr. Dube’s advocacy drove 25–27+ parliamentary mentions and 4 Private Members’ Bills—alongside launching TARA Cancer AI, Nutrition 360, and Doctors for Democracy.',
      image: 'assets/images/timeline-2024-red-flag.jpg',
      placeholderLabel: '#RedFlag Healthcare Safety & Conclave Recognition',
      caption: 'Celebrating 10 years of national preventive health and healthcare-worker safety advocacy.',
      credit: 'MedscapeIndia / RedFlag Archive',
      tags: ['#RedFlag Campaign', 'MP Forum', 'TARA Cancer AI']
    },
    {
      id: 'fit-india-2026',
      year: '2026',
      startYear: 2026.2,
      dateLabel: '2026',
      era: 'leadership',
      shortTitle: 'National Charter & GRD 10',
      title: '9th Fit India Conclave, Assault Prevention Charter & GRD 10 Legacy',
      subtitle: 'Grant Thornton Bharat White Paper · Medical Sainik · 135 Countries',
      body:
        'At the 9th Fit India Conclave & FitIndia 2.0 launch (July 2026), MedscapeIndia and Grant Thornton Bharat unveiled a 52-page National Charter on the Prevention of Assault on Healthcare Professionals & Health Tribunal—endorsed by 58+ medical associations and aligned across 135 countries alongside the Medical Sainik framework—while GRD 10 honored achievers in traditional wrestling, education, medical research, journalism, and social service.',
      image: 'assets/images/timeline-2026-fit-india-2.jpg',
      placeholderLabel: 'National Healthcare Transformation Panel (2026)',
      caption: 'Prevent India, Screen India & Train India leadership panel on stage at the national conclave.',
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
      placeholderLabel: 'Executive Clinical Portrait',
      eyebrow: 'CURRICULUM VITAE & CLINICAL FOUNDATIONS',
      lead:
        'Dr. Sunita Dube is a Mumbai-based MD Radiologist, healthcare entrepreneur, and reformer connecting diagnostic medicine with preventive public health and international policy.',
      sections: [
        {
          heading: 'Academic Degrees & Clinical Training',
          text:
            'Qualifications span MBBS, MD (Radiology), DMRE, FRHS, FCCP, ADHA, PG.DND, and DCH. An alumna of KLE – J. N. Medical College and K. J. Somaiya Medical College, she trained across Bombay Hospital, Nair Hospital, and Sion Medical College with subspecialty focus in Women’s Imaging, Breast Imaging, Infertility, X-Ray, and CT.'
        },
        {
          heading: 'Governance & International Positions',
          text:
            'Serves as Founder & Chairperson of MedscapeIndia–AMET, Managing Director of Aryan Hospital & Dolphiin Healthcare LLP, Trustee of G. D. Degree College / Sewa Shram Inter College, President / General Secretary of the World Medical Commission (UK), Distinguished Member of the International Council of Jurists (UK), Chair of the IMC Health Committee, and President of KEDA—including chairing a healthcare session with the Hon’ble President of India’s delegation in Vietnam.'
        },
        {
          heading: 'Preventive Radiology Networks',
          text:
            'Founded Radiology MSI (connecting 6,000+ Indian radiologists on CT, MRI, and imaging advances) and Thursday Insight to translate complex diagnostics into clear preventive guidance for families.'
        }
      ],
      facts: [
        { label: 'Credentials', value: 'MBBS, MD (Radiology), DMRE, FRHS, FCCP, ADHA, PG.DND, DCH' },
        { label: 'Global Office', value: 'World Medical Commission (UK) · International Council of Jurists (UK)' },
        { label: 'Scale of Work', value: '1,000+ Camps · 2.5M+ CPR Trained · 135 Countries Aligned' },
        { label: 'Institutions', value: 'MedscapeIndia–AMET · Aryan Hospital · Dolphiin Healthcare LLP' }
      ]
    },
    {
      id: 'save-girl-child',
      title: 'Save the Girl Child & Women’s Health',
      scrimLabel: 'EXPLORE CAMPAIGN',
      image: 'assets/images/card-save-girl-child.jpg',
      placeholderLabel: 'Save the Girl Child Handprint Pledge Wall',
      eyebrow: 'ETHICAL MEDICINE · WOMEN’S CANCER CARE · STUDENT TELEMEDICINE',
      lead:
        'Placing diagnostic physicians and communities at the center of female dignity, cancer screening, and rural women’s healthcare access.',
      sections: [
        {
          heading: 'From Womb to Tomb & Mass Medical Pledge',
          text:
            'Active across 17 districts of Maharashtra, the campaign united radiologists, gynaecologists, cardiologists, and general practitioners against female foeticide while promoting lifelong girl-child education and the anthem “Betiyon Ka Jaikara” (by Sahil Sultanpuri & Shaan).'
        },
        {
          heading: 'TARA Cancer AI, Nutrition 360 & Million Smiles',
          text:
            'Pairs community breast cancer screening camps and sonomammography awareness with AI-enabled guidance (TARA Cancer AI), nutritional oncology support (Nutrition 360), and Million Smiles women’s empowerment programs.'
        },
        {
          heading: 'Amrit Dhara — Remote Girl Student Telemedicine',
          text:
            'Mobilises volunteer physicians, MBA student batches, and local pharmacy networks in Uttar Pradesh so college-going women in remote towns receive timely consultations and affordable medicines.'
        }
      ],
      facts: [
        { label: 'Footprint', value: '17 Districts of Maharashtra · Remote UP Colleges' },
        { label: 'Women’s Health', value: 'TARA Cancer AI · Nutrition 360 · Million Smiles' },
        { label: 'Moral Endorsements', value: 'Former President Pranab Mukherjee · Kailash Satyarthi' }
      ]
    },
    {
      id: 'medscape-awards',
      title: 'MedscapeIndia & National Awards',
      scrimLabel: 'VIEW ARCHIVE',
      image: 'assets/images/card-medscape-awards.jpg',
      placeholderLabel: 'MedscapeIndia National Awards Red Carpet',
      eyebrow: 'UNITE FOR CARE · 21 MEDICAL BODIES · CONCLAVE PLATFORM',
      lead:
        'Built under AMET to replace medical silos with cross-specialty fellowship, clinical accountability, and public recognition of unsung healers.',
      sections: [
        {
          heading: 'Socio-Scientific National Awards Platform',
          text:
            'Triggered by a 6,000-doctor survey, the annual MedscapeIndia Awards honor contributors across Allopathy, Dental, Homeopathy, Physiotherapy, Ayurveda, and Paramedical sciences alongside social reformers—welcoming encouragement from Drs. A.P.J. Abdul Kalam, Pranab Mukherjee, Ram Nath Kovind, His Holiness the Dalai Lama, and Dr. Harsh Vardhan.'
        },
        {
          heading: 'Publications, Patient Safety & Anthems',
          text:
            'Drives SMART DOC medico-legal workshops, the Doctors’ Legible Handwriting Campaign, World’s First Doctors’ Anthem (2014), MedscapeIndia Magazine, and annual White Papers published at the FitIndia Conclave.'
        }
      ],
      facts: [
        { label: 'Coalition', value: '21 Medical Bodies (Allopathy, AYUSH, Dental & Paramedical)' },
        { label: 'Flagship Initiatives', value: 'National Awards · SMART DOC · Doctors’ Anthem · White Papers' },
        { label: 'Official Portals', value: 'medscapeindia.com · awards.medscapeindia.com' }
      ]
    },
    {
      id: 'aryan-hospital',
      title: 'Aryan Hospital, AMET & GRD 10',
      scrimLabel: 'EXPLORE INSTITUTIONS',
      image: 'assets/images/card-aryan-hospital.jpg',
      placeholderLabel: 'Aryan Hospital Ward & Clinical Care',
      eyebrow: 'COMMUNITY MEDICINE · DISASTER RELIEF · FAMILY PHILANTHROPY',
      lead:
        'Permanent community infrastructure combining affordable neighborhood hospital care with grassroots charitable trusts and intergenerational mentorship.',
      sections: [
        {
          heading: 'Aryan Hospital, Anokhee Pahal & HIV Go Away',
          text:
            'Aryan Hospital (Kurla East) delivers ethical diagnostics, emergency, and maternity care—including safely delivering triplets during COVID-19 lockdown. Beyond hospital walls, Anokhee Pahal slum clinics and the NACO-acknowledged HIV Go Away movement have powered over 1,000 free health camps.'
        },
        {
          heading: 'Fight Corona & Assam Flood Relief',
          text:
            'Separate from physician networking under We Doctors, Fight Corona organized GiveIndia fundraising, lockdown food rations for stranded Mumbai workers, and emergency medical supplies during the Assam floods.'
        },
        {
          heading: 'GRD 10 — Legacy of Shri Ghanshyam Raj Narayan Dube',
          text:
            'Established under AMET in memory of Dr. Dube’s father (“10 Achievers · 1 Legacy · Infinite Possibilities”), GRD 10 awards excellence across traditional wrestling (akhada culture), education, medical research, journalism, and social service while funding girl-child schooling and cancer patient aid.'
        }
      ],
      facts: [
        { label: 'Clinical Hub', value: 'Aryan Hospital & Medical Centre (Kurla East, Mumbai)' },
        { label: 'Outreach Scale', value: '1,000+ Health Camps · Fight Corona Food Relief · Assam Floods' },
        { label: 'Heritage Trust', value: 'AMET (Est. 2006–2007) · GRD 10 National Awards & GRD Circle' }
      ]
    },
    {
      id: 'fit-india',
      title: 'Fit India, Bharat Lifesaver & We Doctors',
      scrimLabel: 'READ INITIATIVES',
      image: 'assets/images/card-fit-india.jpg',
      placeholderLabel: 'Fit India Student & Community Rally',
      eyebrow: 'PREVENTIVE WELLNESS · 25 LAKH+ CPR TRAINED · TELE-HEALTH',
      lead:
        'Turning everyday citizens into first responders while deploying state-wide fitness drives and emergency Tele-ICU care across India.',
      sections: [
        {
          heading: 'Bharat Lifesaver Mission & Green India',
          text:
            'Since 2014, Train-the-Trainer CPR programs have trained over 25 lakh (2.5 million+) citizens toward a goal of raising India’s CPR literacy from ~2% to 25% by 2030—paired with FitIndia On Wheels, the Fit India Cricket League, 400–500 sapling drives near Ayodhya, and Indian Army / Territorial Army sessions.'
        },
        {
          heading: 'Fit Maharashtra, Fit Kashmir & Fit Uttarakhand',
          text:
            'Executed two-year statewide Fit Maharashtra campaigns (34 districts), peace and cancer outreach in Kashmir with regional health authorities, and high-altitude medical aid across Gangotri, Yamunotri, Kedarnath, and Badrinath.'
        },
        {
          heading: 'We Doctors, Bhiwandi Tele-ICU & Statue of Immunity',
          text:
            'Connected specialists across 17 states during COVID-19, launched Maharashtra’s first tech-backed Tele-ICU at Bhiwandi Hospital, introduced the We Doctors Digi Health Card, and championed a COVID War Memorial and Statue of Immunity research center.'
        }
      ],
      facts: [
        { label: 'CPR Target', value: '25 Lakh+ Trained Since 2014 · 25% Literacy Goal by 2030' },
        { label: 'Regional Drives', value: 'Maharashtra (34 Districts) · Kashmir · Uttarakhand · Rajasthan' },
        { label: 'Digital Care', value: 'We Doctors (17 States) · Bhiwandi Tele-ICU · Digi Health Card' }
      ]
    },
    {
      id: 'honors-press',
      title: 'Honors, #RedFlag Law & Press',
      scrimLabel: 'VIEW RECOGNITIONS',
      image: 'assets/images/card-honors-press.jpg',
      placeholderLabel: 'Institutional Recognition Presentation',
      eyebrow: 'NATIONAL SAFETY CHARTER · 100+ MPS · GLOBAL ACCOLADES',
      lead:
        'Championing central legal protection for healthcare workers alongside two decades of state, national, and international honors.',
      sections: [
        {
          heading: '#RedFlag Campaign, MP Forum & July 2026 National Charter',
          text:
            'Operating redflagcampaign.org and the MP Forum for Safety of Healthcare Professionals with 62+ medical bodies, 8,000+ institutions, and 100+ MPs, her advocacy earned 25–27+ Parliamentary mentions and 4 Private Members’ Bills—culminating in the 52-page Grant Thornton Bharat × MedscapeIndia National Charter & Medical Sainik framework aligned across 135 countries.'
        },
        {
          heading: 'Honors, Committees & Media Commentary',
          text:
            'Recognized among the Top 10 Healthcare Reformers in India; recipient of the World Women Leadership Award (Paris), Nari Shakti Governor Award, Rashtriya Gaurav Samman, Karamveer Puraskar, Dr. Babasaheb Ambedkar Corona Warrior Award, Sarojini Naidu National Award, Great Indian Women Award (GIWA), Global Peace Ambassador, Maharashtra Gaurav (2009), and Uttar Pradesh Ratna (2008). Active across IRIA, IMA, AMC, CII, IMC, and Maharashtra Government panels, with features in Times of India, Hindustan Times, Indian Express, Express Healthcare, Deccan Herald, ANI, and Femina.'
        }
      ],
      facts: [
        { label: 'Safety Coalition', value: '62+ Medical Bodies · 8,000+ Institutions · 100+ MPs · 25+ Parl. Mentions' },
        { label: 'Key Accolades', value: 'World Women Leadership (Paris) · Nari Shakti · Karmveer Puraskar' },
        { label: 'National Charter', value: 'Grant Thornton Bharat White Paper (July 2026) · 135 Countries' },
        { label: 'Advisory Bodies', value: 'IRIA · IMA · AMC · CII · IMC · Govt. of Maharashtra' }
      ]
    }
  ],

  mosaic: [
    {
      id: 'm1',
      featured: true,
      tone: 'emerald',
      title: 'Greeting Former President Dr. A.P.J. Abdul Kalam',
      year: '2016',
      category: 'Dignitary Archive',
      excerpt:
        'Mentored by Former President Dr. A.P.J. Abdul Kalam—inspiring the Bharat Lifesaver CPR mission and youth preventive health drives.',
      image: 'assets/images/timeline-2016-fit-india-cpr.jpg',
      placeholderLabel: 'With Former President Dr. A.P.J. Abdul Kalam (2×2 Feature)'
    },
    {
      id: 'm2',
      featured: false,
      tone: 'saffron',
      title: 'Save the Girl Child Handprint Wall',
      year: 'Advocacy Art',
      category: 'Social Reform',
      excerpt:
        'Children adding colorful handprints to Dr. Dube’s Save the Girl Child pledge wall in Mumbai.',
      image: 'assets/images/mosaic-02.jpg',
      placeholderLabel: 'Save the Girl Child Handprint Art'
    },
    {
      id: 'm3',
      featured: false,
      tone: 'obsidian',
      title: 'Fit India Cricket League — Organ Donation Drive',
      year: '2012 Onward',
      category: 'Sports & Health',
      excerpt:
        'Physicians taking the field in uniform to promote active lifestyles and national organ-donation awareness.',
      image: 'assets/images/mosaic-03.jpg',
      placeholderLabel: 'Fit India Cricket League Physicians Team'
    },
    {
      id: 'm4',
      featured: false,
      tone: 'indigo',
      title: 'Le Meridien New Delhi — Doctors’ Day CPR',
      year: 'New Delhi',
      category: 'Bharat Lifesaver',
      excerpt:
        'Demonstrating hands-on cardiopulmonary resuscitation techniques to civic guests on National Doctors’ Day.',
      image: 'assets/images/mosaic-04.jpg',
      placeholderLabel: 'Le Meridien New Delhi CPR Session'
    },
    {
      id: 'm5',
      featured: false,
      tone: 'emerald',
      title: 'Fight Corona — Lockdown Food & Ration Packing',
      year: '2020',
      category: 'Humanitarian Relief',
      excerpt:
        'Volunteers preparing cooked meals and emergency ration kits for stranded workers across Mumbai during lockdown.',
      image: 'assets/images/mosaic-05.jpg',
      placeholderLabel: 'Lockdown Food & Ration Relief'
    },
    {
      id: 'm6',
      featured: false,
      tone: 'saffron',
      title: 'Aryan Hospital — Lockdown Twin & Triplet Deliveries',
      year: 'COVID-19 Care',
      category: 'Aryan Hospital',
      excerpt:
        'Maintaining round-the-clock obstetrics and emergency surgical care safely throughout the pandemic.',
      image: 'assets/images/mosaic-06.jpg',
      placeholderLabel: 'Aryan Hospital COVID Maternity Care'
    },
    {
      id: 'm7',
      featured: true,
      tone: 'indigo',
      title: 'Wellness Mission 2030 — Stage Life-Support Workshop',
      year: 'Conclave',
      category: 'Emergency Readiness',
      excerpt:
        'Uniting senior medical faculties onstage for nationwide bystander CPR literacy and preventive health pledges.',
      image: 'assets/images/mosaic-07.jpg',
      placeholderLabel: 'Wellness Mission 2030 CPR Stage (2×2 Feature)'
    },
    {
      id: 'm8',
      featured: false,
      tone: 'obsidian',
      title: 'Fit Uttarakhand — Mountain Medical Camp',
      year: 'Himalayas',
      category: 'High-Altitude Aid',
      excerpt:
        'Dr. Dube consulting elderly mountain residents during mobile relief camps across Gangotri, Harshil, and Joshimath.',
      image: 'assets/images/mosaic-08.jpg',
      placeholderLabel: 'Fit Uttarakhand High-Altitude Consultation'
    },
    {
      id: 'm9',
      featured: false,
      tone: 'emerald',
      title: 'Anokhee Pahal — Girl Student Health Camp',
      year: 'Community',
      category: 'AMET Outreach',
      excerpt:
        'Hosting schoolgirls for preventive health talks, hygiene kits, and holistic wellness counseling.',
      image: 'assets/images/mosaic-09.jpg',
      placeholderLabel: 'Anokhee Pahal Schoolgirl Camp'
    },
    {
      id: 'm10',
      featured: false,
      tone: 'saffron',
      title: 'Audience with His Holiness the Dalai Lama',
      year: 'Global Peace',
      category: 'Dignitary Archive',
      excerpt:
        'Exchanging views on compassionate humanitarian service, peace, and ethical healing with His Holiness the Dalai Lama.',
      image: 'assets/images/mosaic-10.jpg',
      placeholderLabel: 'With His Holiness the Dalai Lama'
    },
    {
      id: 'm11',
      featured: false,
      tone: 'obsidian',
      title: 'HIV Go Away — Red Ribbon Solidarity Chain',
      year: 'Awareness Walk',
      category: 'Public Health',
      excerpt:
        'Clinicians and youth ambassadors raising red ribbons together against HIV stigma and misinformation.',
      image: 'assets/images/mosaic-11.jpg',
      placeholderLabel: 'HIV Go Away Solidarity Chain'
    },
    {
      id: 'm12',
      featured: false,
      tone: 'indigo',
      title: 'Walking for Cancer Patients Aid — Million Smiles',
      year: 'Oncology Aid',
      category: 'Women’s Health',
      excerpt:
        'Advocating breast cancer survival care and financial support on stage alongside TARA Cancer AI.',
      image: 'assets/images/mosaic-12.jpg',
      placeholderLabel: 'Walking for Cancer Patients Aid'
    },
    {
      id: 'm13',
      featured: false,
      tone: 'saffron',
      title: 'With Indian Army & Territorial Army in Rajasthan',
      year: 'Jaisalmer',
      category: 'Defence & Fit India',
      excerpt:
        'Leading preventive fitness and field medical coordination alongside armed forces personnel in western Rajasthan.',
      image: 'assets/images/mosaic-13.jpg',
      placeholderLabel: 'Fit India with Indian Army'
    },
    {
      id: 'm14',
      featured: false,
      tone: 'emerald',
      title: 'Submitting We Doctors Dossier to Union Health Minister',
      year: 'New Delhi',
      category: 'Policy Advocacy',
      excerpt:
        'Presenting frontline physician findings and central safety proposals to Union Health Minister Dr. Harsh Vardhan.',
      image: 'assets/images/mosaic-14.jpg',
      placeholderLabel: 'With Union Health Minister Dr. Harsh Vardhan'
    },
    {
      id: 'm15',
      featured: false,
      tone: 'indigo',
      title: 'Release of the World’s First Doctors’ Anthem',
      year: '2014',
      category: 'Cultural Tribute',
      excerpt:
        'Unveiling the commemorative musical tribute celebrating physicians across India under MedscapeIndia.',
      image: 'assets/images/mosaic-15.jpg',
      placeholderLabel: 'Doctors Anthem Launch'
    },
    {
      id: 'm16',
      featured: false,
      tone: 'obsidian',
      title: 'Live Audience CPR Training Demonstration',
      year: 'Train India',
      category: 'Preventive Health',
      excerpt:
        'Teaching rhythmic chest compressions directly from the conclave stage so every citizen can save a life.',
      image: 'assets/images/mosaic-16.jpg',
      placeholderLabel: 'Live Audience CPR Demonstration'
    },
    {
      id: 'm17',
      featured: false,
      tone: 'emerald',
      title: 'Fit Maharashtra Launch — Gateway of India',
      year: '7 Apr 2022',
      category: 'Statewide Wellness',
      excerpt:
        'World Health Day balloon release at Mumbai’s Gateway of India inspiring preventive fitness across 34 districts.',
      image: 'assets/images/mosaic-01.jpg',
      placeholderLabel: 'Fit Maharashtra Gateway of India Gatherings'
    },
    {
      id: 'm18',
      featured: false,
      tone: 'saffron',
      title: 'Assam Flood Relief Coordination',
      year: 'Disaster Aid',
      category: 'Humanitarian Relief',
      excerpt:
        'Coordinating emergency medicines, relief packets, and volunteer medical support for flood-affected families in Assam.',
      image: 'assets/images/mosaic-17.jpg',
      placeholderLabel: 'Assam Flood Relief Coordination'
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
      id: 'fit-india-conclave',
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
      id: 'fit-regional',
      name: 'Fit Maharashtra · Kashmir · UKD',
      sub: '34 Districts & Mountain Aid',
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
      name: 'TARA Cancer AI & Amrit Dhara',
      sub: 'Early Detection · Student Care',
      icon: 'ribbon',
      dossierId: 'save-girl-child',
      logoImage: ''
    },
    {
      id: 'radiology-msi',
      name: 'Radiology MSI · Thu. Insight',
      sub: '6,000+ Radiologists Network',
      icon: 'compass',
      dossierId: 'biography',
      logoImage: ''
    },
    {
      id: 'grd-10',
      name: 'GRD 10 · HIV Go Away',
      sub: 'Legacy Awards & Public Health',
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
          'medscapeindia.com · awards.medscapeindia.com · redflagcampaign.org · aryanhospitals.com · Instagram (@drsunitadube_official & @redflag_platform) · LinkedIn (/in/drsunitadube) · X (@SunitaDube & @MedscapeIndia) · Facebook (Dr.sunita.dube.31).'
      },
      {
        heading: 'Archive Media Record',
        text:
          'Verified primary records accompanied by 47 unique, un-duplicated archival photographs across the hero portrait, 15 timeline milestones, 6 dossiers, 16 mosaic tiles, and 8 press/social highlights.'
      }
    ],
    facts: [
      { label: 'Mumbai Office', value: '1102, Sri Krishna Complex, Andheri (West), Mumbai 400053' },
      { label: 'Telephone', value: '+91 - (022) 26740000' },
      { label: 'Instagram & LinkedIn', value: '@drsunitadube_official · /in/drsunitadube' },
      { label: 'Official Portals', value: 'medscapeindia.com · redflagcampaign.org · aryanhospitals.com' }
    ]
  },

  socialPosts: [
    {
      id: 'sp-1',
      platform: 'instagram',
      author: 'Dr. Sunita Dube',
      handle: '@drsunitadube_official · Bharat Lifesaver',
      date: '25 Lakh+ Trained',
      timestamp: '2026-12-10T10:00:00Z',
      caption:
        'Students and volunteers taking the Fit India CPR pledge together—raising emergency literacy from 2% to 25% by 2030.',
      image: 'assets/images/social-04.jpg',
      url: 'https://www.instagram.com/drsunitadube_official/',
      ctaLabel: 'View on Instagram ↗'
    },
    {
      id: 'sp-2',
      platform: 'linkedin',
      author: 'Dr. Sunita Dube',
      handle: '/in/drsunitadube · Union Ministry Consultation',
      date: 'Policy Leadership',
      timestamp: '2026-11-28T09:30:00Z',
      caption:
        'Policy consultations in New Delhi advancing Tele-ICU access, preventive screening, and a uniform Central Law for healthcare-worker safety.',
      image: 'assets/images/social-01.jpg',
      url: 'https://www.linkedin.com/posts/drsunitadube_publichealth-publicpolicy-health-activity-7042829476686106624-NmFx',
      ctaLabel: 'View on LinkedIn ↗'
    },
    {
      id: 'sp-3',
      platform: 'press',
      author: 'The Times of India',
      handle: 'Fit Maharashtra · 34 Districts',
      date: 'Press Coverage',
      timestamp: '2026-11-20T14:15:00Z',
      caption:
        'Times of India coverage of the World Health Day Fit Maharashtra Balloon Festival at Gateway of India with Maharashtra cabinet ministers.',
      image: 'assets/images/social-02.jpg',
      url: 'https://timesofindia.indiatimes.com/entertainment/events/mumbai/aditya-thackeray-rajesh-tope-ajit-pawar-launch-fit-maharashtra-balloon-festival-on-world-health-day/articleshow/90702412.cms',
      ctaLabel: 'Read on Times of India ↗'
    },
    {
      id: 'sp-4',
      platform: 'press',
      author: 'Hindustan Times',
      handle: 'Breast Cancer Early Detection · TARA AI',
      date: 'Health Column',
      timestamp: '2026-11-12T08:00:00Z',
      caption:
        'Dr. Sunita Dube outlines why timely mammograms, self-exams, and TARA Cancer AI awareness transform breast cancer survival rates.',
      image: 'assets/images/social-05.jpg',
      url: 'https://www.hindustantimes.com/lifestyle/health/expert-on-how-to-manage-breast-cancer-prevention-tips-to-keep-it-away-101671762969048.html',
      ctaLabel: 'Read on Hindustan Times ↗'
    },
    {
      id: 'sp-5',
      platform: 'press',
      author: 'Express Healthcare',
      handle: 'Diagnostics for Women’s Health',
      date: 'Published Interview',
      timestamp: '2026-11-04T11:20:00Z',
      caption:
        'Examining how preventive imaging and rural tele-health initiatives close critical diagnostic gaps for Indian women.',
      image: 'assets/images/social-06.jpg',
      url: 'https://www.expresshealthcare.in/news/diagnostics-for-womens-health-coming-of-age/438383/',
      ctaLabel: 'Read on Express Healthcare ↗'
    },
    {
      id: 'sp-6',
      platform: 'press',
      author: 'ANI News',
      handle: 'We Doctors Digi Health Card',
      date: 'National Report',
      timestamp: '2026-10-28T08:45:00Z',
      caption:
        'ANI report on Dr. Sunita Dube introducing the We Doctors Digi Health Card alongside 5,000+ physicians for connected emergency care.',
      image: 'assets/images/social-07.jpg',
      url: 'https://www.aninews.in/news/business/dr-sunita-dube-introduces-we-doctors-digi-health-card20200814141711/',
      ctaLabel: 'Read on ANI News ↗'
    },
    {
      id: 'sp-7',
      platform: 'facebook',
      author: 'Dr. Sunita Dube',
      handle: 'Dr.sunita.dube.31 · Anokhee Pahal',
      date: 'Community Drive',
      timestamp: '2026-10-20T16:00:00Z',
      caption:
        'Doctors and community volunteers uniting on the ground for preventive screenings, sanitation awareness, and maternal support.',
      image: 'assets/images/social-03.jpg',
      url: 'https://www.facebook.com/Dr.sunita.dube.31',
      ctaLabel: 'View on Facebook ↗'
    },
    {
      id: 'sp-8',
      platform: 'linkedin',
      author: 'Dr. Sunita Dube',
      handle: '/in/drsunitadube · Wellness Mission 2030',
      date: 'Leadership Dialogue',
      timestamp: '2026-10-12T12:00:00Z',
      caption:
        'Collaborative policy discussions shaping Wellness Mission 2030, rural student telemedicine under Amrit Dhara, and safe clinical workplaces.',
      image: 'assets/images/social-08.jpg',
      url: 'https://www.linkedin.com/in/drsunitadube/',
      ctaLabel: 'View on LinkedIn ↗'
    }
  ],

  pressArchive: [
    {
      id: 'pr-01',
      year: '2026',
      date: '3 Jan 2026',
      publication: 'A Journalist Reveals',
      title: 'Bringing Medical Practitioners Together for Human Good — Dr. Sunita Dube',
      topic: 'profiles',
      url: 'https://ajournalistreveals.com/bringing-medical-practitioners-together-for-human-good-dr-sunita-dube/'
    },
    {
      id: 'pr-02',
      year: '2025',
      date: '12 Feb 2025',
      publication: 'Business Standard',
      title: 'India’s Medical Tourism Poised for Expansion with Relaxed Visa Rules',
      topic: 'policy',
      url: 'https://www.business-standard.com/industry/news/india-s-medical-tourism-poised-for-expansion-with-relaxed-visa-rules-125020200488_1.html'
    },
    {
      id: 'pr-03',
      year: '2025',
      date: '1 Feb 2025',
      publication: 'The Week',
      title: 'Union Budget 2025: Key Takeaways for the Health Sector — Experts’ Views',
      topic: 'policy',
      url: 'https://www.theweek.in/news/health/2025/02/01/union-budget-2025-key-takeaways-for-health-sector-experts-views.amp.html'
    },
    {
      id: 'pr-04',
      year: '2025',
      date: 'Feb 2025',
      publication: 'Mid-Day',
      title: 'Budget 2025: Experts Welcome Customs Duty Exemption on Life-Saving Drugs & Daycare Cancer Centres',
      topic: 'policy',
      url: 'https://www.mid-day.com/news/india-news/article/budget-2025-experts-welcome-exemption-of-basic-customs-duty-on-life-saving-drugs-plans-for-daycare-cancer-centres-23476263'
    },
    {
      id: 'pr-05',
      year: '2025',
      date: '31 Jan 2025',
      publication: 'Mid-Day',
      title: 'Budget 2025: Experts Urge Government to Focus on Tech-Driven Healthcare & Insurance Expansion',
      topic: 'policy',
      url: 'https://www.mid-day.com/mumbai/mumbai-news/article/budget-2025-experts-urge-govt-to-focus-on-tech-driven-healthcare-sector-insurance-expansion-23475740'
    },
    {
      id: 'pr-06',
      year: '2024',
      date: '8 Mar 2024',
      publication: 'BollywoodKiBaten',
      title: 'Dr. Sunita Dube: A Beacon of Leadership for Women in Indian Healthcare',
      topic: 'profiles',
      url: 'https://www.bollywoodkibaten.in/tech/dr-sunita-dube-a-beacon-of-leadership-for-women-in-indian-healthcare/47683/'
    },
    {
      id: 'pr-07',
      year: '2024',
      date: '3 Feb 2024',
      publication: 'News9 Live',
      title: 'Health for All: Bridging the Gap Between Rural and Urban Areas to Ensure Quality Care',
      topic: 'policy',
      url: 'https://www.news9live.com/health/health-conditions/health-for-all-bridging-the-gap-between-rural-and-urban-areas-to-ensure-quality-2427480'
    },
    {
      id: 'pr-08',
      year: '2024',
      date: '2024',
      publication: 'Healthcare Radius',
      title: '30 Lakh Doctors Demand Safety for Healthcare Workers (#RedFlag & Central Law)',
      topic: 'safety',
      url: 'https://www.healthcareradius.in/awareness-and-promotion/30-lakh-doctors-demand-safety-for-healthcare-workers'
    },
    {
      id: 'pr-09',
      year: '2024',
      date: '2024',
      publication: 'Dilli Patrika',
      title: 'MedscapeIndia Pushes Forward Healthcare Protection Bill Discussion',
      topic: 'safety',
      url: 'https://www.dillipatrika.com/medscapeindia-govt-move-discussion-on-healthcare-protection-bill-govt-reiterates-medscapeindias-doctors-bill/'
    },
    {
      id: 'pr-10',
      year: '2024',
      date: '2024',
      publication: 'Asar News',
      title: 'MedscapeIndia Driving India’s National Movement for Healthcare Safety Under Dr. Sunita Dube',
      topic: 'safety',
      url: 'https://asarnews.com/medscapeindia-driving-indias-national-movement-for-healthcare-safety-under-the-visionary-leadership-of-dr-sunita-dube/'
    },
    {
      id: 'pr-11',
      year: '2023',
      date: '5 Jul 2023',
      publication: 'The Indian Practitioner',
      title: '“I Want to Empower Women Radiologists and Raise Awareness About Preventive Radiology” — Dr. Sunita Dube',
      topic: 'womens-health',
      url: 'https://theindianpractitioner.com/i-want-to-empower-women-radiologists-and-raise-awareness-about-preventive-radiology-dr-sunita-dube/'
    },
    {
      id: 'pr-12',
      year: '2023',
      date: '5 Jul 2023',
      publication: 'The Week (PTI Wire)',
      title: 'Health Experts & Political Leaders Pitch for Increased Fitness Awareness at 6th Fit India Conclave',
      topic: 'fit-india',
      url: 'https://www.theweek.in/wire-updates/national/2023/07/05/des58-health-experts-fitness.html'
    },
    {
      id: 'pr-13',
      year: '2023',
      date: '5 Jul 2023',
      publication: 'The Print (PTI Wire)',
      title: 'Experts, Political Leaders Pitch for Increased Awareness on Health and Fitness at Vigyan Bhavan',
      topic: 'fit-india',
      url: 'https://theprint.in/india/experts-political-leaders-pitch-for-increased-awareness-on-health-and-fitness/1656459/'
    },
    {
      id: 'pr-14',
      year: '2023',
      date: '9 Apr 2023',
      publication: 'The Indian Express',
      title: 'World Health Day 2023: Everyday Mistakes, Health Risks & Healthy Habits',
      topic: 'fit-india',
      url: 'https://indianexpress.com/article/lifestyle/health/world-health-day-2023-everyday-mistakes-health-risks-healthy-habits-8543983/'
    },
    {
      id: 'pr-15',
      year: '2023',
      date: '9 Apr 2023',
      publication: 'Hindustan Times',
      title: '6 Health Problems That Women Should Watch Out For in 2023 and Tips to Prevent Them',
      topic: 'womens-health',
      url: 'https://www.hindustantimes.com/lifestyle/health/6-health-problems-that-women-should-watch-out-for-in-2023-tips-to-prevent-them-101681026912350.html'
    },
    {
      id: 'pr-16',
      year: '2023',
      date: '6 Apr 2023',
      publication: 'TheHealthSite',
      title: 'Role of Radiology in the Diagnosis and Treatment of Infertility',
      topic: 'womens-health',
      url: 'https://www.thehealthsite.com/pregnancy/infertility/role-of-radiology-in-diagnosis-and-treatment-of-infertility-967962'
    },
    {
      id: 'pr-17',
      year: '2023',
      date: '8 Mar 2023',
      publication: 'Express Healthcare',
      title: 'Diagnostics for Women’s Health Coming of Age',
      topic: 'womens-health',
      url: 'https://www.expresshealthcare.in/news/diagnostics-for-womens-health-coming-of-age/438383/'
    },
    {
      id: 'pr-18',
      year: '2023',
      date: '7 Feb 2023',
      publication: 'Times of India (VOICES)',
      title: 'AI in Radiology — Author Column by Dr. Sunita Dube',
      topic: 'womens-health',
      url: 'https://timesofindia.indiatimes.com/blogs/voices/ai-in-radiology/'
    },
    {
      id: 'pr-19',
      year: '2023',
      date: '2 Feb 2023',
      publication: 'TheHealthSite',
      title: 'Health Budget 2023: Analysis of Provisions for Women’s Healthcare',
      topic: 'policy',
      url: 'https://www.thehealthsite.com/news/health-budget-2023-theres-nothing-much-for-womens-healthcare-950079/'
    },
    {
      id: 'pr-20',
      year: '2023',
      date: '29 Jan 2023',
      publication: 'Hindustan Times',
      title: 'Cervical Cancer: Causes, Risk Factors, Symptoms, Diagnosis & Prevention Tips',
      topic: 'womens-health',
      url: 'https://www.hindustantimes.com/lifestyle/health/cervical-cancer-causes-risk-factors-symptoms-diagnosis-prevention-tips-101675005161299.html'
    },
    {
      id: 'pr-21',
      year: '2023',
      date: '26 Jan 2023',
      publication: 'Modern MediHealth',
      title: 'Pre-Budget Healthcare Expectations 2023',
      topic: 'policy',
      url: 'https://modernmedihealth.com/pre-budget-expectations-2023/'
    },
    {
      id: 'pr-22',
      year: '2023',
      date: 'Jan 2023',
      publication: 'ET Healthworld',
      title: 'Union Budget 2023–24: Will Communicable Diseases Be One of the Focal Points?',
      topic: 'policy',
      url: 'https://health.economictimes.indiatimes.com/news/industry/union-budget-2023-24-will-communicable-diseases-be-one-of-the-focal-points/97316327'
    },
    {
      id: 'pr-23',
      year: '2023',
      date: '18 Jan 2023',
      publication: 'ABP Live Marathi',
      title: 'What Is Sonomammography, Who Requires It, and What Are Its Benefits?',
      topic: 'womens-health',
      url: 'https://marathi.abplive.com/lifestyle/health/health-news-what-is-sonomammography-who-requires-it-how-it-is-done-what-are-the-benefits-of-sonomammography-1142543'
    },
    {
      id: 'pr-24',
      year: '2023',
      date: '17 Jan 2023',
      publication: 'Maharashtra Times',
      title: 'Sonomammography Test for Breast Cancer Screening — Expert Advice',
      topic: 'womens-health',
      url: 'https://maharashtratimes.com/lifestyle-news/health-news/sonomammography-test-for-breast-cancer-experts-advice/articleshow/97048625.cms?story=5'
    },
    {
      id: 'pr-25',
      year: '2023',
      date: 'Jan 2023',
      publication: 'Health Shots',
      title: 'New Year Wellness: 5 Reasons Why Health Resolutions Fail',
      topic: 'fit-india',
      url: 'https://www.healthshots.com/mind/mental-health/new-year-2023-5-reasons-why-resolutions-fail/'
    },
    {
      id: 'pr-26',
      year: '2023',
      date: '2023',
      publication: 'Medium Profile',
      title: 'Top 10 Famous Indian Doctors Who Revolutionized Healthcare',
      topic: 'profiles',
      url: 'https://medium.com/@thetrendztracker/2023-the-top-10-most-well-known-famous-indian-doctors-who-revolutionized-healthcare-bb2aefe99be5'
    },
    {
      id: 'pr-27',
      year: '2022',
      date: '23 Dec 2022',
      publication: 'Hindustan Times',
      title: 'Expert on How to Manage Breast Cancer & Prevention Tips to Keep It Away',
      topic: 'womens-health',
      url: 'https://www.hindustantimes.com/lifestyle/health/expert-on-how-to-manage-breast-cancer-prevention-tips-to-keep-it-away-101671762969048.html'
    },
    {
      id: 'pr-28',
      year: '2022',
      date: '22 Dec 2022',
      publication: 'Femina',
      title: 'Pregnancy Guide: Get a Healthy Start with Pre-Neonatal Screenings',
      topic: 'womens-health',
      url: 'https://www.femina.in/wellness/health/pregnancy-guide-get-a-healthy-start-with-these-pre-neonatal-screenings-250771.html'
    },
    {
      id: 'pr-29',
      year: '2022',
      date: '21 Dec 2022',
      publication: 'Express Healthcare',
      title: 'Budget 2023: What Does the Healthcare Industry Want? — Dr. Sunita Dube',
      topic: 'policy',
      url: 'https://www.expresshealthcare.in/budget-2023/budget-2023-what-does-the-industry-want/437382/'
    },
    {
      id: 'pr-30',
      year: '2022',
      date: '7 Apr 2022',
      publication: 'The Times of India',
      title: 'Aditya Thackeray, Rajesh Tope & Ajit Pawar Launch Fit Maharashtra Balloon Festival on World Health Day',
      topic: 'fit-india',
      url: 'https://timesofindia.indiatimes.com/entertainment/events/mumbai/aditya-thackeray-rajesh-tope-ajit-pawar-launch-fit-maharashtra-balloon-festival-on-world-health-day/articleshow/90702412.cms'
    },
    {
      id: 'pr-31',
      year: '2022',
      date: '7 Apr 2022',
      publication: 'Bombay Times',
      title: 'Fit Maharashtra Balloon Festival Marks World Health Day at Gateway of India',
      topic: 'fit-india',
      url: 'https://www.bombaytimes.com/events/aditya-thackeray-rajesh-tope-ajit-pawar-launch-fit-maharashtra-balloon-festival-on-world-health-day/articleshow/90702794.cms'
    },
    {
      id: 'pr-32',
      year: '2022',
      date: '7 Apr 2022',
      publication: 'The Statesman',
      title: 'Balloon Festival Launched to Commemorate Fit Maharashtra Campaign',
      topic: 'fit-india',
      url: 'https://www.thestatesman.com/india/balloon-festival-launched-commemorate-fit-maharashtra-campaign-1503058179.html'
    },
    {
      id: 'pr-33',
      year: '2022',
      date: '7 Apr 2022',
      publication: 'Mumbai Live',
      title: 'Health Minister Rajesh Tope Promotes Fit Maharashtra on World Health Day',
      topic: 'fit-india',
      url: 'https://www.mumbailive.com/en/health/rajesh-tope-to-promote-for-fit-maharashtra-on-world-health-day-72607'
    },
    {
      id: 'pr-34',
      year: '2022',
      date: '7 Apr 2022',
      publication: 'Social News XYZ',
      title: 'MedscapeIndia & Maharashtra Health Ministries’ Balloon Festival for Fit Maharashtra',
      topic: 'fit-india',
      url: 'https://www.socialnews.xyz/2022/04/07/medscapeindia-and-maharashtra-health-ministries-balloon-festival-has-been-a-remarkable-one-for-fit-maharashtra/amp/'
    },
    {
      id: 'pr-35',
      year: '2022',
      date: '6 Apr 2022',
      publication: 'SBJ News',
      title: 'MedscapeIndia Fit Maharashtra Balloon Festival Coverage on World Health Day',
      topic: 'fit-india',
      url: 'https://sbjnews.com/2022/04/06/medescape-india-fit-maharashtra-balloon-festival-on-world-health-day/'
    },
    {
      id: 'pr-36',
      year: '2022',
      date: '8 Mar 2022',
      publication: 'E-Times (TOI)',
      title: 'International Women’s Day: Doctors Share Inspiring Mantras & Stress Coping Strategies',
      topic: 'profiles',
      url: 'https://timesofindia.indiatimes.com/life-style/spotlight/international-womens-day-doctors-share-their-inspiring-mantras-and-how-they-cope-with-stress/articleshow/90062268.cms'
    },
    {
      id: 'pr-37',
      year: '2022',
      date: '2022',
      publication: 'City Women Magazine',
      title: 'Save the Girl Child Pledge Spearheaded by Dr. Sunita Dube',
      topic: 'womens-health',
      url: 'https://citywomenmagazine.com/english/save-the-girl-child-pledge-spearheaded-by-dr-sunita-dube/'
    },
    {
      id: 'pr-38',
      year: '2022',
      date: '2022',
      publication: 'Femina',
      title: 'Pregnancy Diet & Maternal Health Guidance — Expert Commentary',
      topic: 'womens-health',
      url: 'https://m.femina.in/relationships/parenting/pregnancy-diet-chart-165681.amp'
    },
    {
      id: 'pr-39',
      year: '2021',
      date: 'Jul 2021',
      publication: 'Hindustan Times',
      title: 'Doctors’ Day Declared as Immunity Day Amid Coronavirus Pandemic',
      topic: 'covid',
      url: 'https://www.hindustantimes.com/lifestyle/health/doctors-day-declared-as-immunity-day-amid-coronavirus-pandemic-101625122861144.html'
    },
    {
      id: 'pr-40',
      year: '2021',
      date: '13 May 2021',
      publication: 'Indulge Express',
      title: 'Stories of Hope & Frontline Support Featuring Dr. Sunita Dube’s Relief Work',
      topic: 'covid',
      url: 'https://www.indulgexpress.com/msociety/2021/may/13/sunny-leones-husband-musician-daniel-weber-reaches-out-to-his-fans-with-stories-of-hope-33570.html'
    },
    {
      id: 'pr-41',
      year: '2021',
      date: '2021',
      publication: 'Observer Research Foundation (ORF)',
      title: 'Policy Challenges Amidst Modern Medicine & AYUSH: What Solution?',
      topic: 'policy',
      url: 'https://www.orfonline.org/expert-speak/policy-challenges-amidst-modern-medicine-ayush-what-solution/'
    },
    {
      id: 'pr-42',
      year: '2020',
      date: '25 Aug 2020',
      publication: 'Express Healthcare',
      title: 'Doctors Should Constantly Communicate with Loved Ones to Cope with Stress During COVID-19',
      topic: 'covid',
      url: 'https://www.expresshealthcare.in/interviews/doctors-should-constantly-communicate-with-their-loved-ones-to-cope-up-with-stress-during-covid-19-pandemic/421264/'
    },
    {
      id: 'pr-43',
      year: '2020',
      date: '20 Aug 2020',
      publication: '4Ps News',
      title: 'Renowned MD Radiologist Dr. Sunita Dube Launches Mission Wellness 2030 Plan in India',
      topic: 'fit-india',
      url: 'https://www.4psnews.com/guest%20authors/story/renowned--md-radiologist-and-healthcare-entrepreneur-drsunita-dube-launches-mission-wellness-2030-plan-in-india-'
    },
    {
      id: 'pr-44',
      year: '2020',
      date: '19 Aug 2020',
      publication: 'PNI News',
      title: 'Dr. Sunita Dube Launches Mission Wellness 2030 Plan in India',
      topic: 'fit-india',
      url: 'https://www.pninews.com/dr-sunita-dube-launches-mission-wellness-2030-plan-in-india/'
    },
    {
      id: 'pr-45',
      year: '2020',
      date: '19 Aug 2020',
      publication: 'Mumbai News Express',
      title: 'Mission Wellness 2030 Preventive Healthcare Initiative Unveiled',
      topic: 'fit-india',
      url: 'http://mumbainewsexpress.com/renowned-md-radiologist-and-healthcare-entrepreneur-dr-sunita-dube-launches-mission-wellness-2030-plan-in-india/'
    },
    {
      id: 'pr-46',
      year: '2020',
      date: '15 Aug 2020',
      publication: 'ET Government',
      title: 'Maharashtra Launches First Tech-Backed Tele-ICU for COVID-19 Patients',
      topic: 'covid',
      url: 'https://government.economictimes.indiatimes.com/news/healthcare/maharashtra-launches-first-tech-backed-tele-icu-for-covid-19-patients/77559084'
    },
    {
      id: 'pr-47',
      year: '2020',
      date: '15 Aug 2020',
      publication: 'The Times of India',
      title: 'Health Minister Launches Maharashtra’s First Tele-ICU Facility at Bhiwandi Hospital',
      topic: 'covid',
      url: 'https://timesofindia.indiatimes.com/city/mumbai/health-minister-launches-maharashtras-first-tele-icu-facility-at-bhiwandi-hospital/articleshow/77558841.cms'
    },
    {
      id: 'pr-48',
      year: '2020',
      date: '14 Aug 2020',
      publication: 'Deccan Herald',
      title: 'Maharashtra’s First Tele-ICU Unit Starts Operations During Pandemic',
      topic: 'covid',
      url: 'https://www.deccanherald.com/national/west/maharashtras-first-tele-icu-unit-starts-873295.html'
    },
    {
      id: 'pr-49',
      year: '2020',
      date: '14 Aug 2020',
      publication: 'ANI News',
      title: 'Dr. Sunita Dube Introduces We Doctors Digi Health Card',
      topic: 'covid',
      url: 'https://www.aninews.in/news/business/dr-sunita-dube-introduces-we-doctors-digi-health-card20200814141711/'
    },
    {
      id: 'pr-50',
      year: '2020',
      date: '14 Aug 2020',
      publication: 'Business World',
      title: 'Dr. Sunita Dube Introduces WE DOCTORS DIGI HEALTH CARD',
      topic: 'covid',
      url: 'http://businessworld.in/article/Dr-Sunita-Dube-introduces-WE-DOCTORS-DIGI-HEALTH-CARD/14-08-2020-308626'
    },
    {
      id: 'pr-51',
      year: '2020',
      date: '14 Aug 2020',
      publication: 'India Education Diary',
      title: 'Radiologist Dr. Sunita Dube & 5,000 Doctors Introduce We Doctors Digi Health Card',
      topic: 'covid',
      url: 'https://indiaeducationdiary.in/renowned-md-radiologist-dr-sunita-dube-along-with-a-team-of-5000-doctors-will-be-introducing-we-doctors-digi-health-card-in-india/'
    },
    {
      id: 'pr-52',
      year: '2020',
      date: '14 Aug 2020',
      publication: 'Lokmat English',
      title: 'Dr. Sunita Dube Introduces We Doctors Digi Health Card',
      topic: 'covid',
      url: 'https://english.lokmat.com/business/dr-sunita-dube-introduces-we-doctors-digi-health-card/amp/'
    },
    {
      id: 'pr-53',
      year: '2020',
      date: '14 Aug 2020',
      publication: 'PNI News',
      title: 'Radiologist Dr. Sunita Dube with 5,000 Doctors to Introduce We Doctors Digi Health Card',
      topic: 'covid',
      url: 'https://www.pninews.com/radiologist-dr-sunita-dube-with-5000-doctors-to-introduce-we-doctors-digi-health-card-in-india/'
    },
    {
      id: 'pr-54',
      year: '2020',
      date: '14 Aug 2020',
      publication: 'eTurboNews',
      title: 'Dr. Sunita Dube Introduces We Doctors Digi Health Card for Rapid Medical Coordination',
      topic: 'covid',
      url: 'https://www.eturbonews.com/579131/dr-sunita-dube-introduces-we-doctors-digi-health-card/'
    },
    {
      id: 'pr-55',
      year: '2020',
      date: '14 Aug 2020',
      publication: 'Yahoo News India',
      title: 'Dr. Sunita Dube Introduces We Doctors Digi Health Card',
      topic: 'covid',
      url: 'https://in.news.yahoo.com/dr-sunita-dube-introduces-doctors-084711438.html'
    },
    {
      id: 'pr-56',
      year: '2020',
      date: '9 Jun 2020',
      publication: 'The New Indian Express',
      title: 'Healthcare System Has to Be Revamped: Medic Starts “We Doctors” Campaign for COVID-19 Warriors',
      topic: 'safety',
      url: 'https://www.newindianexpress.com/cities/delhi/2020/jun/09/healthcare-system-has-to-be-revamped-medic-starts-we-doctors-campaign-for-covid-19-warriors-2154133.html'
    },
    {
      id: 'pr-57',
      year: '2020',
      date: '8 Jun 2020',
      publication: 'Pinkvilla',
      title: 'Exclusive: Dr. Sunita Dube Opens Up on Doctors’ Safety, Necessary Reforms & Government Hospitals',
      topic: 'safety',
      url: 'https://www.pinkvilla.com/lifestyle/health-fitness/exclusive-dr-sunita-dube-opens-doctors-safety-necessary-reforms-and-government-hospitals-539589'
    },
    {
      id: 'pr-58',
      year: '2020',
      date: '3 Jun 2020',
      publication: 'Arya Chetana News',
      title: 'We Doctors Campaign Initiated for COVID-19 Frontline Medical Fraternity',
      topic: 'covid',
      url: 'https://aryachetana.com/2020/06/03/we-doctors-campaign-started/'
    },
    {
      id: 'pr-59',
      year: '2020',
      date: '19 May 2020',
      publication: 'Local Samosa',
      title: 'Meet Dr. Sunita Dube, Whose Campaign “We Doctors” Helps Protect Doctors During COVID-19',
      topic: 'covid',
      url: 'https://www.localsamosa.com/2020/05/19/meet-dr-sunita-dube-whose-campaign-we-doctors-is-helping-protect-doctors-from-the-deadly-virus/'
    },
    {
      id: 'pr-60',
      year: '2020',
      date: '2020',
      publication: 'MyGov · Transforming India',
      title: 'Dr. Sunita Dube, MD Radiologist, Mobilises Frontline Community Care & PPE Drives',
      topic: 'profiles',
      url: 'https://transformingindia.mygov.in/dr-sunita-dube-md-radiologist-by-profession-takes-time-off-from-her-work-and-un/'
    },
    {
      id: 'pr-61',
      year: '2020',
      date: 'Author Column',
      publication: 'Entrepreneur India',
      title: 'Contributor Profile & Healthcare Leadership Columns — Dr. Sunita Dube',
      topic: 'profiles',
      url: 'https://www.entrepreneur.com/author/dr-sunita-dube'
    },
    {
      id: 'pr-62',
      year: '2020',
      date: 'Guest Author',
      publication: 'Business World',
      title: 'Opinion & Policy Articles — Dr. Sunita Dube (MedscapeIndia)',
      topic: 'profiles',
      url: 'http://www.businessworld.in/author/Guest-Author/Dr.-Sunita-Dube-88822/'
    },
    {
      id: 'pr-63',
      year: '2020',
      date: 'Leadership Profile',
      publication: 'HealthManagement.org',
      title: 'International Executive Leadership Directory — Dr. Sunita Dube',
      topic: 'profiles',
      url: 'https://healthmanagement.org/viewProfile/118050/Sunita_Dube'
    },
    {
      id: 'pr-64',
      year: '2016',
      date: '13 Feb 2016',
      publication: 'The Times of India',
      title: 'Foods That Can Trigger Headaches & Everyday Migraine Triggers',
      topic: 'fit-india',
      url: 'https://timesofindia.indiatimes.com/life-style/health-fitness/diet/foods-that-can-give-you-a-headache/articleshow/11154706.cms'
    },
    {
      id: 'pr-65',
      year: '2015',
      date: '30 Jun 2015',
      publication: 'The Economic Times',
      title: 'Nutritional Awareness: Foods That Can Contribute to Headaches',
      topic: 'fit-india',
      url: 'https://economictimes.indiatimes.com/magazines/panache/foods-that-can-give-you-a-headache/articleshow/47877591.cms'
    },
    {
      id: 'pr-66',
      year: '2015',
      date: '28 Feb 2015',
      publication: 'APN News',
      title: '1,000 School Kids Participate in Anokhee Pahal Initiated by MedscapeIndia',
      topic: 'profiles',
      url: 'http://www.apnnews.com/2015/02/28/1000-school-kids-participated-in-anokheepahalimitated-by-medscapeindia/'
    },
    {
      id: 'pr-67',
      year: '2015',
      date: '6 Jan 2015',
      publication: 'Zee News',
      title: 'Nobel Laureate Kailash Satyarthi Backs Dr. Sunita Dube’s Save the Girl Child Initiative',
      topic: 'womens-health',
      url: 'https://zeenews.india.com/news/india/kailash-satyarthi-backs-save-the-girl-child-initiative_1526001.html'
    },
    {
      id: 'pr-68',
      year: '2015',
      date: '2015',
      publication: 'Indiablooms',
      title: 'Doctors from Maharashtra Join Dr. Sunita Dube to Raise Funds for Cancer Patients',
      topic: 'womens-health',
      url: 'https://www.indiablooms.com/health-details/H/4285/many-doctors-from-maharashtra-join-dr-sunita-dube-to-raise-funds-for-cancer-patients.html'
    },
    {
      id: 'pr-69',
      year: '2014',
      date: '4 Jun 2014',
      publication: 'Bollywood Dhamaka',
      title: 'His Holiness the Dalai Lama Meets MedscapeIndia Chairperson Dr. Sunita Dube',
      topic: 'profiles',
      url: 'http://www.bollywooddhamaka.in/news/dalai-lama-meets-dr-sunita-dube-chairperson-medscapeindia/2846'
    },
    {
      id: 'pr-70',
      year: '2012',
      date: '31 Oct 2012',
      publication: 'The Times of India',
      title: 'Clinical Case Alert: 40gm Hair Mass Diagnosed and Removed from Young Patient’s Stomach',
      topic: 'profiles',
      url: 'https://timesofindia.indiatimes.com/city/mumbai/40gm-hair-removed-from-girls-stomach/articleshow/17026523.cms'
    }
  ]
};
