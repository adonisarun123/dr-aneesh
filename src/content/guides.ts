import type { Guide, GuideCategory } from "./types";

/**
 * Patient guides.
 * ⚠️ All guides below are DRAFTS written as general patient information. They must
 * be reviewed by Dr Aneesh M K before publishing: set `status: "reviewed"`, and fill
 * `reviewedAt` and `publishedAt`. Drafts are shown with a banner, marked noindex,
 * and left out of the sitemap, RSS feed and llms.txt.
 */

export const guideCategories: GuideCategory[] = [
  { slug: "spine", title: "Spine", description: "Back pain, neck pain, sciatica and other spine conditions." },
  { slug: "joints", title: "Joints & Arthritis", description: "Osteoarthritis, joint pain and joint replacement." },
  { slug: "fractures-bone-health", title: "Fractures & Bone Health", description: "Broken bones, recovery and keeping bones strong." },
];

export const guides: Guide[] = [
  {
    slug: "sciatica-causes-symptoms-when-to-see-a-specialist",
    title: "Sciatica: causes, symptoms and when to see a specialist",
    description:
      "What sciatica is, why it happens, how it is usually treated, and the warning signs that mean you should get checked promptly.",
    category: "spine",
    status: "draft",
    publishedAt: null,
    reviewedAt: null,
    readingMinutes: 5,
    relatedServices: ["spine-surgery"],
    keyTakeaways: [
      "Sciatica is pain that travels along the sciatic nerve, from the lower back or buttock down the leg.",
      "A slipped (prolapsed) disc pressing on a nerve root is a common cause.",
      "Many people improve with time, activity and physiotherapy; surgery is considered only for some.",
      "Leg weakness, numbness around the groin, or bladder or bowel changes need urgent care.",
    ],
    body: [
      { type: "h2", text: "What is sciatica?" },
      {
        type: "p",
        text: "Sciatica is a description of symptoms rather than a diagnosis. It refers to pain that runs from the lower back or buttock down the back or side of the leg, sometimes into the foot. It may come with tingling, numbness or a feeling of weakness. It usually affects one leg.",
      },
      { type: "h2", text: "Common causes" },
      {
        type: "ul",
        items: [
          "A prolapsed (slipped or herniated) disc in the lower back pressing on a nerve root",
          "Narrowing of the spinal canal (lumbar spinal stenosis), more common with age",
          "A vertebra slipping forward on the one below (spondylolisthesis)",
          "Less commonly, other causes that a doctor will look for during the examination",
        ],
      },
      { type: "h2", text: "How it is diagnosed" },
      {
        type: "p",
        text: "Diagnosis starts with your history and a physical and neurological examination, checking strength, sensation and reflexes in the legs. Many people do not need a scan straight away. An MRI scan is usually considered if symptoms are severe, are not settling, or if there are worrying signs.",
      },
      { type: "h2", text: "Treatment options" },
      {
        type: "p",
        text: "For many people, sciatica caused by a disc improves over weeks to a few months. Staying as active as comfortable is generally better than bed rest. Treatment may include pain relief, physiotherapy and exercises, and advice on posture and activity.",
      },
      {
        type: "p",
        text: "Surgery may be discussed if severe nerve pain does not improve with non-surgical treatment, if weakness is getting worse, or in emergencies. The aim of surgery is to relieve pressure on the affected nerve. Your surgeon will explain the options, benefits and risks for your situation.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Seek emergency care straight away if you have numbness around the groin or buttocks, new difficulty passing urine or controlling your bladder or bowels, or weakness in both legs. These can be signs of cauda equina syndrome, which needs urgent treatment.",
      },
      { type: "h2", text: "When to see a specialist" },
      {
        type: "ul",
        items: [
          "Leg pain that is severe or not improving after a few weeks",
          "Numbness, tingling or weakness in the leg or foot",
          "Symptoms that keep coming back",
          "Pain that stops you working, sleeping or doing daily activities",
        ],
      },
    ],
  },
  {
    slug: "back-pain-red-flags",
    title: "Back pain red flags: when to seek urgent care",
    description:
      "Most back pain is not serious and settles with time. These are the warning signs that mean you should see a doctor promptly or go to the emergency department.",
    category: "spine",
    status: "draft",
    publishedAt: null,
    reviewedAt: null,
    readingMinutes: 4,
    relatedServices: ["spine-surgery"],
    keyTakeaways: [
      "Most episodes of low back pain are not caused by serious disease and improve within weeks.",
      "Certain symptoms, called red flags, need prompt medical assessment.",
      "Bladder or bowel changes, groin numbness or leg weakness need emergency care.",
    ],
    body: [
      { type: "h2", text: "Most back pain is not serious" },
      {
        type: "p",
        text: "Back pain is very common. In most people it comes from the muscles, ligaments, discs or joints of the spine and gets better over days to weeks. Keeping gently active, using simple pain relief as advised, and returning to normal activity gradually usually helps.",
      },
      { type: "h2", text: "Go to the emergency department if you have" },
      {
        type: "ul",
        items: [
          "Numbness or tingling around the genitals, buttocks or inner thighs",
          "New difficulty passing urine, or loss of bladder or bowel control",
          "Weakness in one or both legs that is getting worse",
          "Back pain after a significant fall, accident or injury",
        ],
      },
      { type: "h2", text: "See a doctor soon if you have" },
      {
        type: "ul",
        items: [
          "Back pain with fever or feeling generally unwell",
          "Unexplained weight loss",
          "A history of cancer",
          "Pain that is constant and worse at night or when lying down",
          "Back pain starting at a young age or after age 50 without an obvious cause",
          "Long-term steroid use or known osteoporosis, especially after a minor fall",
        ],
      },
      {
        type: "callout",
        tone: "info",
        text: "Red flags do not mean something serious is definitely wrong. They mean a doctor should examine you to rule out conditions that need specific treatment.",
      },
      { type: "h2", text: "When to book a specialist appointment" },
      {
        type: "p",
        text: "If your back pain has not improved after several weeks, keeps returning, or comes with pain, numbness or tingling down the leg or arm, an assessment by an orthopaedic or spine specialist can help find the cause and plan treatment.",
      },
    ],
  },
  {
    slug: "preparing-for-knee-replacement",
    title: "Preparing for knee replacement: a patient checklist",
    description:
      "Practical steps to prepare for knee replacement surgery, from medical checks and home preparation to what to expect in the first weeks of recovery.",
    category: "joints",
    status: "draft",
    publishedAt: null,
    reviewedAt: null,
    readingMinutes: 6,
    relatedServices: ["knee-replacement", "osteoarthritis-joint-pain"],
    keyTakeaways: [
      "Good preparation can make your hospital stay and recovery smoother.",
      "Pre-operative tests check that you are fit for surgery and anaesthesia.",
      "Preparing your home before surgery reduces the risk of falls.",
      "Physiotherapy is a central part of recovery.",
    ],
    body: [
      { type: "h2", text: "Before surgery: medical preparation" },
      {
        type: "ul",
        items: [
          "Attend your pre-operative assessment. Blood tests, an ECG and other tests may be needed.",
          "Bring a complete list of your medicines. Some, such as blood thinners, may need to be stopped or adjusted; only do this as advised by your doctors.",
          "Tell your team about diabetes, heart or lung problems, allergies and previous anaesthetic reactions.",
          "If you smoke, stopping before surgery can help healing.",
          "Get any dental problems or skin infections treated beforehand, as infection elsewhere can delay surgery.",
        ],
      },
      { type: "h2", text: "Preparing your home" },
      {
        type: "ul",
        items: [
          "Clear walkways and remove loose rugs and cables to prevent falls.",
          "Set up a firm chair with armrests at a comfortable height.",
          "Keep everyday items within easy reach to avoid bending and stretching.",
          "Consider a raised toilet seat, grab rails and a shower chair.",
          "Arrange for someone to help at home for the first days after discharge.",
        ],
      },
      { type: "h2", text: "What to bring to hospital" },
      {
        type: "ul",
        items: [
          "Previous X-rays, scans and medical reports",
          "Your medicines in their original packs",
          "Loose, comfortable clothing and well-fitting, non-slip footwear",
          "Your walker or crutches if you have already been given them",
        ],
      },
      { type: "h2", text: "After surgery" },
      {
        type: "p",
        text: "Physiotherapy usually begins soon after surgery. You will be shown exercises to improve movement and strength and how to walk safely with support. Recovery varies between people; your team will give you a plan and review your progress at follow-up visits.",
      },
      {
        type: "callout",
        tone: "warning",
        text: "Contact your doctor promptly if you notice increasing redness, swelling, discharge from the wound, fever, calf pain or swelling, or sudden breathlessness after surgery.",
      },
    ],
  },
  {
    slug: "hip-fractures-in-older-adults",
    title: "Hip fractures in older adults: what families should know",
    description:
      "Why hip fractures happen in older adults, how they are usually treated, and how families can support recovery and help prevent further falls.",
    category: "fractures-bone-health",
    status: "draft",
    publishedAt: null,
    reviewedAt: null,
    readingMinutes: 5,
    relatedServices: ["fracture-trauma-care", "hip-replacement"],
    keyTakeaways: [
      "Hip fractures in older adults are usually caused by a fall, often with weakened bones (osteoporosis).",
      "Most hip fractures are treated with surgery so the person can get moving again.",
      "Early mobilisation and rehabilitation are important for recovery.",
      "Preventing falls and checking bone health can reduce the risk of another fracture.",
    ],
    body: [
      { type: "h2", text: "Why hip fractures happen" },
      {
        type: "p",
        text: "In older adults, a hip fracture is usually a break near the top of the thigh bone (femur) after a fall. Bones weakened by osteoporosis break more easily, so even a minor fall can cause a fracture.",
      },
      { type: "h2", text: "Signs of a hip fracture" },
      {
        type: "ul",
        items: [
          "Pain in the hip or groin after a fall",
          "Being unable to stand or put weight on the leg",
          "The injured leg may look shorter or turned outwards",
        ],
      },
      {
        type: "callout",
        tone: "warning",
        text: "If you suspect a hip fracture, do not try to walk the person. Keep them comfortable and seek emergency care.",
      },
      { type: "h2", text: "How it is treated" },
      {
        type: "p",
        text: "Most hip fractures are treated with surgery. Depending on the type of fracture and the person's health, this may mean fixing the bone with screws, a plate or a nail, or replacing part or all of the hip joint. The goal is to reduce pain and help the person get out of bed and walking again as soon as it is safe.",
      },
      { type: "h2", text: "Supporting recovery" },
      {
        type: "ul",
        items: [
          "Encourage the exercises and walking practice recommended by the physiotherapist.",
          "Make sure the person eats and drinks well; good nutrition supports healing.",
          "Watch for confusion, chest symptoms, wound problems or calf swelling, and tell the care team.",
          "Prepare the home to make it safer before discharge.",
        ],
      },
      { type: "h2", text: "Preventing another fracture" },
      {
        type: "ul",
        items: [
          "Ask about a bone-health assessment, including whether osteoporosis treatment is needed.",
          "Review medicines that can cause dizziness or drowsiness with a doctor.",
          "Have eyesight checked and use good lighting at home, especially at night.",
          "Remove trip hazards and consider grab rails in the bathroom.",
        ],
      },
    ],
  },
];
