// Change the domain here (one place). Sitemap, canonical and Open Graph URLs all use it.
export const SITE = 'https://www.munnetramacademy.in';
export const PHONE = '63812 16369', TEL = '+916381216369', PHONE2 = '95976 65269', TEL2 = '+919597665269', EMAIL = 'munnetram06@gmail.com';
export const WA = 'https://wa.me/916381216369';
export const wa = t => WA + '?text=' + encodeURIComponent(t);
// img = file in /public (change the extension here if yours is .png / .webp)
const C = (name, slug, intro, m, img) => ({ name, slug, intro, img, modules: m.split(';').map(s => s.trim()) });
export const courses = [
    C('AI Engineering Course', 'ai-engineering', 'Build and deploy AI applications.', 'Python and math basics; Machine learning; Deep learning with PyTorch; Generative AI and LLMs; RAG and AI agents; Deployment and MLOps; Capstone project', '/AI.avif'),
    C('Cyber Security Course', 'cyber-security', 'Learn to defend systems with ethical lab practice.', 'Networking and Linux; Threats and cryptography; Network security; Ethical hacking in authorised labs; Web security and OWASP Top 10; SIEM and incident response; Compliance and capstone', '/cyber.webp'),
    C('Bioinformatics and Computational Biology Course', 'bioinformatics-computational-biology', 'Analyse biological data with code.', 'Molecular biology and databases; Linux, Python and R; Alignment, BLAST and phylogenetics; NGS and RNA-Seq; Protein structure and docking; Biostatistics and ML; Capstone project', '/bioinformatics.webp'),
    C('Robotics Course', 'robotics', 'Learn how robots sense, decide and move.', 'Mechanics and electronics; Arduino and Raspberry Pi; Sensors and motors; Kinematics and PID control; ROS 2 and Gazebo; Vision and navigation; Capstone project', '/robot.jpg'),
    C('GIS and Remote Sensing Course', 'gis-remote-sensing', 'Map, analyse and interpret spatial data using satellite imagery.', 'GIS fundamentals and coordinate systems; QGIS and spatial databases; Remote sensing principles; Satellite image processing; Spatial analysis and mapping; Google Earth Engine and Python; Capstone project', '/GIS.jpg'),
    C('Clinical Genomics Course', 'clinical-genomics', 'Analyse and interpret genomes for healthcare.', 'Human genetics; Sequencing technologies; NGS analysis and variant calling; Annotation with ClinVar, gnomAD, OMIM; ACMG/AMP interpretation and reporting; Cancer, rare disease and pharmacogenomics; Ethics, privacy and capstone', '/genomics.jpg')
];
export const why = [['Industry-experienced professionals', 'Learn from working industry professionals, not just theory.'], ['Project-oriented training', 'Hands-on assignments and real-world projects.'], ['Structured Online Learning', 'Study online from anywhere in Tamilnadu.'], ['Multiple domains', 'Choose from courses across several training domains.'], ['Real-world and career focus', 'Skills aligned with industry needs and career goals.'], ['Career guidance', 'Support to help you plan your next career step.']];

export const steps = ['Choose course', 'Contact us', 'Join online', 'Complete projects', 'Certificate upon successful course completion'];

export const domains = ['AI & Emerging Technologies', 'Cyber Security & Digital Safety', 'Bioinformatics & Computational Biology', 'Clinical Genomics & Healthcare Technology', 'Robotics & Intelligent Automation', 'GIS, Remote Sensing & Geospatial Technology'];

export const faqs = [['Are the classes online?', 'Yes. All training is delivered online and is available Across Tamilnadu.'], ['Will I get a certificate?', 'Completion certificates are provided for eligible learners.'], ['Who are the trainers?', 'Our trainers are experienced working professionals.'], ['What are the fees and batch dates?', 'Please contact us for fees and batch details.']];
export const offer = ['Industry-oriented training', 'Expert-led sessions by working professionals', 'Hands-on assignments and real-world projects', 'Online flexibility', 'Career guidance', 'Completion certificates for eligible learners'];