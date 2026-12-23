# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

**Tempo** is an interview prep helper web application that generates personalized, day-by-day study plans for technical interviews. The app is designed to help candidates prepare for interviews by creating customized plans based on company, role, days until interview, and interview type (Data Structures/Algorithms, System Design, Behavioral).

## Development Commands

All commands should be run from the `app/` directory.

### Running the Development Server
```bash
cd app
npm run dev
```
The development server will start on http://localhost:3000

### Building for Production
```bash
cd app
npm run build
```

### Starting Production Server
```bash
cd app
npm start
```

### Running the Linter
```bash
cd app
npm run lint
```

## Tech Stack

- **Framework**: Next.js 16 (App Router)
- **React**: 19.2.0
- **Styling**: Tailwind CSS 4
- **Language**: JavaScript (with JSConfig path aliases)
- **ESLint**: Configured with Next.js core web vitals

## Architecture

### Directory Structure

The application follows Next.js App Router conventions with an atomic design pattern:

- `app/app/` - Next.js App Router directory (pages and layouts)
  - `atoms/` - Smallest reusable UI components
  - `molecules/` - Combinations of atoms
  - `organisms/` - Complex UI components made from molecules/atoms
  - `page.js` - Home page with plan creation form
  - `layout.js` - Root layout with font configuration
  - `globals.css` - Global Tailwind CSS styles

### Planned API Structure

According to the design plan, the following API actions will be implemented (ideally using GraphQL and a single endpoint):

- `POST /api/plan` - Generates a new interview prep plan using GPT-4o-mini
  - Input: `{ company, days, role, types[], daily_minutes? }`
  - Output: Plan object with daily tasks

- `GET /api/plan/:planId` - Retrieves a stored plan by ID

- `POST /api/save` - Updates plan progress (checkbox completion state)

### Data Storage

Plans are stored in `/data/data.json` in the repository root. Each plan includes:
- Unique UUID as planId
- Company and role information
- Summary (focus topics, time per day, difficulty curve)
- Daily task breakdown with completion tracking
- Timestamps (createdAt, updatedAt)

### Path Aliases

The project uses JSConfig path aliases:
- `@/*` maps to the root of the `app/` directory

### Component Organization

Follow atomic design principles:
- **Atoms**: Basic form inputs, buttons, badges
- **Molecules**: Form groups, task items with checkboxes
- **Organisms**: Complete forms, day cards, plan summaries

## Key Features to Implement

1. **Home/PlanList Page** - Display existing plans and creation form
2. **Plan Generator API** - GPT integration for generating structured plans
3. **Plan View Page** - Detailed view with collapsible day cards
4. **Progress Tracking** - Checkbox completion state persisted to data.json
5. **Loading States** - Spinners during plan generation
6. **Plan Navigation** - Routing between home and individual plan views

## Fonts

The project uses Geist font family from next/font:
- `--font-geist-sans` - Primary sans-serif font
- `--font-geist-mono` - Monospace font for code/technical content

## Web Development Standards

### Semantic HTML

Use appropriate HTML5 semantic elements to convey meaning and structure:

- `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<aside>`, `<footer>` for page structure
- `<form>`, `<fieldset>`, `<legend>` for form organization
- `<button>` for interactive actions (not divs with click handlers)
- `<h1>`-`<h6>` for proper heading hierarchy (only one `<h1>` per page)
- `<ul>`, `<ol>`, `<li>` for lists (e.g., task items, plan lists)
- `<time>` for dates and timestamps
- Avoid generic `<div>` and `<span>` when semantic alternatives exist

### Accessibility (a11y)

Ensure the application is usable by everyone, including people using assistive technologies:

#### Form Accessibility
- Always associate `<label>` elements with inputs using `htmlFor` attribute
- Use `<fieldset>` and `<legend>` to group related form controls
- Provide clear, descriptive labels (avoid "Click here" or ambiguous text)
- Include `required`, `aria-required`, and `aria-invalid` attributes where appropriate
- Show error messages clearly associated with their fields using `aria-describedby`

#### Interactive Elements
- Ensure all interactive elements are keyboard accessible (tab navigation, enter/space activation)
- Provide visible focus indicators (don't remove outline without replacement)
- Use appropriate ARIA roles only when semantic HTML is insufficient
- Add `aria-label` or `aria-labelledby` to elements lacking visible text labels
- Implement `aria-expanded` for collapsible sections (day cards)
- Use `aria-live` regions for dynamic content (loading states, progress updates)

#### Content Structure
- Maintain logical heading hierarchy
- Provide alt text for images (if any are added)
- Ensure sufficient color contrast (WCAG AA minimum: 4.5:1 for normal text, 3:1 for large text)
- Don't rely solely on color to convey information
- Make link text descriptive (avoid "click here")

### Intrinsic Web Design

Build flexible, responsive layouts that adapt naturally to different contexts:

#### Fluid Layouts
- Use relative units (`rem`, `em`, `%`, `vw`, `vh`) instead of fixed pixels where appropriate
- Leverage CSS Grid and Flexbox for flexible layouts
- Use `min()`, `max()`, `clamp()` for fluid typography and spacing
- Let content determine container sizes when possible (avoid arbitrary fixed heights)

#### Responsive Patterns
- Use Tailwind's responsive prefixes (`sm:`, `md:`, `lg:`, `xl:`) thoughtfully
- Design mobile-first, then enhance for larger screens
- Use `min-width` media queries (not `max-width`)
- Ensure touch targets are at least 44x44px on mobile devices

#### Content Flexibility
- Design components to handle variable content lengths
- Use CSS features like `flex-wrap`, `auto-fit`, `auto-fill` for adaptive grids
- Avoid assumptions about content size or viewport dimensions
- Test with real, variable-length content (long company names, many tasks, etc.)

### Usability

Create an intuitive, efficient user experience:

#### Forms
- Provide immediate, inline validation feedback
- Show clear error messages with guidance on how to fix issues
- Group related fields logically
- Use appropriate input types (`type="number"`, `type="email"`, etc.)
- Disable submit buttons during processing to prevent double-submission
- Preserve form data when validation fails

#### Feedback and States
- Show loading states during asynchronous operations
- Provide success confirmation after actions (plan created, progress saved)
- Indicate current state clearly (which checkboxes are completed, which plan is active)
- Use animations/transitions purposefully to guide attention, not distract

#### Navigation
- Make navigation predictable and consistent
- Provide clear visual hierarchy
- Show current location (breadcrumbs or active state)
- Ensure back button works as expected (proper routing)

#### Content and Clarity
- Use clear, concise language
- Avoid jargon unless unavoidable
- Provide context for actions (e.g., "Create Plan" not just "Submit")
- Group related information together
- Use progressive disclosure (collapsible day cards) to avoid overwhelming users

## Important Notes

- The main application code is in the `app/` subdirectory, not the repository root
- Always run npm commands from the `app/` directory
- The project is set up for GPT-4o-mini integration but requires OpenAI API key configuration
- Plans are persisted locally in JSON format (no database required for MVP)
