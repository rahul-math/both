# React Themed Component Suite

A showcase of reusable, themed, and highly customizable UI components built with **React**, **TypeScript**, **Tailwind CSS**, and **Storybook**.  
Demonstrates best practices in creating a scalable component library with dynamic theming (light/dark mode), accessibility, and a smooth developer experience.

---

## ​ Live Demo & Component Showcase

All components are built and showcased in isolation using **Storybook**. To explore and interact with the components and their states, run the Storybook server locally.

---

##  Core Technologies

- **React 19** — Component-driven UI development  
- **TypeScript** — Static typing for stability and clarity  
- **Tailwind CSS** — Utility-first styling for rapid UI design  
- **Storybook 8** — Isolated component development, behaviors, and documentation  

---

##  Key Features

- **Dynamic Theming** — Light/dark mode controlled by a centralized `ThemeContext`, with preferences stored in `localStorage` and synced with system settings  
- **Reusable Components** — Flexible, generic components that integrate easily into any React project  
- **Accessibility** — Semantic HTML and ARIA attributes to ensure inclusivity  
- **Developer-Focused Workflow** — Storybook provides a live, interactive playground for each component  

---

##  Available Components

### 1. InputField

A sophisticated input component with versatile features:

- Visual Styles: `outlined`, `filled`, `ghost`  
- Sizes: `sm`, `md`, `lg`  
- States: disabled, invalid (with error prompt), loading  
- Extra Features: password visibility toggle, optional clear button  

**Props:**
```ts
interface InputFieldProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size'> {
  variant?: 'outlined' | 'filled' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  label?: string;
  isInvalid?: boolean;
  isDisabled?: boolean;
  isLoading?: boolean;
  errorMessage?: string;
  showClearButton?: boolean;
  onClear?: () => void;
}
2. DataTable
A generic, feature-rich table component built for real-world data needs:

Column sorting (ascending/descending)

Row selection (single or multi-select)

Loading and empty states

Fully typed with generics and customizable by design

Props:

interface DataTableProps<T> {
  data: T[];
  columns: Column<T>[];
  loading?: boolean;
  selectable?: boolean;
  onRowSelect?: (selectedRows: T[]) => void;
  rowKey: keyof T;  // Unique identifier for each row
}

interface Column<T> {
  key: string;
  title: string;
  dataIndex: keyof T;
  sortable?: boolean;
}

Project Structure

/
├── .storybook/                  # Storybook configuration
├── components/                  # Reusable React UI components
│   ├── icons/                   # SVG icons as components
│   ├── DataTable.tsx
│   ├── DataTable.stories.tsx
│   ├── InputField.tsx
│   └── InputField.stories.tsx
├── contexts/                    # React context providers (e.g., ThemeContext)
├── hooks/                       # Custom hooks (e.g., useTheme)
├── App.tsx                      # Root React component
├── index.html                   # Entry HTML
├── index.tsx                    # React entry point
├── package.json                 # Dependencies & scripts
├── tailwind.config.js           # Tailwind CSS configuration
├── postcss.config.js            # PostCSS setup
├── tsconfig.json                # TypeScript config
├── metadata.json                # Project metadata
└── types.ts                     # Shared TypeScript interfaces
Getting Started
Prerequisites:

Node.js v18 or newer

npm or yarn installed

Setup Instructions:

git clone https://github.com/rahul-math/assignment.git
cd assignment
npm install

Run Storybook:
npm run storybook
Storybook typically runs at http://localhost:6006.

Development Notes
Components are fully typed using TypeScript generics and strict mode

Styled with Tailwind for responsive and theme-aware UI

Fluently documented in Storybook across all states (default, loading, empty, etc.)

Built with accessibility in mind (semantic HTML, ARIA attributes)
