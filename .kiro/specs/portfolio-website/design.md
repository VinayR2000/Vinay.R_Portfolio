# Design Document: Portfolio Website

## Overview

A modern, responsive single-page portfolio website for Vinay R built with React 18, Vite, and Tailwind CSS. The application presents professional information across six distinct sections with smooth scroll navigation, scroll-triggered animations, dark/light theme toggling, and a validated contact form. The site is fully static and deployable to any hosting service.

### Key Design Decisions

- **Single-page architecture**: All content lives in one page with hash-based section navigation — simplifies deployment and avoids SPA routing complications on static hosts
- **Component-per-section pattern**: Each section is an independent React component with its own data, keeping the codebase modular and testable
- **Pure validation logic**: Contact form validation is extracted into a pure function for testability
- **CSS-first animations**: Intersection Observer triggers CSS classes for scroll animations — no heavy animation libraries needed
- **Tailwind dark mode (class strategy)**: Theme toggle adds/removes `dark` class on `<html>`, letting Tailwind's dark: variants handle all theming

## Architecture

```mermaid
graph TD
    A[App.tsx] --> B[Navbar]
    A --> C[Hero]
    A --> D[Skills]
    A --> E[Experience]
    A --> F[Projects]
    A --> G[Education]
    A --> H[Contact]

    B --> I[ThemeToggle]
    B --> J[MobileMenu]
    H --> K[ContactForm]
    K --> L[validateForm - pure function]

    subgraph Hooks
        M[useScrollSpy]
        N[useScrollAnimation]
        O[useTheme]
    end

    B --> M
    D --> N
    E --> N
    F --> N
    A --> O
```

### Folder Structure

```
src/
├── components/
│   ├── Navbar.tsx
│   ├── ThemeToggle.tsx
│   ├── MobileMenu.tsx
│   ├── Hero.tsx
│   ├── Skills.tsx
│   ├── Experience.tsx
│   ├── Projects.tsx
│   ├── Education.tsx
│   ├── Contact.tsx
│   └── ContactForm.tsx
├── hooks/
│   ├── useScrollSpy.ts
│   ├── useScrollAnimation.ts
│   └── useTheme.ts
├── utils/
│   └── validation.ts
├── data/
│   └── resume.ts
├── App.tsx
├── main.tsx
└── index.css
```

## Components and Interfaces

### App (Root Component)

```typescript
// App.tsx - Root component that composes all sections
const App: React.FC = () => {
  const { theme, toggleTheme } = useTheme();
  return (
    <div className="min-h-screen bg-white dark:bg-gray-900 transition-colors">
      <Navbar theme={theme} toggleTheme={toggleTheme} />
      <main>
        <Hero />
        <Skills />
        <Experience />
        <Projects />
        <Education />
        <Contact />
      </main>
    </div>
  );
};
```

### Navbar

```typescript
interface NavbarProps {
  theme: 'light' | 'dark';
  toggleTheme: () => void;
}

// Sticky navbar with section links, active indicator, mobile hamburger menu, and theme toggle
```

### ContactForm

```typescript
interface ContactFormData {
  name: string;
  email: string;
  message: string;
}

interface ValidationErrors {
  name?: string;
  email?: string;
  message?: string;
}

interface ContactFormProps {
  onSubmit: (data: ContactFormData) => void;
}
```

### Custom Hooks

```typescript
// useScrollSpy - tracks which section is currently in view
function useScrollSpy(sectionIds: string[]): string;

// useScrollAnimation - triggers animation classes on scroll into view
function useScrollAnimation(ref: RefObject<HTMLElement>): boolean;

// useTheme - manages dark/light mode state with localStorage persistence
function useTheme(): { theme: 'light' | 'dark'; toggleTheme: () => void };
```

### Validation Utility (Pure Function)

```typescript
// utils/validation.ts
export function validateContactForm(data: ContactFormData): ValidationErrors;
export function isValidEmail(email: string): boolean;
```

## Data Models

### Resume Data Structure

```typescript
// data/resume.ts
export interface ResumeData {
  name: string;
  title: string;
  summary: string;
  contact: {
    email: string;
    phone: string;
    linkedin: string;
  };
  skills: SkillCategory[];
  experience: ExperienceEntry[];
  projects: ProjectEntry[];
  education: EducationEntry[];
}

export interface SkillCategory {
  category: string;
  skills: string[];
}

export interface ExperienceEntry {
  title: string;
  company: string;
  location: string;
  tenure: string;
  responsibilities: string[];
}

export interface ProjectEntry {
  name: string;
  description: string;
}

export interface EducationEntry {
  institution: string;
  degree: string;
  duration: string;
}
```

### Contact Form Data

```typescript
export interface ContactFormData {
  name: string;
  email: string;
  message: string;
}

export interface ValidationErrors {
  name?: string;
  email?: string;
  message?: string;
}
```

## Correctness Properties

*A property is a characteristic or behavior that should hold true across all valid executions of a system — essentially, a formal statement about what the system should do. Properties serve as the bridge between human-readable specifications and machine-verifiable correctness guarantees.*

### Property 1: Empty/whitespace-only fields are always rejected

*For any* contact form input where name, email, or message consists entirely of whitespace characters (including empty string), the validation function SHALL return an error for that field, and the form submission SHALL be prevented.

**Validates: Requirements 9.5**

### Property 2: Valid form inputs produce no validation errors

*For any* contact form input where name is a non-empty non-whitespace string, email matches a valid email format, and message is a non-empty non-whitespace string, the validation function SHALL return an empty errors object.

**Validates: Requirements 9.5**

### Property 3: Invalid email formats are always rejected

*For any* string that does not match the email format pattern (lacks `@`, lacks domain, has consecutive dots, etc.), the validation function SHALL return an email error regardless of other field values.

**Validates: Requirements 9.5**

## Error Handling

| Scenario | Handling |
|----------|----------|
| Form validation failure | Display inline error messages below each invalid field; do not submit |
| Empty required fields | Show "This field is required" message per field |
| Invalid email format | Show "Please enter a valid email address" message |
| Theme toggle on SSR/prerender | Default to light mode; check `localStorage` and `prefers-color-scheme` on mount |
| Intersection Observer not supported | Gracefully show all content without animations (progressive enhancement) |
| Contact form submission (no backend) | Show success message locally; optionally integrate with Formspree/Netlify Forms |

## Testing Strategy

### Unit Tests (Vitest + React Testing Library)

- **Component rendering**: Verify each section renders correct content from resume data
- **Navigation**: Verify all nav links are present, hamburger menu toggling works
- **Theme toggle**: Verify dark/light class toggling on document
- **Form interaction**: Verify error messages appear on invalid submission
- **Accessibility**: Verify semantic HTML and ARIA attributes

### Property-Based Tests (fast-check + Vitest)

The contact form validation logic is suitable for property-based testing because:
- It's a pure function with clear input/output behavior
- Input space is large (arbitrary strings for name, email, message)
- Universal properties hold across all inputs
- Cost-effective to run 100+ iterations (pure in-memory function)

**Configuration**:
- Library: `fast-check` with Vitest
- Minimum 100 iterations per property
- Tag format: `Feature: portfolio-website, Property {number}: {property_text}`

**Properties to implement**:
1. Empty/whitespace rejection (Property 1)
2. Valid input acceptance (Property 2)
3. Invalid email rejection (Property 3)

### Integration/Visual Tests

- Responsive layout verification at key breakpoints
- Lighthouse CI for performance score validation
- axe-core for accessibility compliance

### What is NOT property-tested (and why)

- **UI rendering/layout** (Requirements 2-8, 10): These are visual concerns best validated with snapshot tests and manual review
- **Scroll behavior** (Requirements 3.3, 3.4): Browser-dependent interaction, tested with example-based integration tests
- **Animations** (Requirements 5.3, 6.4, 10.1): Visual behavior, verified with example-based tests checking class application
- **Build/deployment** (Requirements 1, 12): Configuration checks, verified with smoke tests
- **Accessibility** (Requirements 11): Mix of tooling (axe-core) and manual testing
