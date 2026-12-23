# Tempo - Interview Prep Helper

Tempo is a web application that generates personalized, day-by-day study plans for technical interviews. Whether you're preparing for a FAANG interview or a startup role, Tempo creates customized plans based on your target company, role, available preparation time, and interview type (Data Structures/Algorithms, System Design, or Behavioral).

## Features

- **Personalized Study Plans**: AI-generated daily breakdowns tailored to your specific interview needs
- **Progress Tracking**: Mark tasks as complete and track your preparation progress
- **Flexible Planning**: Customize by company, role, days until interview, and interview focus areas
- **Daily Task Breakdown**: Organized study schedule with collapsible day cards
- **Local Storage**: All plans are saved locally in JSON format

## Tech Stack

- Next.js 16 (App Router)
- React 19.2.0
- Tailwind CSS 4
- Anthropic Claude API

## Getting Started

### Prerequisites

- Node.js 18 or higher
- npm or yarn package manager
- Anthropic API key

### Getting an Anthropic API Key

1. Go to [console.anthropic.com](https://console.anthropic.com/)
2. Sign up or log in to your account
3. Navigate to API Keys in the dashboard
4. Click "Create Key" to generate a new API key
5. Copy your API key (you won't be able to see it again)

### Installation

1. Clone the repository:
```bash
git clone https://github.com/KenjiTheHun/Tempo.git
cd Tempo
```

2. Navigate to the app directory:
```bash
cd app
```

3. Install dependencies:
```bash
npm install
```

4. Set up your environment variables:
Create a `.env` file in the `app/` directory:
```bash
ANTHROPIC_API_KEY=your_api_key_here
```

Replace `your_api_key_here` with the API key you obtained from Anthropic.

### Running Locally

1. Start the development server:
```bash
npm run dev
```

2. Open your browser and navigate to:
```
http://localhost:3000
```

3. Create your first interview prep plan by filling out the form with:
   - Target company name
   - Role you're applying for
   - Number of days until your interview
   - Interview type(s) to focus on
   - (Optional) Daily study time in minutes

### Building for Production

```bash
npm run build
npm start
```

## Project Structure

```
app/
├── app/              # Next.js App Router directory
│   ├── atoms/        # Basic UI components
│   ├── molecules/    # Composite components
│   ├── organisms/    # Complex components
│   ├── page.js       # Home page
│   └── layout.js     # Root layout
└── data/
    └── data.json     # Local plan storage
```

## Additional Resources

- [Design Plan](design-plan.md)
- [Development Guide](CLAUDE.md)
