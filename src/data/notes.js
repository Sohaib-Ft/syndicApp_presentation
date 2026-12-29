import { BRAND_NAME } from '../config';

/**
 * Speaker notes for Presenter Mode (press N to show/hide).
 * Written in clear, simple English (60-90 words per slide) for smooth live delivery.
 */
export const SPEAKER_NOTES = {
  hero: {
    slideNumber: 1,
    title: 'Introduction',
    script: `Good morning everyone. My name is Sohaib Fettah, and with me is Yassine Rhamady. We are full stack developer students at EMSI Moulay Youssef. Today we want to present our startup project, ${BRAND_NAME}. Our slogan is "Simplify, Digitalize, Manage." It is a modern web platform designed to help residential buildings in Morocco manage their daily syndic work easily. Instead of using paper and messy messages, everything moves into one clear online space.`,
  },
  sommaire: {
    slideNumber: 2,
    title: 'Table of Contents',
    script: `Before we dive in, here is our presentation roadmap shown as a seven-floor residential building. First, we will explain the problem and our solution. Second, we will present our logo and slogan. Third, we will share an honest SWOT analysis. Fourth, we will cover our 4 Ps marketing mix. Fifth, we will compare direct and indirect competitors. Sixth, we will demonstrate our live prototype and innovation. Finally, we will conclude with our roadmap and recommendations.`,
  },
  'problem-solution': {
    slideNumber: 3,
    title: 'Problem and Solution',
    script: `Let us start with the problem. Today, many Moroccan residential buildings still manage their finances on paper, in Excel sheets, or inside WhatsApp groups. As a result, unpaid fees are hard to track, documents get lost, and residents often feel there is no transparency. ${BRAND_NAME} solves this by offering one shared platform. The syndic can track fees, record expenses, resolve complaints, and archive important documents in seconds.`,
  },
  'logo-slogan': {
    slideNumber: 4,
    title: 'Logo and Slogan',
    script: `Here is our brand identity. Our icon combines a clean residential building inside a warm amber square, representing community and energy, paired with deep navy blue for trust and professionalism. Note that our login screen currently says SyndicPro, and we can switch the brand name easily. Our slogan has three clear steps: Simplify for every resident, Digitalize to leave paper behind, and Manage with full daily control.`,
  },
  swot: {
    slideNumber: 5,
    title: 'SWOT Analysis',
    script: `Now let us look honestly at our SWOT analysis. Our main strengths are a local Moroccan focus, a modern tech stack, and a simple interface. However, we also have clear weaknesses: the brand is new, we are a small founding team, we have no paying customers yet, and online payment is not finished. On the outside, growing digitalization creates big opportunities, while slow user adoption and payment trust remain real threats.`,
  },
  'marketing-mix': {
    slideNumber: 6,
    title: 'Marketing Mix (4 Ps)',
    script: `Next is our 4 Ps marketing strategy. For Product, we offer six core features plus a fourteen-day free trial. For Price, we plan three clear tiers: Free Trial, Premium at ninety-nine dirhams per month, and Business at two hundred forty-nine dirhams per month. For Place, it works in any web browser, with a mobile app planned later. Finally, for Promotion, we will combine SEO guides, social media, local partnerships, and free demos.`,
  },
  competitors: {
    slideNumber: 7,
    title: 'Competitors',
    script: `When we look at the market, we face two types of competition. As a direct Moroccan competitor, Syndic 212 offers local management from six dirhams per lot per month, with manual receipt upload instead of direct online checkout. Indirect competitors include Excel, WhatsApp, and traditional syndic offices. Excel and WhatsApp are free, but they waste time and hide data. Our goal is to stand out by staying local, simple, and truly all-in-one.`,
  },
  prototype: {
    slideNumber: 8,
    title: 'Prototype Demo',
    script: `This is not only an idea; the prototype is already built and deployed online. On the frontend I used React and Tailwind CSS, backed by Express.js and PostgreSQL on Neon, hosted on Vercel and Fly.io. You can see the real screens here: login, analytics dashboard, monthly payments tracking, and building charges. Note that the numbers shown here, like ten apartments and ninety-nine percent reliability, are demo data for testing.`,
  },
  innovation: {
    slideNumber: 9,
    title: 'Innovation',
    script: `What makes ${BRAND_NAME} innovative for our local market? First, it is built specifically for Morocco, with local payment methods like CMI in mind. Second, it uses a multi-tenant architecture so many buildings run safely on one system. Third, it replaces scattered tools with one unified workflow. Finally, our planned automation roadmap will add automatic payment reminders, SMS alerts, and helpful AI summaries in the future.`,
  },
  recommendation: {
    slideNumber: 10,
    title: 'Roadmap and Risks',
    script: `Starting now in December twenty twenty-six, here is my five-step action plan. Step one is running free pilot tests with a few buildings to gather real feedback. Step two is integrating CMI or PayDunya for online payments. Step three is improving the interface. Step four is launching paid plans and local partnerships. Step five is building a mobile app and SMS alerts. To reduce risks, we offer a free trial and personal support.`,
  },
  conclusion: {
    slideNumber: 11,
    title: 'Summary & Q&A',
    script: `To conclude, managing residential buildings in Morocco does not have to stay manual and stressful. ${BRAND_NAME} brings fees, charges, complaints, and documents together in one simple web application. My immediate next step is testing with pilot buildings and finishing online payment integration. I will now be very happy to answer any questions you may have.`,
  },
  closing: {
    slideNumber: 12,
    title: 'Thank You',
    script: `Thank you very much for your time and attention today. With ${BRAND_NAME}, your residential building is truly in good hands.`,
  },
};
