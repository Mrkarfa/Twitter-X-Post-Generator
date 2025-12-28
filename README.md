# Twitter/X Post Generator

Transform any news topic into engaging Twitter/X posts with AI-generated images using OpenAI's GPT-4o and DALL-E 3.

![Next.js](https://img.shields.io/badge/Next.js-16-black?logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?logo=typescript)
![TailwindCSS](https://img.shields.io/badge/TailwindCSS-4-cyan?logo=tailwindcss)
![OpenAI](https://img.shields.io/badge/OpenAI-GPT--4o-green?logo=openai)

## Features

- ✨ **AI-Powered Writing** - GPT-4o crafts viral-worthy tweets
- 🖼️ **Image Generation** - DALL-E 3 creates eye-catching images
- ⚡ **Lightning Fast** - Get your post ready in seconds
- 🎨 **Modern UI** - Apple-inspired glassmorphism design with smooth animations

## Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript
- **Styling**: TailwindCSS 4 + shadcn/ui
- **Animations**: GSAP + Lenis (smooth scroll)
- **AI**: OpenAI API (GPT-4o-mini + DALL-E 3)

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn
- OpenAI API Key (get one at [platform.openai.com](https://platform.openai.com))

### Installation

1. Clone the repository:

   ```bash
   git clone <your-repo-url>
   cd Twitter-post
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Create a `.env.local` file in the root directory:

   ```bash
   OPENAI_API_KEY=your_openai_api_key_here
   ```

4. Start the development server:

   ```bash
   npm run dev
   ```

5. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Usage

1. Enter a news topic in the input field (e.g., "SpaceX Starship launch")
2. Click "Generate Post" or press Enter
3. Wait for the AI to generate your post and image
4. Copy the generated text or download the image
5. Post it on X/Twitter!

## Project Structure

```
src/
├── app/
│   ├── api/
│   │   └── generate/
│   │       └── route.ts      # API endpoint for generation
│   ├── globals.css           # Global styles with glassmorphism
│   ├── layout.tsx            # Root layout with Lenis
│   └── page.tsx              # Main page component
├── components/
│   ├── ui/                   # shadcn/ui components
│   ├── BentoGrid.tsx         # Feature cards in bento layout
│   ├── Footer.tsx            # Footer component
│   ├── Hero.tsx              # Hero section
│   ├── LenisProvider.tsx     # Smooth scroll provider
│   ├── LoadingSpinner.tsx    # Loading state component
│   ├── PostPreview.tsx       # Twitter post preview
│   └── TopicInput.tsx        # Topic input form
└── lib/
    ├── openai.ts             # OpenAI API integration
    └── utils.ts              # Utility functions
```

## Environment Variables

| Variable         | Description         | Required |
| ---------------- | ------------------- | -------- |
| `OPENAI_API_KEY` | Your OpenAI API key | Yes      |

## API Setup

See [OPENAI_API_SETUP.md](./OPENAI_API_SETUP.md) for a detailed step-by-step guide on obtaining and configuring your OpenAI API key.

## License

MIT
