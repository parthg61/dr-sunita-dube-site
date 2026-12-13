/**
 * Archival Data for Dr. Sunita Dube — Medical & Humanitarian Archive
 * Researched facts from drsunitadube.com, aryanhospitals.com, dolphiin.in,
 * entrepreneur.com, medgatetoday.com, healthshots.com, and public records.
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
      'Dr. Sunita Dube — MD Radiologist, Founder & Chairperson, MedscapeIndia & Aryan Medical & Educational Trust',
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
      dateLabel: '2003',
      era: 'clinical',
      shortTitle: 'Aryan Hospital Founded',
      title: 'Founding of Aryan Hospital & Medical Centre',
      subtitle: 'Kurla, Mumbai · Healthcare Entrepreneurship',
      body:
        'Following clinical training and service at Bombay Hospital & Medical Research Centre, K. J. Somaiya Medical College, and Dr. D. Y. Patil Medical College, Dr. Sunita Dube established Aryan Hospital & Medical Centre in Kurla, Mumbai. As Managing Director, she built a community-first facility delivering affordable diagnostics and medical care to underserved urban and local slum neighborhoods.',
      image: 'assets/images/timeline-2003-aryan-hospital.jpg',
      placeholderLabel: 'Aryan Hospital & Medical Centre (Kurla, 2003)',
      caption: 'Aryan Hospital & Medical Centre in Kurla, Mumbai—delivering accessible diagnostics and care since 2003.',
      credit: 'Aryan Hospital Archive',
      tags: ['Aryan Hospital', 'Mumbai', 'Accessible Care']
    },
    {
      id: 'amet-trust-2007',
      year: '2007',
      startYear: 2007.0,
      dateLabel: '2007–2008',
      era: 'clinical',
      shortTitle: 'Aryan Medical Trust',
      title: 'Aryan Medical & Educational Trust (AMET)',
      subtitle: 'Institutional Philanthropy & Community Outreach',
      body:
        'Recognizing that clinical care alone could not address systemic health disparities, Dr. Dube founded the Aryan Medical & Educational Trust (AMET). The trust created the institutional backbone for free medical camps, preventive screenings, slum rehabilitation drives, and cross-specialty physician mobilization across Maharashtra and India.',
      image: 'assets/images/timeline-2007-amet-trust.jpg',
      placeholderLabel: 'Early AMET Community Medical Camp',
      caption: 'Early outreach medical camp organized under the Aryan Medical & Educational Trust.',
      credit: 'AMET Collection',
      tags: ['AMET', 'Philanthropy', 'Preventive Health']
    },
    {
      id: 'save-girl-child-2008',
      year: '2008',
      startYear: 2008.3,
      dateLabel: '2008–2011',
      era: 'movements',
      shortTitle: 'Save the Girl Child',
      title: 'Launch of the “Save the Girl Child” Movement',
      subtitle: 'Womb to Tomb · Ethical Radiology Campaign',
      body:
        'Appalled by declining child sex ratios and sex-selective practices, Dr. Dube launched the “Save the Girl Child” campaign—rallying radiologists, gynaecologists, and general practitioners to uphold strict medical ethics and counsel families against female foeticide. Scaled nationally in 2011, the movement earned appreciation from President Pranab Mukherjee and Nobel Laureate Kailash Satyarthi.',
      image: 'assets/images/timeline-2008-save-girl-child.jpg',
      placeholderLabel: 'Save the Girl Child Rally & Physician Pledge',
      caption: 'Doctors and radiologists joining Dr. Dube’s ethical pledge under the Save the Girl Child campaign.',
      credit: 'MedscapeIndia Archive',
      tags: ['Save the Girl Child', 'Medical Ethics', 'IRIA']
    },
    {
      id: 'state-honors-2009',
      year: '2008–2009',
      startYear: 2009.5,
      dateLabel: '2008 & 2009',
      era: 'movements',
      shortTitle: 'UP Ratna & MH Gaurav',
      title: 'Uttar Pradesh Ratna & Maharashtra Gaurav Honors',
      subtitle: 'State & Cultural Recognition',
      body:
        'Raised in a conservative family with roots in Uttar Pradesh before making Mumbai her home, Dr. Dube was honored with the Uttar Pradesh Ratna (2008) and the Maharashtra Gaurav Award (2009) in recognition of her medical entrepreneurship, women’s upliftment efforts, and tireless civic health initiatives.',
      image: 'assets/images/timeline-2009-state-honors.jpg',
      placeholderLabel: 'Uttar Pradesh Ratna / Maharashtra Gaurav Ceremony',
      caption: 'Honored with the Uttar Pradesh Ratna and Maharashtra Gaurav awards for medical and civic service.',
      credit: 'Personal Archive',
      tags: ['Uttar Pradesh Ratna', 'Maharashtra Gaurav']
    },
    {
      id: 'medscapeindia-2011',
      year: '2011',
      startYear: 2011.2,
      dateLabel: '2011',
      era: 'movements',
      shortTitle: 'MedscapeIndia Awards',
      title: 'MedscapeIndia & World’s First Unique Health Awards',
      subtitle: '6,000-Doctor National Survey · Allopathy, AYUSH & Paramedical Unity',
      body:
        'After surveying 6,000 doctors across India and witnessing widespread apathy toward medical professionals, Dr. Dube founded MedscapeIndia under AMET—bringing together Allopathy, Dental, Homeopathy, Physiotherapy, Ayurveda, and Paramedical fraternities. In 2011, she instituted the MedscapeIndia National Awards to honor clinical excellence and socio-scientific responsibility.',
      image: 'assets/images/timeline-2011-medscape-awards.jpg',
      placeholderLabel: 'Inaugural MedscapeIndia National Awards Stage',
      caption: 'MedscapeIndia National Awards uniting medical and paramedical fraternities across India since 2011.',
      credit: 'MedscapeIndia Media',
      tags: ['MedscapeIndia', '6,000-Doctor Survey', 'National Awards']
    },
    {
      id: 'aids-rally-2012',
      year: '2012–2015',
      startYear: 2013.2,
      dateLabel: '2012–2015',
      era: 'movements',
      shortTitle: '5,000-Doc AIDS Rally',
      title: '5,000-Doctor AIDS Rally, Cancer Rehab & Anokhee Pahal',
      subtitle: 'HIV Go Away Campaign · Mother-to-Child Prevention',
      body:
        'In 2012, Dr. Dube led India’s largest AIDS Day awareness rally in Mumbai with 5,000 doctors to prevent mother-to-child HIV transmission, alongside the celebrity-backed “HIV Go Away” campaign. She also organized a Cancer Survival Rehabilitation Art Exhibition empowering breast cancer survivors and launched Anokhee Pahal slum clinics in Kurla.',
      image: 'assets/images/timeline-2014-anokhee-pahal.jpg',
      placeholderLabel: '5,000-Doctor AIDS Rally & Anokhee Pahal Outreach',
      caption: 'Public health rallies, HIV Go Away awareness drives, and Anokhee Pahal community medical camps.',
      credit: 'AMET Outreach Archive',
      tags: ['AIDS Day Rally', 'HIV Go Away', 'Cancer Rehab', 'Anokhee Pahal']
    },
    {
      id: 'fit-india-2016',
      year: '2016',
      startYear: 2016.2,
      dateLabel: '2016',
      era: 'leadership',
      shortTitle: 'Dr. Kalam & CPR Mission',
      title: 'World Women Leadership & Dr. A.P.J. Abdul Kalam’s Vision',
      subtitle: 'Preventive Wellness & National CPR Advocacy',
      body:
        'Honored with the World Women Leadership Award in 2016, Dr. Dube carried forward the preventive health encouragement of former President Dr. A.P.J. Abdul Kalam—integrating MedscapeIndia’s medical network into grassroots fitness and emergency CPR readiness across schools, roads, and communities.',
      image: 'assets/images/timeline-2016-fit-india-cpr.jpg',
      placeholderLabel: 'Dr. Sunita Dube with Dr. A.P.J. Abdul Kalam',
      caption: 'Dr. Sunita Dube greeting former President Prof. A.P.J. Abdul Kalam at a MedscapeIndia forum.',
      credit: 'MedscapeIndia Archive',
      tags: ['Prof. APJ Kalam', 'World Women Leadership', 'CPR Mission']
    },
    {
      id: 'mumbai-marathon-2019',
      year: '2019',
      startYear: 2018.9,
      dateLabel: 'January 2019',
      era: 'leadership',
      shortTitle: 'Mumbai Marathon & CPR',
      title: 'Tata Mumbai Marathon Launch & Kurla East CPR Training',
      subtitle: 'Fit India Movement · Jan 20, 2019',
      body:
        'Advocating “Fit India” from hospital corridors to city streets, Dr. Dube participated in the Tata Mumbai Marathon launched on 20 January 2019 and led hands-on CPR training workshops alongside school students and citizens in Kurla East, Mumbai under the Fit India and MedscapeIndia banners.',
      image: 'assets/images/timeline-2019-mumbai-marathon.jpg',
      placeholderLabel: 'Tata Mumbai Marathon Launch (20 Jan 2019)',
      caption: 'Dr. Sunita Dube at the Tata Mumbai Marathon launch on 20 January 2019 championing Fit India.',
      credit: 'drsunitadube.com Archive',
      tags: ['Tata Mumbai Marathon', 'Fit India', 'Kurla East CPR']
    },
    {
      id: 'we-doctors-2020',
      year: '2020',
      startYear: 2020.4,
      dateLabel: '2020',
      era: 'leadership',
      shortTitle: 'We Doctors & COVID Helpline',
      title: '“We Doctors”, 1 Million Mask Mission & Helpline Seva',
      subtitle: 'COVID-19 Frontline Support · @NamoApp Recognition',
      body:
        'During the 2020 COVID-19 pandemic, Dr. Dube launched MedscapeIndia’s Helpline Seva (phone, WhatsApp, and video counseling), the 1 Million Mask Mission, and the “We Doctors” PPE/hazmat drive at Aryan Hospital. Her team’s continuous service was featured in @NamoApp Social Media Corner (5 May 2020) and Navbharat Times (NBT).',
      image: 'assets/images/timeline-2020-we-doctors.jpg',
      placeholderLabel: 'We Doctors COVID-19 Frontline Team',
      caption: 'Dr. Sunita Dube’s frontline medical team in full PPE kits supporting the We Doctors campaign.',
      credit: 'MedscapeIndia / FightCorona',
      tags: ['We Doctors', 'Helpline Seva', '1M Mask Mission', '@NamoApp']
    },
    {
      id: 'fit-india-conclave-2021',
      year: '2021',
      startYear: 2021.5,
      dateLabel: 'May–July 2021',
      era: 'leadership',
      shortTitle: 'Fit India & GCN-India',
      title: 'National Fit India Recognition & Doctors Day Conclave',
      subtitle: 'Supported by Union Health Minister Dr. Harsh Vardhan · GCN-India',
      body:
        'Recognized nationally for successfully implementing Hon’ble PM Narendra Modi’s Fit India Movement, Dr. Dube convened the Doctors Day–FitIndia Conclave supported by Union Health Minister Dr. Harsh Vardhan and addressed the 15th National Convention of GCN-India alongside leadership discussions with RSS Chief Shri Mohan Bhagwat.',
      image: 'assets/images/timeline-present-million-smiles.jpg',
      placeholderLabel: 'FitIndia Discussion with Shri Mohan Bhagwat',
      caption: 'FitIndia leadership discussion with Shri Mohan Bhagwat and Dr. Sunita Dube.',
      credit: 'MedscapeIndia / AMET',
      tags: ['Fit India Recognition', 'Dr. Harsh Vardhan', 'GCN-India']
    },
    {
      id: 'digi-health-2022',
      year: '2022',
      startYear: 2022.4,
      dateLabel: '2022',
      era: 'leadership',
      shortTitle: 'Digi Health Card & Crisis Care',
      title: 'We Doctors Digi Health Card & Student Crisis Support',
      subtitle: 'Digital Health IDs · Ukraine Crisis Counseling',
      body:
        'Expanding digital healthcare access under MedscapeIndia, Dr. Dube introduced the We Doctors Digi Health Card to provide unique health IDs and connect patients with doctors seamlessly. During the 2022 Russia-Ukraine conflict, she also spearheaded dedicated counseling and mental health support programs for impacted Indian medical students.',
      image: 'assets/images/timeline-2022-digi-health.jpg',
      placeholderLabel: 'We Doctors Digi Health Card Launch (2022)',
      caption: 'Digital healthcare outreach and medical student crisis counseling reported by ANI and India Education Diary.',
      credit: 'ANI / India Education Diary',
      tags: ['Digi Health Card', 'Student Counseling', 'Digital Health']
    },
    {
      id: 'vigyan-bhavan-2023',
      year: '2023',
      startYear: 2023.5,
      dateLabel: 'July 2023',
      era: 'leadership',
      shortTitle: '6th Conclave · Vigyan Bhavan',
      title: '6th Fit India Conclave at Vigyan Bhavan, New Delhi',
      subtitle: 'Doctors’ Safety Bill Signature Campaign · Save the Girl Child Year 13',
      body:
        'Hosting the 6th Fit India Conclave & Hero Awards at Vigyan Bhavan, New Delhi around National Doctors’ Day, Dr. Dube spearheaded a national signature campaign demanding central legislation for the Prevention of Assault on Doctors Bill while marking over 13 years of the Save the Girl Child movement.',
      image: 'assets/images/timeline-2023-vigyan-bhavan.jpg',
      placeholderLabel: '6th Fit India Conclave at Vigyan Bhavan (2023)',
      caption: '6th Fit India Conclave at Vigyan Bhavan advancing the Doctors’ Safety Bill signature campaign.',
      credit: 'ANI / MedscapeIndia',
      tags: ['Vigyan Bhavan', 'Doctors Safety Bill', 'Fit India Conclave']
    },
    {
      id: 'red-flag-2024',
      year: '2024–2025',
      startYear: 2024.8,
      dateLabel: '2024–2025',
      era: 'leadership',
      shortTitle: '#RedFlag & One Nation One Safety',
      title: '#RedFlag Campaign & “One Nation, One Safety” Advocacy',
      subtitle: 'Rajya Sabha Backing · Times of India Voices & ET Healthworld',
      body:
        'Driving the #RedFlag campaign and “One Nation, One Safety” framework through 2024–2025, Dr. Dube rallied medical associations and garnered parliamentary support—including backing from Rajya Sabha MP Dr. Fauzia Khan—for uniform protection of healthcare workers, alongside regular op-eds in The Times of India (TOI Voices) and ET Healthworld.',
      image: 'assets/images/timeline-2024-red-flag.jpg',
      placeholderLabel: '#RedFlag & One Nation One Safety Forum (2024–2025)',
      caption: 'Advocating uniform healthcare safety legislation and contributing national health columns.',
      credit: 'ANI / TOI Voices / ET Healthworld',
      tags: ['#RedFlag', 'One Nation One Safety', 'TOI Voices']
    },
    {
      id: 'fit-india-2026',
      year: '2026',
      startYear: 2026.2,
      dateLabel: '2026',
      era: 'leadership',
      shortTitle: 'FitIndia 2.0 & White Paper',
      title: '9th Fit India Conclave & FitIndia 2.0 White Paper',
      subtitle: 'Constitution Club of India · Grant Thornton Bharat · Medical Sainik',
      body:
        'At the 9th Fit India Conclave at the Constitution Club of India alongside NMC leadership, Dr. Dube launched FitIndia 2.0 and unveiled a joint White Paper with Grant Thornton Bharat on healthcare workplace violence—introducing the Red Alert De-Escalation and Medical Sainik safety architecture covered by ANI, The Tribune, and Devdiscourse.',
      image: 'assets/images/timeline-2026-fit-india-2.jpg',
      placeholderLabel: '9th Fit India Conclave — Constitution Club (2026)',
      caption: 'Launching FitIndia 2.0 and the Grant Thornton Bharat workplace safety White Paper in New Delhi.',
      credit: 'ANI / The Tribune / Devdiscourse',
      tags: ['FitIndia 2.0', 'Grant Thornton Bharat', 'Medical Sainik']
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
        'Dr. Sunita Dube is a Mumbai-based MD Radiologist, healthcare entrepreneur, social reformer, and philanthropist whose career bridges clinical medicine, hospital administration, and nationwide public health advocacy.',
      sections: [
        {
          heading: 'Academic & Medical Qualifications',
          text:
            'Her extensive credentials span diagnostic radiology, public health, hospital administration, and clinical nutrition: MBBS, MD (Radiology), DMRE, FRHS, FCCP, ADHA, PG.DND, and DCH.'
        },
        {
          heading: 'Hospital Training & Leadership',
          text:
            'Coming from a humble, conservative background with roots in Uttar Pradesh, Dr. Dube honed her radiological expertise at premier Mumbai institutions including Bombay Hospital & Medical Research Centre, K. J. Somaiya Medical College & Research Centre, and Dr. D. Y. Patil Medical College.'
        },
        {
          heading: 'Executive Roles',
          text:
            'She serves as Managing Director of Aryan Hospital & Medical Centre (established in Kurla, Mumbai in 2003) and Dolphiin Healthcare LLP, and is the Founder & Chairperson of both MedscapeIndia and the Aryan Medical & Educational Trust (AMET).'
        }
      ],
      facts: [
        { label: 'Primary Specialty', value: 'MD Radiologist' },
        { label: 'Credentials', value: 'MBBS, MD, DMRE, FRHS, FCCP, ADHA, PG.DND, DCH' },
        { label: 'Base', value: 'Mumbai, Maharashtra (Roots in Uttar Pradesh)' },
        { label: 'Organizations', value: 'MedscapeIndia · AMET · Aryan Hospital · Dolphiin Healthcare LLP' }
      ]
    },
    {
      id: 'save-girl-child',
      title: 'Save the Girl Child',
      scrimLabel: 'EXPLORE CAMPAIGN',
      image: 'assets/images/card-save-girl-child.jpg',
      placeholderLabel: 'Save the Girl Child Campaign Event',
      eyebrow: 'SOCIAL REFORM · INITIATED 2008 / SCALED 2011',
      lead:
        'Launched to combat female foeticide and gender inequality across India, “Save the Girl Child” (from womb to tomb) placed medical practitioners at the moral center of social change.',
      sections: [
        {
          heading: 'Ethical Radiology Pledge',
          text:
            'As a practicing radiologist, Dr. Dube recognized the pivotal role of diagnostic imaging professionals, gynaecologists, and general practitioners. The campaign rallied thousands of clinicians to strictly uphold ethical practice and counsel patients against sex-selective abortion.'
        },
        {
          heading: 'National Moral Support',
          text:
            'The movement drew widespread national attention and formal appreciation from eminent leaders including former President of India Pranab Mukherjee and Nobel Peace Prize Laureate Kailash Satyarthi.'
        }
      ],
      facts: [
        { label: 'Scope', value: 'Nationwide Ethical Medical & Civic Movement' },
        { label: 'Key Allies', value: 'Radiologists, Gynaecologists & General Practitioners' },
        { label: 'Recognized By', value: 'Former President Pranab Mukherjee · Kailash Satyarthi' }
      ]
    },
    {
      id: 'medscape-awards',
      title: 'MedscapeIndia National Awards',
      scrimLabel: 'VIEW ARCHIVE',
      image: 'assets/images/card-medscape-awards.jpg',
      placeholderLabel: 'MedscapeIndia National Awards Ceremony',
      eyebrow: 'INSTITUTIONAL PLATFORM · EST. 2011',
      lead:
        'Instituted by Dr. Sunita Dube under the Aryan Medical & Educational Trust, MedscapeIndia unites 21 distinct medical specialties—and hosts one of India’s premier televised healthcare awards.',
      sections: [
        {
          heading: 'Honoring Medical Integrity (6,000-Doctor Survey)',
          text:
            'After surveying 6,000 doctors across India, Dr. Dube found widespread apathy toward medical professionals’ contributions. In 2011, she instituted the world’s first unique televised health awards to honor doctors and paramedical communities across Allopathy, Dental, Homeopathy, Physiotherapy, and Ayurveda.'
        },
        {
          heading: 'Wellness Mission 2030 & Doctor’s Anthem',
          text:
            'Beyond the annual awards (medscapeindia.com/award/), MedscapeIndia leads the MedScapeIndia Doctor’s Anthem, Wellness Mission 2030, and FitIndia Conclave—earning participation and appreciation from former Presidents Dr. A.P.J. Abdul Kalam, Pranab Mukherjee, Ram Nath Kovind, and Union Health Minister Dr. Harsh Vardhan.'
        }
      ],
      facts: [
        { label: 'Specialties United', value: 'Allopathy, Dental, Homeopathy, Physiotherapy, Ayurveda & Paramedical' },
        { label: 'Flagship Event', value: 'Annual MedscapeIndia National Awards (medscapeindia.com/award/)' },
        { label: 'Portals', value: 'medscapeindia.com · conclave.medscapeindia.com' }
      ]
    },
    {
      id: 'aryan-hospital',
      title: 'Aryan Hospital & Trust',
      scrimLabel: 'EXPLORE INSTITUTIONS',
      image: 'assets/images/card-aryan-hospital.jpg',
      placeholderLabel: 'Aryan Hospital & Community Outreach',
      eyebrow: 'HEALTHCARE & PHILANTHROPY · EST. 2003',
      lead:
        'Founded in Kurla, Mumbai in 2003, Aryan Hospital & Medical Centre—paired with the Aryan Medical & Educational Trust—anchors Dr. Dube’s mission to make quality care affordable for underserved communities.',
      sections: [
        {
          heading: 'Accessible Urban Care',
          text:
            'Under Dr. Dube’s stewardship as Managing Director, Aryan Hospital serves densely populated neighborhoods and nearby slum settlements with ethical diagnostics, primary medicine, and patient-first care, complemented by industry solutions via Dolphiin Healthcare LLP.'
        },
        {
          heading: 'Anokhee Pahal & HIV Go Away',
          text:
            'Through AMET’s Anokhee Pahal program, volunteer doctors deliver free medical camps and disease eradication drives in settlements such as Thakkar Bappa slum in Kurla, alongside large-scale HIV/AIDS awareness rallies and screening camps.'
        }
      ],
      facts: [
        { label: 'Established', value: '2003 in Kurla, Mumbai' },
        { label: 'Community Programs', value: 'Anokhee Pahal · HIV Go Away · Slum Health Camps' },
        { label: 'Healthcare Venture', value: 'Aryan Hospital & Dolphiin Healthcare LLP' }
      ]
    },
    {
      id: 'fit-india',
      title: 'Fit India & We Doctors',
      scrimLabel: 'READ INITIATIVES',
      image: 'assets/images/card-fit-india.jpg',
      placeholderLabel: 'Fit India, CPR Training & We Doctors',
      eyebrow: 'PREVENTIVE WELLNESS & PHYSICIAN ADVOCACY',
      lead:
        'From empowering citizens with life-saving CPR skills to defending frontline healthcare workers during COVID-19, Dr. Dube’s public health drives combine preparedness with physician solidarity.',
      sections: [
        {
          heading: 'Fit India Movement, Mumbai Marathon & Kurla East CPR',
          text:
            'Inspired by Prof. A.P.J. Abdul Kalam and recognized nationally for implementing the Fit India Movement, Dr. Dube launched Tata Mumbai Marathon fitness drives (Jan 2019), led public CPR training workshops in Kurla East, and convened the Doctors Day FitIndia Conclave.'
        },
        {
          heading: '“We Doctors”, Helpline Seva & 1 Million Mask Mission',
          text:
            'Under MedscapeIndia Against Corona (fightcorona.medscapeindia.com), voluntary doctors offered phone, WhatsApp, and video Helpline Seva counseling alongside PPE mobilization and the 1 Million Mask Mission—honored in the @NamoApp Social Media Corner (5 May 2020) while advocating for the Prevention of Doctor’s Assault Bill.'
        }
      ],
      facts: [
        { label: 'Emergency & Fitness', value: 'Kurla East CPR Workshops · Tata Mumbai Marathon' },
        { label: 'COVID-19 Response', value: 'Helpline Seva · 1M Mask Mission · fightcorona.medscapeindia.com' },
        { label: 'Women’s Health', value: 'Million Smiles & Cancer Survivor Rehabilitation' }
      ]
    },
    {
      id: 'honors-press',
      title: 'Honors, Committees & Press',
      scrimLabel: 'VIEW RECOGNITIONS',
      image: 'assets/images/card-honors-press.jpg',
      placeholderLabel: 'Awards, Dignitaries & Media Appearances',
      eyebrow: 'ACCOLADES · GOVERNANCE · MEDIA',
      lead:
        'Dr. Sunita Dube’s medical leadership and humanitarian campaigns have earned state, national, and international honors alongside advisory appointments across India’s premier medical and industry bodies.',
      sections: [
        {
          heading: 'Selected Awards & Accolades',
          text:
            'Recipientship includes the World Women Leadership Award (2016), Pride of Nation Award, Karmveer Puraskar / Nobel Laureate Doctor Award, Maharashtra Gaurav Award (2009), Uttar Pradesh Ratna (2008), and multiple Women Achiever Awards.'
        },
        {
          heading: 'Institutional & Government Committees',
          text:
            'She actively contributes to the Indian Radiological and Imaging Association (IRIA), Indian Medical Association (IMA), Association of Medical Consultants (AMC), Confederation of Indian Industry (CII), Indian Merchants’ Chamber (IMC), and Government of Maharashtra panels (including the Sanjay Gandhi Niradhar Committee and Special Executive Officer appointments).'
        },
        {
          heading: 'National Media & Op-Ed Coverage (2011–2026)',
          text:
            'Regularly featured and published across The Times of India (TOI Voices), ET Healthworld, ANI, The Tribune, Express Healthcare, Medgate Today, Navbharat Times (NBT), India Education Diary, and Devdiscourse—covering the FitIndia 2.0 & Grant Thornton Bharat workplace violence White Paper, Red Alert De-Escalation / Medical Sainik safety architecture, and the One Nation, One Safety parliamentary campaign.'
        }
      ],
      facts: [
        { label: 'Major Honors', value: 'World Women Leadership (2016) · Pride of Nation · Karmveer Puraskar' },
        { label: 'State Awards', value: 'Maharashtra Gaurav (2009) · Uttar Pradesh Ratna (2008)' },
        { label: 'National Media', value: 'TOI Voices · ET Healthworld · ANI · The Tribune · NBT · Express Healthcare' },
        { label: 'Advisory Bodies', value: 'IRIA · IMA · AMC · CII · IMC · Govt. of Maharashtra' }
      ]
    }
  ],

  mosaic: [
    {
      id: 'm1',
      featured: true,
      tone: 'emerald',
      title: 'Greeting Former President Prof. A.P.J. Abdul Kalam',
      year: 'MedscapeIndia',
      category: 'Dignitary Archive',
      excerpt:
        'Prof. A.P.J. Abdul Kalam’s encouragement inspired Dr. Dube’s nationwide CPR readiness missions and youth preventive health drives.',
      image: 'assets/images/mosaic-01.jpg',
      placeholderLabel: 'Meeting Prof. A.P.J. Abdul Kalam (2×2 Feature)'
    },
    {
      id: 'm2',
      featured: false,
      tone: 'saffron',
      title: 'Save the Girl Child Physicians Pledge',
      year: '2011',
      category: 'Social Reform',
      excerpt:
        'Mobilizing radiologists, gynaecologists, and general practitioners across India against female foeticide—from womb to tomb.',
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
        'MD Radiologist, Managing Director of Aryan Hospital & Dolphiin Healthcare, and Founder Chairperson of MedscapeIndia.',
      image: 'assets/images/mosaic-04.jpg',
      placeholderLabel: 'Formal Studio Portrait'
    },
    {
      id: 'm5',
      featured: false,
      tone: 'emerald',
      title: 'CPR Training at Kurla East, Mumbai',
      year: 'Fit India',
      category: 'Preventive Health',
      excerpt:
        'Training students and local citizens in emergency life-saving CPR under the MedscapeIndia and Fit India banners.',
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
        'Frontline clinicians delivering Helpline Seva tele-counseling, PPE mobilization, and the 1 Million Mask Mission.',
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
        'Continuous emergency care in Kurla, Mumbai during the height of COVID-19—recognized on @NamoApp Social Media Corner.',
      image: 'assets/images/mosaic-09.jpg',
      placeholderLabel: 'Aryan Hospital COVID-19 Care'
    },
    {
      id: 'm10',
      featured: false,
      tone: 'saffron',
      title: 'With Former President Pranab Mukherjee / Kailash Satyarthi',
      year: 'New Delhi',
      category: 'Dignitary Archive',
      excerpt:
        'Receiving national appreciation for the Save the Girl Child and ethical medical awareness movements.',
      image: 'assets/images/mosaic-10.jpg',
      placeholderLabel: 'With National Dignitaries'
    },
    {
      id: 'm11',
      featured: false,
      tone: 'obsidian',
      title: '5,000-Doctor AIDS Day Rally & HIV Go Away',
      year: '2012',
      category: 'Awareness',
      excerpt:
        'India’s largest AIDS Day awareness march in Mumbai uniting 5,000 doctors to prevent mother-to-child transmission.',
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
      title: 'MedscapeIndia National Awards Gala Stage',
      year: 'Awards',
      category: 'MedscapeIndia',
      excerpt:
        'Honoring clinical integrity across Allopathy, Dental, Homeopathy, Physiotherapy, Ayurveda, and Paramedical fields.',
      image: 'assets/images/mosaic-13.jpg',
      placeholderLabel: 'MedscapeIndia Awards Stage'
    },
    {
      id: 'm14',
      featured: false,
      tone: 'emerald',
      title: 'Anokhee Pahal & AMET Volunteer Doctors',
      year: 'Kurla, Mumbai',
      category: 'AMET',
      excerpt:
        'Delivering sanitation drives, tuberculosis awareness, and free screening camps across underserved urban settlements.',
      image: 'assets/images/mosaic-14.jpg',
      placeholderLabel: 'AMET Volunteer Team'
    },
    {
      id: 'm15',
      featured: false,
      tone: 'indigo',
      title: 'Cancer Survival Rehabilitation Art Exhibition',
      year: 'Million Smiles',
      category: 'Women’s Health',
      excerpt:
        'Empowering breast cancer survivors through art therapy, community solidarity, and preventive screening camps.',
      image: 'assets/images/mosaic-15.jpg',
      placeholderLabel: 'Cancer Survivor Art Exhibition'
    },
    {
      id: 'm16',
      featured: false,
      tone: 'obsidian',
      title: '15th National Convention of GCN-India',
      year: '2021',
      category: 'Speaking',
      excerpt:
        'Representing ethical healthcare leadership alongside FitIndia 2.0 and the Grant Thornton Bharat workplace safety White Paper.',
      image: 'assets/images/mosaic-16.jpg',
      placeholderLabel: 'National Speaking Appearance'
    }
  ],

  initiativesMarquee: [
    {
      id: 'medscapeindia',
      name: 'MedscapeIndia',
      sub: '21 Medical Specialties',
      icon: 'caduceus',
      dossierId: 'medscape-awards',
      logoImage: '' // Drop original file at assets/logos/medscapeindia.png
    },
    {
      id: 'aryan-hospital',
      name: 'Aryan Hospital',
      sub: 'Medical Centre · Est. 2003',
      icon: 'hospital',
      dossierId: 'aryan-hospital',
      logoImage: '' // Drop original file at assets/logos/aryan-hospital.png
    },
    {
      id: 'amet-trust',
      name: 'Aryan Trust (AMET)',
      sub: 'Medical & Educational Trust',
      icon: 'seal',
      dossierId: 'aryan-hospital',
      logoImage: '' // Drop original file at assets/logos/amet-trust.png
    },
    {
      id: 'dolphiin-healthcare',
      name: 'Dolphiin Healthcare',
      sub: 'Medical Industry Solutions',
      icon: 'pulse',
      dossierId: 'biography',
      logoImage: '' // Drop original file at assets/logos/dolphiin-healthcare.png
    },
    {
      id: 'save-girl-child',
      name: 'Save the Girl Child',
      sub: 'Balshiksha · Womb to Tomb',
      icon: 'shield',
      dossierId: 'save-girl-child',
      logoImage: '' // Drop original file at assets/logos/save-girl-child.png
    },
    {
      id: 'fit-india-2',
      name: 'Fit India 2.0',
      sub: 'National Conclave & CPR',
      icon: 'flame',
      dossierId: 'fit-india',
      logoImage: 'assets/logos/fit-india.png'
    },
    {
      id: 'we-doctors',
      name: 'We Doctors',
      sub: 'FightCorona · Digi Health Card',
      icon: 'heart',
      dossierId: 'fit-india',
      logoImage: '' // Drop original file at assets/logos/we-doctors.png
    },
    {
      id: 'million-smiles',
      name: 'Million Smiles',
      sub: 'Women’s Health & Cancer Care',
      icon: 'ribbon',
      dossierId: 'fit-india',
      logoImage: '' // Drop original file at assets/logos/million-smiles.png
    },
    {
      id: 'anokhee-pahal',
      name: 'Anokhee Pahal',
      sub: 'Sanitation & Rural Outreach',
      icon: 'hands',
      dossierId: 'aryan-hospital',
      logoImage: '' // Drop original file at assets/logos/anokhee-pahal.png
    },
    {
      id: 'red-flag',
      name: '#RedFlag · Medical Sainik',
      sub: 'One Nation, One Safety',
      icon: 'flag',
      dossierId: 'honors-press',
      logoImage: '' // Drop original file at assets/logos/red-flag.png
    },
    {
      id: 'hiv-go-away',
      name: 'HIV Go Away',
      sub: '5,000-Doctor AIDS Rally',
      icon: 'globe',
      dossierId: 'aryan-hospital',
      logoImage: '' // Drop original file at assets/logos/hiv-go-away.png
    },
    {
      id: 'wellness-2030',
      name: 'Wellness Mission 2030',
      sub: 'Preventive Health Vision',
      icon: 'compass',
      dossierId: 'medscape-awards',
      logoImage: '' // Drop original file at assets/logos/wellness-2030.png
    },
    {
      id: 'doctors-anthem',
      name: 'The Doctors’ Anthem',
      sub: 'World’s First Medical Anthem',
      icon: 'note',
      dossierId: 'medscape-awards',
      logoImage: '' // Drop original file at assets/logos/doctors-anthem.png
    },
    {
      id: 'fit-india-wheels',
      name: 'Fit India on Wheels',
      sub: 'Fit Kids · High-Altitude Aid',
      icon: 'mountain',
      dossierId: 'fit-india',
      logoImage: 'assets/logos/fit-india.png'
    }
  ],

  contactInfo: {
    title: 'Archive, Media & Institutional Inquiries',
    eyebrow: 'OFFICIAL CONTACTS & AFFILIATED INSTITUTIONS',
    lead:
      'Connect with the offices of Dr. Sunita Dube, MedscapeIndia, and the Aryan Medical & Educational Trust for archival materials, speaking invitations, medical outreach collaborations, and press inquiries.',
    sections: [
      {
        heading: 'Mumbai Office & Helpline',
        text:
          '1102, Sri Krishna Complex, New Link Road, Andheri (West), Mumbai, Maharashtra 400053 · Phone: +91 - (022) 26740000.'
      },
      {
        heading: 'Official Portals & Social Channels',
        text:
          'drsunitadube.com · medscapeindia.com · aryanhospitals.com · Instagram (@drsunitadube_official) · LinkedIn (/in/drsunitadube) · Facebook (Dr.sunita.dube.31).'
      },
      {
        heading: 'Contributing Archival Photographs',
        text:
          'Nine core photographs from drsunitadube.com are already loaded. Remaining optional archival slots are listed in IMAGE_CHECKLIST.md.'
      }
    ],
    facts: [
      { label: 'Mumbai Office', value: '1102, Sri Krishna Complex, Andheri (West), Mumbai 400053' },
      { label: 'Telephone', value: '+91 - (022) 26740000' },
      { label: 'Instagram & LinkedIn', value: '@drsunitadube_official · /in/drsunitadube' },
      { label: 'Facebook & Web', value: 'Dr.sunita.dube.31 · drsunitadube.com' }
    ]
  },

  socialPosts: [
    {
      id: 'sp-1',
      platform: 'instagram',
      author: 'Dr. Sunita Dube',
      handle: '@drsunitadube_official',
      date: 'Pinned Highlight',
      timestamp: '2026-11-20T10:00:00Z',
      caption:
        'Remembering the guiding encouragement of Prof. A.P.J. Abdul Kalam—whose vision inspired our nationwide CPR readiness drives and preventive health mission across India.',
      image: 'assets/images/mosaic-01.jpg',
      url: 'https://www.instagram.com/drsunitadube_official/'
    },
    {
      id: 'sp-2',
      platform: 'linkedin',
      author: 'Dr. Sunita Dube',
      handle: 'MD Radiologist · Chairperson, MedscapeIndia',
      date: 'Featured Update',
      timestamp: '2026-11-18T09:30:00Z',
      caption:
        'Leading Fit India conversations with national thought leaders—strengthening preventive wellness, community health screenings, and Wellness Mission 2030.',
      image: 'assets/images/mosaic-07.jpg',
      url: 'https://www.linkedin.com/in/drsunitadube/'
    },
    {
      id: 'sp-3',
      platform: 'facebook',
      author: 'Dr. Sunita Dube',
      handle: 'Dr.sunita.dube.31 · MedscapeIndia & AMET',
      date: 'Community Drive',
      timestamp: '2026-11-15T14:15:00Z',
      caption:
        'Empowering young citizens with life-saving CPR training in Kurla East, Mumbai—building a CPR-ready, Fit India community together.',
      image: 'assets/images/mosaic-05.jpg',
      url: 'https://www.facebook.com/Dr.sunita.dube.31'
    },
    {
      id: 'sp-4',
      platform: 'instagram',
      author: 'Dr. Sunita Dube',
      handle: '@drsunitadube_official',
      date: 'Fit India',
      timestamp: '2026-11-10T07:00:00Z',
      caption:
        'From hospital corridors to the Tata Mumbai Marathon—fitness and preventive healthcare start with every step we take for our communities.',
      image: 'assets/images/mosaic-03.jpg',
      url: 'https://www.instagram.com/drsunitadube_official/'
    },
    {
      id: 'sp-5',
      platform: 'linkedin',
      author: 'Dr. Sunita Dube',
      handle: 'Managing Director, Aryan Hospital & Dolphiin Healthcare',
      date: 'Frontline Legacy',
      timestamp: '2026-11-05T11:20:00Z',
      caption:
        'Saluting the dedication of our doctors and frontline staff under the We Doctors & FightCorona initiatives—delivering Helpline Seva and 1 Million Mask outreach.',
      image: 'assets/images/mosaic-08.jpg',
      url: 'https://www.linkedin.com/in/drsunitadube/'
    },
    {
      id: 'sp-6',
      platform: 'facebook',
      author: 'Dr. Sunita Dube',
      handle: 'Dr.sunita.dube.31 · Fit India',
      date: 'Marathon Launch',
      timestamp: '2026-10-28T08:45:00Z',
      caption:
        'Launching the Tata Mumbai Marathon movement with physicians, runners, and wellness advocates committed to preventive cardiology and fitness.',
      image: 'assets/images/mosaic-06.jpg',
      url: 'https://www.facebook.com/Dr.sunita.dube.31'
    },
    {
      id: 'sp-7',
      platform: 'linkedin',
      author: 'Dr. Sunita Dube',
      handle: 'MD, DMRE · Healthcare Entrepreneur',
      date: 'Press Feature',
      timestamp: '2026-10-20T16:00:00Z',
      caption:
        'Sharing clear, science-backed public health guidance in Navbharat Times—combating misinformation with practical preventive precautions.',
      image: 'assets/images/mosaic-12.jpg',
      url: 'https://www.linkedin.com/in/drsunitadube/'
    },
    {
      id: 'sp-8',
      platform: 'instagram',
      author: 'Dr. Sunita Dube',
      handle: '@drsunitadube_official',
      date: 'Mission',
      timestamp: '2026-10-12T12:00:00Z',
      caption:
        'Uniting 21 medical specialties under MedscapeIndia and Aryan Medical & Educational Trust for ethical healthcare, maternal dignity, and a healthier India.',
      image: 'assets/images/mosaic-04.jpg',
      url: 'https://www.instagram.com/drsunitadube_official/'
    }
  ]
};
