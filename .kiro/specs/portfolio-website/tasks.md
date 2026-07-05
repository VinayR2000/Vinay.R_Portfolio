# Implementation Plan: Portfolio Website

## Overview

Build a modern, responsive single-page portfolio website for Vinay R using React 18, Vite, TypeScript, and Tailwind CSS. The implementation follows a component-per-section pattern with custom hooks for scroll behavior and theming, a pure validation utility for the contact form, and property-based tests for validation correctness.

## Tasks

- [x] 1. Set up project scaffolding with Vite, React, TypeScript, and Tailwind CSS
  - Initialize a new Vite project with the `react-ts` template
  - Install and configure Tailwind CSS with the `class` dark mode strategy
  - Install dev dependencies: `vitest`, `@testing-library/react`, `@testing-library/jest-dom`, `fast-check`, `jsdom`
  - Configure `vitest` in `vite.config.ts` with jsdom environment
  - Create the folder structure: `src/components/`, `src/hooks/`, `src/utils/`, `src/data/`
  - Set up `index.css` with Tailwind directives and base styles
  - _Requirements: 1.1, 1.2, 1.3, 1.4_

- [x] 2. Implement data layer with resume types and constants
  - [x] 2.1 Create TypeScript interfaces for resume data
    - Define `ResumeData`, `SkillCategory`, `ExperienceEntry`, `ProjectEntry`, `EducationEntry` interfaces in `src/data/resume.ts`
    - _Requirements: 4.1, 4.2, 4.3, 5.1, 6.1, 7.1, 8.1_

  - [x] 2.2 Populate resume data constant with Vinay R's information
    - Create the `resumeData` constant with all professional information: skills by category, experience at British Telecom, projects (WFMT Automation, Compliance Governance, Helpdesk, NetOps Transformation), and education
    - _Requirements: 4.1, 4.2, 4.3, 4.4, 5.1, 6.1, 6.2, 7.1, 7.2, 8.1, 8.2, 8.3_

- [x] 3. Implement custom hooks
  - [x] 3.1 Implement `useTheme` hook
    - Create `src/hooks/useTheme.ts`
    - Manage dark/light mode state persisted in `localStorage`
    - Check `prefers-color-scheme` media query as fallback
    - Toggle `dark` class on `<html>` element
    - _Requirements: 10.4_

  - [x] 3.2 Implement `useScrollSpy` hook
    - Create `src/hooks/useScrollSpy.ts`
    - Use Intersection Observer to detect which section is in view
    - Return the currently active section ID
    - _Requirements: 3.4_

  - [x] 3.3 Implement `useScrollAnimation` hook
    - Create `src/hooks/useScrollAnimation.ts`
    - Use Intersection Observer to detect when an element enters the viewport
    - Return a boolean indicating visibility for triggering CSS animation classes
    - Gracefully handle browsers without Intersection Observer support
    - _Requirements: 10.1, 5.3, 6.4_

- [x] 4. Implement contact form validation utility
  - [x] 4.1 Create pure validation functions
    - Create `src/utils/validation.ts`
    - Implement `validateContactForm(data: ContactFormData): ValidationErrors`
    - Implement `isValidEmail(email: string): boolean`
    - Define `ContactFormData` and `ValidationErrors` interfaces
    - Reject empty/whitespace-only fields, invalid email formats
    - _Requirements: 9.5_

  - [ ]* 4.2 Write property test: Empty/whitespace-only fields are always rejected
    - **Property 1: Empty/whitespace-only fields are always rejected**
    - Use `fast-check` to generate arbitrary whitespace strings for name, email, and message
    - Assert that validation returns errors for each whitespace-only field
    - **Validates: Requirements 9.5**

  - [ ]* 4.3 Write property test: Valid form inputs produce no validation errors
    - **Property 2: Valid form inputs produce no validation errors**
    - Use `fast-check` to generate valid non-whitespace names, valid email formats, and non-whitespace messages
    - Assert that validation returns an empty errors object
    - **Validates: Requirements 9.5**

  - [ ]* 4.4 Write property test: Invalid email formats are always rejected
    - **Property 3: Invalid email formats are always rejected**
    - Use `fast-check` to generate strings lacking `@`, lacking domain, or with invalid patterns
    - Assert that validation returns an email error regardless of other fields
    - **Validates: Requirements 9.5**

- [x] 5. Checkpoint - Ensure all tests pass
  - Ensure all tests pass, ask the user if questions arise.

- [x] 6. Implement Navbar component with theme toggle and mobile menu
  - [x] 6.1 Create `ThemeToggle` component
    - Create `src/components/ThemeToggle.tsx`
    - Render sun/moon icon button that calls `toggleTheme`
    - Include accessible ARIA label
    - _Requirements: 10.4, 11.3_

  - [x] 6.2 Create `MobileMenu` component
    - Create `src/components/MobileMenu.tsx`
    - Render hamburger button and collapsible nav links for viewports below 768px
    - Include keyboard accessibility and ARIA attributes
    - _Requirements: 2.4, 11.3, 11.5_

  - [x] 6.3 Create `Navbar` component
    - Create `src/components/Navbar.tsx`
    - Sticky positioning at top of viewport
    - Render navigation links to all sections (Hero, Skills, Experience, Projects, Education, Contact)
    - Integrate `useScrollSpy` to highlight active section
    - Include `ThemeToggle` and `MobileMenu` sub-components
    - Smooth scroll on link click via `scroll-behavior: smooth`
    - _Requirements: 3.1, 3.2, 3.3, 3.4, 2.4_

- [x] 7. Implement Hero section
  - Create `src/components/Hero.tsx`
  - Display name "Vinay R" prominently, title "Java Full Stack Developer", and professional summary
  - Include contact links: email (mailto), LinkedIn (new tab), phone (tel)
  - Include a call-to-action button that scrolls to Contact section
  - Use semantic HTML and proper heading hierarchy
  - _Requirements: 4.1, 4.2, 4.3, 4.4, 4.5, 11.2_

- [x] 8. Implement Skills section
  - Create `src/components/Skills.tsx`
  - Display skills grouped by category from resume data
  - Render each skill with a badge/tag visual indicator
  - Integrate `useScrollAnimation` for fade-in effect on scroll
  - Responsive grid layout (single column on mobile, multi-column on desktop)
  - _Requirements: 5.1, 5.2, 5.3, 2.2, 2.3_

- [x] 9. Implement Experience section
  - Create `src/components/Experience.tsx`
  - Display job title, company, location, tenure from resume data
  - List responsibilities as bullet points
  - Use timeline or card-based layout
  - Integrate `useScrollAnimation` for reveal effect
  - _Requirements: 6.1, 6.2, 6.3, 6.4_

- [x] 10. Implement Projects section
  - Create `src/components/Projects.tsx`
  - Display project cards in a responsive grid layout from resume data
  - Show project name and description on each card
  - Add subtle hover animation effect on project cards
  - _Requirements: 7.1, 7.2, 7.3, 7.4_

- [x] 11. Implement Education section
  - Create `src/components/Education.tsx`
  - Display institution, degree, and duration from resume data
  - _Requirements: 8.1, 8.2, 8.3_

- [x] 12. Implement Contact section with validated form
  - [x] 12.1 Create `ContactForm` component
    - Create `src/components/ContactForm.tsx`
    - Render form with name, email, and message fields
    - Integrate `validateContactForm` on submit
    - Display inline validation error messages below invalid fields
    - Show success message on valid submission
    - Include proper labels and ARIA attributes for accessibility
    - _Requirements: 9.4, 9.5, 11.2, 11.3_

  - [x] 12.2 Create `Contact` component
    - Create `src/components/Contact.tsx`
    - Display email as clickable mailto link
    - Display phone as clickable tel link
    - Display LinkedIn link opening in new tab
    - Include `ContactForm`
    - _Requirements: 9.1, 9.2, 9.3, 9.4_

- [x] 13. Compose App component and wire all sections together
  - Create `src/App.tsx` composing Navbar, Hero, Skills, Experience, Projects, Education, and Contact
  - Integrate `useTheme` hook at root level
  - Pass theme and toggleTheme to Navbar
  - Add section IDs for scroll navigation targeting
  - Set up global transition classes for dark/light mode switching
  - _Requirements: 3.2, 10.3, 10.4_

- [x] 14. Checkpoint - Ensure all tests pass
  - Ensure all tests pass, ask the user if questions arise.

- [x] 15. Add animations, transitions, and visual polish
  - Define scroll animation CSS classes (fade-in, slide-up) in `index.css`
  - Add CSS transitions for interactive elements (buttons, links, cards)
  - Ensure consistent color scheme and typography across all sections
  - Verify dark mode styling across all components using Tailwind `dark:` variants
  - _Requirements: 10.1, 10.2, 10.3_

- [x] 16. Configure static deployment
  - Verify `npm run build` produces a complete static output in `dist/`
  - Add deployment configuration files (e.g., `vercel.json` or `netlify.toml` with SPA fallback)
  - Ensure hash-based section navigation works on static hosts without server-side routing
  - _Requirements: 12.1, 12.2, 12.3_

- [x] 17. Final checkpoint - Ensure all tests pass
  - Ensure all tests pass, ask the user if questions arise.

## Notes

- Tasks marked with `*` are optional and can be skipped for faster MVP
- Each task references specific requirements for traceability
- Checkpoints ensure incremental validation
- Property tests validate the contact form validation utility (Properties 1-3 from the design document)
- The site is fully static with no backend; contact form submission shows a local success message
