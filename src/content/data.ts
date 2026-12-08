import type { Doctor, Faq, Practice, Service } from "./types";

/**
 * Sources (checked 2026-12-08):
 *  - Practo profile: https://www.practo.com/bangalore/doctor/aneesh-mk-spine-surgeon
 *  - St. John's Hospital faculty page: https://www.stjohns.in/hospital/faculty-staff/dr-aneesh-mk
 *
 * Only facts stated on those pages are used. `null` = not yet confirmed: the UI
 * shows "To be confirmed" and JSON-LD / llms.txt leave it out.
 * Qualification years are omitted on purpose: the two sources give different years.
 */

export const practice: Practice = {
  // Replaced at runtime by NEXT_PUBLIC_SITE_URL or the host's production URL (see src/lib/content.ts).
  siteUrl: "https://example.com",
  brandName: "Dr Aneesh M K",
  tagline: "Orthopaedic spine and joint care in Bengaluru",
  phone: null,
  whatsapp: null,
  email: null,
  locations: [
    {
      id: "medfine",
      name: "Medfine Hospital",
      streetAddress: "No. 15 & 16, 3rd Cross, 8th Main, Jai Bheema Nagar Main Road, Old Madiwala (near Gangothri Circle)",
      locality: "Bengaluru",
      region: "Karnataka",
      postalCode: null,
      country: "IN",
      mapUrl:
        "https://www.google.com/maps/search/?api=1&query=" +
        encodeURIComponent("Medfine Hospital, Jai Bheema Nagar Main Road, Old Madiwala, Bengaluru"),
      geo: null,
      // Practo lists "Mon - Sat, 06:00 - 08:00" without AM/PM; confirm before publishing.
      hours: null,
    },
    {
      id: "makam",
      name: "Makam Multispecialty Clinic",
      streetAddress: "HSR Layout",
      locality: "Bengaluru",
      region: "Karnataka",
      postalCode: null,
      country: "IN",
      mapUrl: null,
      geo: null,
      hours: null,
    },
  ],
  social: [{ label: "Practo", url: "https://www.practo.com/bangalore/doctor/aneesh-mk-spine-surgeon" }],
  emergencyNote:
    "This website is not for emergencies. If you have a serious injury, severe pain, sudden weakness or numbness, or loss of bladder or bowel control, go to the nearest emergency department or call 112.",
};

export const doctor: Doctor = {
  name: "Aneesh M K",
  honorific: "Dr",
  role: "Orthopaedic & Spine Surgeon",
  shortBio:
    "Dr Aneesh M K is an orthopaedic and spine surgeon in Bengaluru with fellowship training in spine surgery and in spine and joint replacement. His areas of interest are spine surgery, arthroplasty (joint replacement) and complex trauma.",
  bio: [
    "Dr Aneesh M K is an orthopaedic surgeon with a special interest in spine surgery, joint replacement (arthroplasty) and complex trauma. He consults at Medfine Hospital, Old Madiwala, and at Makam Multispecialty Clinic in HSR Layout, Bengaluru, and works as a Senior Resident in Orthopaedics at St. John's Hospital, Bengaluru.",
    "He studied medicine at Vydehi Institute of Medical Sciences and Research Centre and completed his MS in Orthopaedics at JSS, Mysuru. He went on to a fellowship in spine surgery (RGUHS) at the Sanjay Gandhi Institute of Trauma and Orthopaedics, where he also worked as a Senior Resident, and a fellowship in spine and joint replacement at Bhagwan Mahaveer Jain Hospital, Bengaluru.",
    "His approach starts with a careful assessment and a clear explanation of the diagnosis. Many spine and joint problems are managed without surgery, through medication, physiotherapy and activity changes. When surgery is the right option, he explains why, what it involves, and what recovery looks like, so you can decide with confidence.",
  ],
  photo: {
    src: "/images/dr-aneesh-mk.jpg",
    alt: "Dr Aneesh M K, orthopaedic spine surgeon, in navy scrubs with a stethoscope",
    width: 867,
    height: 1280,
  },
  qualifications: [
    { title: "MBBS", institution: "Vydehi Institute of Medical Sciences and Research Centre, Bengaluru", year: null },
    { title: "MS (Orthopaedics)", institution: "JSS, Mysuru", year: null },
    { title: "DNB (Orthopaedics)", institution: null, year: null },
    { title: "Fellowship in Spine Surgery (FRGUHS)", institution: "Sanjay Gandhi Institute of Trauma and Orthopaedics, Bengaluru", year: null },
    { title: "Fellowship in Spine & Joint Replacement (FIJR)", institution: "Bhagwan Mahaveer Jain Hospital, Bengaluru", year: null },
  ],
  registration: "Karnataka Medical Council, Reg. No. 128229",
  yearsOfExperience: "7 years overall (4 as a specialist)",
  memberships: [
    "Indian Orthopaedic Association",
    "Karnataka Orthopaedic Association",
    "Association of Spine Surgeons of India",
    "Minimally Invasive Spine Surgery Conference of India",
    "Bangalore Orthopaedic Society",
    "Bangalore Spine Society",
  ],
  languages: ["English", "Hindi", "Kannada", "Tamil"],
  hospitalAffiliations: ["Medfine Hospital, Bengaluru", "Makam Multispecialty Clinic, Bengaluru", "St. John's Hospital, Bengaluru"],
  focusAreas: ["Spine surgery", "Back and neck problems", "Joint replacement (arthroplasty)", "Complex trauma and fractures"],
};

export const services: Service[] = [
  {
    slug: "spine-surgery",
    title: "Spine Surgery",
    icon: "spine",
    summary:
      "Evaluation and treatment of spine conditions such as disc prolapse, sciatica, spinal stenosis and spine fractures, with surgery considered when non-surgical care is not enough.",
    overview: [
      "The spine supports the body and protects the spinal cord and nerves. Problems such as a slipped (prolapsed) disc, narrowing of the spinal canal (stenosis), instability or fractures can cause back or neck pain, and pain, tingling or weakness in the arms or legs.",
      "Most back and neck pain improves without surgery. Spine surgery is usually considered when there is pressure on nerves that does not settle with treatment, progressive weakness, instability, deformity, or certain fractures. The right option depends on your symptoms, examination and scans.",
    ],
    conditions: ["Lumbar disc prolapse and sciatica", "Cervical disc problems with arm pain", "Lumbar spinal stenosis", "Spondylolisthesis (slipped vertebra)", "Spine fractures", "Degenerative spine disease"],
    whatToExpect: [
      { title: "Assessment", text: "A detailed history and neurological examination, followed by X-rays or an MRI scan when needed." },
      { title: "Non-surgical care first", text: "Medication, physiotherapy, posture and activity advice are usually tried before surgery." },
      { title: "Surgical planning", text: "If surgery is advised, you will be told what the procedure involves, its benefits and risks, and the expected hospital stay." },
      { title: "Recovery", text: "Early mobilisation and a guided rehabilitation plan, with follow-up visits to review progress." },
    ],
    faqs: [
      {
        question: "When should I see a spine surgeon for back pain?",
        answer:
          "See a specialist if back or neck pain lasts more than a few weeks, keeps returning, or comes with pain, numbness or weakness spreading into the arms or legs. Seek emergency care for sudden leg weakness, numbness around the groin, or loss of bladder or bowel control.",
      },
      {
        question: "Does a slipped disc always need surgery?",
        answer:
          "No. Many people with a disc prolapse improve with medication, physiotherapy and time. Surgery is usually considered when nerve pain does not settle, when weakness is getting worse, or in emergencies such as cauda equina syndrome.",
      },
    ],
  },
  {
    slug: "knee-replacement",
    title: "Knee Replacement",
    icon: "knee",
    summary:
      "Assessment and surgical care for advanced knee arthritis when pain limits daily life despite non-surgical treatment.",
    overview: [
      "Knee replacement (knee arthroplasty) replaces the worn joint surfaces of the knee with artificial components. It is usually considered for advanced arthritis when pain and stiffness continue to limit walking, sleep or daily activities after non-surgical treatment has been tried.",
      "Both total and partial knee replacement exist. Which one suits you, or whether surgery is needed at all, depends on your examination, X-rays, age, activity level and overall health.",
    ],
    conditions: ["Knee osteoarthritis", "Rheumatoid arthritis of the knee", "Post-traumatic knee arthritis", "Knee deformity (bow legs / knock knees) from arthritis"],
    whatToExpect: [
      { title: "Consultation", text: "History, examination and X-rays to understand the cause and severity of knee pain." },
      { title: "Non-surgical options first", text: "Medication, physiotherapy, weight management and activity changes are usually discussed before surgery." },
      { title: "Planning", text: "If surgery is recommended, you will be told about the procedure, risks, hospital stay and pre-operative tests." },
      { title: "Recovery", text: "Physiotherapy starts early. Recovery time varies from person to person, and progress is reviewed at follow-up visits." },
    ],
    faqs: [
      {
        question: "When should I consider knee replacement?",
        answer:
          "It is usually considered when arthritis causes persistent pain and stiffness that limits daily activities, and non-surgical treatment has not helped enough. An orthopaedic assessment with X-rays is needed to decide.",
      },
      {
        question: "How long does recovery take after knee replacement?",
        answer:
          "Recovery varies between individuals. Many people begin walking with support soon after surgery and continue physiotherapy for several weeks. Your surgeon will give you a timeline based on your health and the type of surgery.",
      },
    ],
  },
  {
    slug: "hip-replacement",
    title: "Hip Replacement",
    icon: "hip",
    summary:
      "Evaluation and treatment of hip arthritis and other hip conditions that cause pain, stiffness or limping.",
    overview: [
      "Hip replacement (hip arthroplasty) replaces a damaged hip joint with artificial components. It may be considered for advanced hip arthritis, avascular necrosis of the femoral head, or certain hip fractures.",
      "Not every painful hip needs surgery. Pain felt around the hip can also come from the spine or surrounding tendons, so a thorough examination comes first.",
    ],
    conditions: ["Hip osteoarthritis", "Avascular necrosis (AVN) of the hip", "Hip fractures", "Inflammatory arthritis of the hip"],
    whatToExpect: [
      { title: "Diagnosis", text: "Examination and imaging to find the source of hip or groin pain." },
      { title: "Treatment options", text: "Non-surgical care is discussed where appropriate. If surgery is advised, the type of implant and approach are explained." },
      { title: "Hospital stay", text: "You will be told what to expect before, during and after admission." },
      { title: "Rehabilitation", text: "A guided physiotherapy programme helps you regain walking and independence." },
    ],
    faqs: [
      {
        question: "Is groin pain a sign of a hip problem?",
        answer:
          "Often, yes. Hip joint problems commonly cause pain in the groin or front of the thigh. Pain on the outer side of the hip or buttock can have other causes, including the lower back, so an examination is needed.",
      },
    ],
  },
  {
    slug: "fracture-trauma-care",
    title: "Fracture & Trauma Care",
    icon: "fracture",
    summary:
      "Treatment of broken bones and joint injuries, from plaster casts to surgical fixation when needed.",
    overview: [
      "Fractures are treated to help the bone heal in a good position so the limb works well afterwards. Many fractures heal in a cast or brace; others need surgery with plates, screws, nails or wires.",
      "Older adults with weaker bones (osteoporosis) are more prone to fractures, especially of the hip, wrist and spine, and may benefit from a bone-health assessment as well.",
    ],
    conditions: ["Wrist and forearm fractures", "Hip fractures", "Ankle fractures", "Fractures in children", "Osteoporotic fractures"],
    whatToExpect: [
      { title: "Immediate care", text: "For a serious injury, go to the emergency department first." },
      { title: "Assessment", text: "X-rays, and sometimes a CT scan, to understand the fracture." },
      { title: "Treatment", text: "Casting, bracing or surgical fixation, depending on the fracture." },
      { title: "Follow-up", text: "Regular reviews and X-rays to check healing, followed by physiotherapy." },
    ],
    faqs: [
      {
        question: "How do I know if a bone is broken?",
        answer:
          "Signs include severe pain, swelling, bruising, deformity, and being unable to use or put weight on the limb. Only an X-ray can confirm a fracture, so get the injury checked promptly.",
      },
    ],
  },
  {
    slug: "osteoarthritis-joint-pain",
    title: "Osteoarthritis & Joint Pain",
    icon: "joint",
    summary:
      "Diagnosis and step-by-step management of osteoarthritis and joint pain, from lifestyle and physiotherapy to joint replacement when needed.",
    overview: [
      "Osteoarthritis is wear of the cartilage that cushions the ends of bones in a joint. It commonly affects the knees, hips and spine, causing pain, stiffness and reduced movement.",
      "Treatment usually starts with weight management, exercise and physiotherapy, and pain relief. Bone health factors, such as vitamin D levels, may also be checked. Joint replacement is considered for advanced arthritis that continues to limit daily life.",
    ],
    conditions: ["Knee osteoarthritis", "Hip osteoarthritis", "Spinal arthritis (spondylosis)", "Joint pain and stiffness", "Vitamin D deficiency affecting bones and muscles"],
    whatToExpect: [
      { title: "Assessment", text: "Examination and X-rays to confirm the diagnosis and its severity; blood tests when relevant." },
      { title: "Conservative care", text: "Exercise, physiotherapy, weight management and medication tailored to you." },
      { title: "Review", text: "Progress is reviewed and treatment adjusted. Surgery is discussed only if symptoms remain severe." },
    ],
    faqs: [
      {
        question: "Can osteoarthritis be managed without surgery?",
        answer:
          "Often, yes, especially in earlier stages. Exercise, physiotherapy, weight management and pain relief help many people. Joint replacement is usually considered only when advanced arthritis continues to limit daily activities.",
      },
    ],
  },
];

/** General FAQs shown on the FAQ page and home page. Answers are general information, not personal medical advice. */
export const generalFaqs: Faq[] = [
  {
    question: "What does an orthopaedic spine surgeon treat?",
    answer:
      "An orthopaedic spine surgeon diagnoses and treats conditions of the spine and the wider musculoskeletal system, including back and neck pain, disc problems, spinal stenosis, spine fractures, arthritis and other joint problems. Many of these conditions are treated without surgery.",
  },
  {
    question: "Where does Dr Aneesh M K consult?",
    answer:
      "He consults at Medfine Hospital, Old Madiwala (near Gangothri Circle), and at Makam Multispecialty Clinic, HSR Layout, Bengaluru. Please contact the clinic to confirm timings before your visit.",
  },
  {
    question: "Which languages does Dr Aneesh M K speak?",
    answer: "English, Hindi, Kannada and Tamil.",
  },
  {
    question: "What should I bring to my first appointment?",
    answer:
      "Bring any previous X-rays, MRI or CT scans and reports, a list of the medicines you take, prior surgery records, and your ID. Wear loose clothing so the affected joint can be examined easily.",
  },
  {
    question: "Does seeing an orthopaedic surgeon mean I will need surgery?",
    answer:
      "No. Many bone and joint problems are managed with medicines, physiotherapy, bracing, injections or lifestyle changes. Surgery is discussed when it is likely to help more than non-surgical care.",
  },
  {
    question: "How do I book an appointment?",
    answer:
      "Use the appointment form on this website, or call the clinic. The team will contact you to confirm a time. Requests sent through the website are not confirmed until the clinic contacts you.",
  },
  {
    question: "When should I go to the emergency department instead?",
    answer:
      "Go to the nearest emergency department for a suspected broken bone with deformity, an open wound over an injury, severe pain, numbness or weakness, or an injury after a major accident.",
  },
];
