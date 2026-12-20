export interface Project {
  id: string
  name: string
  repo: string
  summary: string
  detail: string
  stack: string[]
  screens: { image: string; label: string; alt: string }[]
}

export const projects: Project[] = [
  {
    id: 'pdfmind',
    name: 'PDFMind',
    repo: 'https://github.com/challau/Pdfmind',
    summary: 'Ask questions across PDFs and jump to the exact page behind each answer.',
    detail:
      'PDFMind searches the selected files for relevant passages, checks quotes against the original text and opens citations in a side-by-side reader. On a phone, the reader slides over the conversation.',
    stack: ['Flutter', 'FastAPI', 'Qdrant', 'React', 'Node.js', 'MongoDB'],
    screens: [
      { image: 'pdfmind', label: 'Home', alt: 'PDFMind upload and sample document options' },
      { image: 'reader', label: 'Workspace', alt: 'Chat and the source document open side by side' },
      { image: 'chat', label: 'Mobile chat', alt: 'Mobile conversation with page citations' },
      {
        image: 'source',
        label: 'Mobile reader',
        alt: 'Supporting quote and page two in the mobile reader',
      },
    ],
  },
  {
    id: 'medcare',
    name: 'MedCare',
    repo: 'https://github.com/challau/MedCare',
    summary: 'A pharmacy storefront with product search, saved addresses and order history.',
    detail:
      'Shoppers can browse a sample catalog, manage their cart, save Indian delivery addresses and review past orders. The checkout uses Razorpay in test mode.',
    stack: ['Flutter', 'Node.js', 'MongoDB', 'Express', 'Razorpay'],
    screens: [
      {
        image: 'medcare',
        label: 'Storefront',
        alt: 'MedCare desktop storefront with categories and deals',
      },
      { image: 'tablet', label: 'Tablet', alt: 'MedCare tablet layout' },
      { image: 'pharmacy', label: 'Mobile', alt: 'Single-column mobile storefront' },
      { image: 'checkout', label: 'Checkout', alt: 'MedCare checkout and order summary' },
    ],
  },
  {
    id: 'trip',
    name: 'TripPilot AI',
    repo: 'https://github.com/challau/TripPilot-AI',
    summary: 'Plan a trip in chat, adjust each day’s itinerary and track expenses against a budget.',
    detail:
      'Travellers can compare destinations, preview an itinerary before signing up and ask the assistant to change one activity at a time. A separate expense ledger keeps estimates intact as the trip unfolds.',
    stack: ['React', 'Express', 'MongoDB', 'Ollama', 'WebLLM'],
    screens: [
      { image: 'trip', label: 'Planner', alt: 'TripPilot destination search and trip planner' },
      { image: 'itinerary', label: 'Itinerary', alt: 'Guest trip preview on a phone' },
      { image: 'assistant', label: 'Assistant', alt: 'TripPilot answering a packing question' },
      { image: 'expenses', label: 'Expenses', alt: 'Mobile expense ledger and remaining budget' },
    ],
  },
]
