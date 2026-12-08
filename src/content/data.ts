import type { Doctor, Faq, Practice, Service } from "./types";

/**
 * ⚠️ PLACEHOLDER CONTENT
 * Every `null` below is a detail still to be confirmed by Dr Aneesh M K's practice.
 * Do not fill these in with guesses: wrong credentials or addresses on a medical
 * site are a real risk to patients and to the practice.
 *
 * The service list is a DRAFT of common orthopaedic areas. Remove or edit any
 * service the doctor does not offer before launch.
 */

export const practice: Practice = {
  // Replaced by NEXT_PUBLIC_SITE_URL at runtime when set (see src/lib/content.ts).
  siteUrl: "https://example.com",
  brandName: "Dr Aneesh M K",
  tagline: "Orthopaedic care focused on getting you moving again",
  phone: null,
  whatsapp: null,
  email: null,
  locations: [
    {
      id: "primary",
      name: null,
      streetAddress: null,
      locality: null,
      region: null,
      postalCode: null,
      country: "IN",
      mapUrl: null,
      geo: null,
      hours: null,
    },
  ],
  social: [],
  emergencyNote:
    "This website is not for emergencies. If you have a serious injury, severe pain, numbness, or cannot bear weight, go to the nearest emergency department or call 112.",
};

export const doctor: Doctor = {
  name: "Aneesh M K",
  honorific: "Dr",
  role: "Orthopaedic Surgeon",
  shortBio:
    "Dr Aneesh M K is an orthopaedic surgeon who treats bone, joint, ligament and muscle problems, from sports injuries and fractures to long-standing joint pain.",
  bio: [
    "Dr Aneesh M K is an orthopaedic surgeon. Orthopaedics is the branch of medicine that cares for the musculoskeletal system: bones, joints, ligaments, tendons and muscles.",
    "His approach starts with a careful assessment and a clear explanation of the diagnosis. Many conditions are managed without surgery, through medication, physiotherapy and activity changes. When surgery is the right option, he will explain why, what it involves, and what recovery looks like, so you can decide with confidence.",
    // TODO(practice): add training history, hospital roles and areas of special interest.
  ],
  photo: null,
  qualifications: null,
  registration: null,
  yearsOfExperience: null,
  memberships: null,
  languages: null,
  hospitalAffiliations: null,
  focusAreas: [
    "Knee and hip problems",
    "Sports and ligament injuries",
    "Fractures and trauma",
    "Shoulder and elbow conditions",
  ],
};

export const services: Service[] = [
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
    slug: "arthroscopy",
    title: "Arthroscopy (Keyhole Surgery)",
    icon: "arthroscopy",
    summary:
      "Minimally invasive keyhole procedures to diagnose and treat problems inside the knee, shoulder and other joints.",
    overview: [
      "Arthroscopy uses a small camera and fine instruments passed through small incisions to look inside a joint and treat problems such as torn cartilage or ligaments.",
      "Because the cuts are small, arthroscopy can mean less soft-tissue disruption than open surgery. Whether it is suitable depends on the specific problem.",
    ],
    conditions: ["Meniscus tears", "ACL and other ligament injuries", "Shoulder rotator cuff tears", "Recurrent shoulder dislocation", "Loose bodies in a joint"],
    whatToExpect: [
      { title: "Assessment", text: "Examination and usually an MRI scan to identify the injury." },
      { title: "Procedure", text: "Usually performed under anaesthesia through small incisions." },
      { title: "Recovery", text: "A rehabilitation plan is tailored to the repair performed; ligament reconstructions need longer rehab than simple procedures." },
    ],
    faqs: [
      {
        question: "Is arthroscopy a major surgery?",
        answer:
          "Arthroscopy is minimally invasive, but it is still surgery performed under anaesthesia. The recovery depends on what is repaired. A simple procedure differs a lot from a ligament reconstruction.",
      },
    ],
  },
  {
    slug: "sports-injuries",
    title: "Sports Injuries",
    icon: "sports",
    summary:
      "Diagnosis and treatment of ligament, tendon, cartilage and muscle injuries, with a focus on a safe return to activity.",
    overview: [
      "Sports injuries range from sprains and strains to ligament tears and cartilage damage. They affect athletes and active people of all ages.",
      "Treatment is matched to the injury and your goals. Many injuries recover with rest, bracing and physiotherapy; some, such as complete ligament tears in active people, may need surgical repair or reconstruction.",
    ],
    conditions: ["ACL and PCL tears", "Meniscus injuries", "Ankle sprains and instability", "Tennis and golfer's elbow", "Shoulder instability"],
    whatToExpect: [
      { title: "Early assessment", text: "Prompt examination helps avoid further damage." },
      { title: "Imaging if needed", text: "X-ray or MRI to confirm the diagnosis." },
      { title: "Personalised plan", text: "Non-surgical or surgical treatment, guided by the injury and your activity goals." },
      { title: "Return to sport", text: "Staged rehabilitation before returning to full activity." },
    ],
    faqs: [
      {
        question: "Do all ACL tears need surgery?",
        answer:
          "No. The decision depends on the knee's stability, other injuries, your age and your activity goals. Some people do well with structured physiotherapy; active people who do pivoting sports are more often advised reconstruction.",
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
    slug: "shoulder-elbow",
    title: "Shoulder & Elbow",
    icon: "shoulder",
    summary:
      "Care for shoulder pain, stiffness and instability, and elbow problems such as tendon pain and injuries.",
    overview: [
      "The shoulder is the most mobile joint in the body, which also makes it prone to injury and wear. Common problems include rotator cuff injuries, frozen shoulder and dislocations.",
      "Treatment often begins with physiotherapy and medication. Injections or keyhole surgery may be considered when symptoms persist.",
    ],
    conditions: ["Frozen shoulder", "Rotator cuff tears", "Shoulder impingement", "Shoulder dislocation", "Tennis elbow"],
    whatToExpect: [
      { title: "Examination", text: "Movement and strength testing to locate the problem." },
      { title: "Imaging", text: "X-ray, ultrasound or MRI when needed." },
      { title: "Treatment", text: "Physiotherapy-led care first in most cases; surgical options are explained if needed." },
    ],
    faqs: [
      {
        question: "What is frozen shoulder?",
        answer:
          "Frozen shoulder (adhesive capsulitis) is a condition where the shoulder capsule becomes inflamed and tight, causing pain and stiffness. It often improves over time with physiotherapy and pain management.",
      },
    ],
  },
];

/** General FAQs shown on the FAQ page and home page. Answers are general information, not personal medical advice. */
export const generalFaqs: Faq[] = [
  {
    question: "What does an orthopaedic surgeon treat?",
    answer:
      "An orthopaedic surgeon diagnoses and treats conditions of the bones, joints, ligaments, tendons and muscles. This includes fractures, arthritis, sports injuries, back and neck problems, and joint pain. Many conditions are treated without surgery.",
  },
  {
    question: "Do I need a referral to see Dr Aneesh M K?",
    answer:
      "Referral requirements depend on where you are seen. Please contact the clinic to confirm before your visit.",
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
