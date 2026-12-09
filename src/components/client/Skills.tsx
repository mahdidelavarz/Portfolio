"use client";

import { Icon } from "@iconify/react";
import { type ComponentType, type SVGProps } from "react";
import SectionHeader from "@/components/SectionHeader";
import {
  MingcuteCodeLine,
  MingcuteGroupLine,
  MingcuteRocketLine,
  MingcuteServerLine,
} from "@/icons/icons";

type StackKey = "core" | "state" | "architecture" | "supporting" | "testing" | "security";

type Skill = {
  name: string;
  icon: string;
  iconColor?: string;
};

type SkillStack = {
  title: string;
  icon: ComponentType<SVGProps<SVGSVGElement>>;
  color: string;
  skills: readonly Skill[];
};

type SkillStackMap = Record<StackKey, SkillStack>;

function SecurityIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <path d="M12 3 4 6v5c0 5 3.5 8.5 8 10 4.5-1.5 8-5 8-10V6l-8-3Z" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  );
}

const SKILL_STACKS: SkillStackMap = {
  core: {
    title: "Core Frontend",
    icon: MingcuteCodeLine,
    color: "from-cyan-500 to-blue-600",
    skills: [
      { name: "React.js", icon: "logos:react" },
      { name: "JavaScript", icon: "logos:javascript" },
      { name: "TypeScript", icon: "logos:typescript-icon" },
      { name: "Next.js", icon: "logos:nextjs-icon" },
      { name: "Next.js App Router", icon: "mdi:routes", iconColor: "#e2e8f0" },
      { name: "React Router", icon: "simple-icons:reactrouter", iconColor: "#f44250" },
      { name: "TanStack Router", icon: "mdi:map-marker-path", iconColor: "#f59e0b" },
      { name: "Tailwind CSS", icon: "logos:tailwindcss-icon" },
      { name: "Component Composition", icon: "mdi:puzzle-outline", iconColor: "#a78bfa" },
      { name: "React Performance Optimization", icon: "mdi:speedometer", iconColor: "#34d399" },
    ],
  },
  state: {
    title: "State, Data & Forms",
    icon: MingcuteServerLine,
    color: "from-violet-500 to-purple-600",
    skills: [
      { name: "TanStack Query", icon: "logos:react-query-icon" },
      { name: "Zustand", icon: "devicon:zustand" },
      { name: "React Hook Form", icon: "simple-icons:reacthookform" },
      { name: "React Context API", icon: "logos:react" },
      { name: "Custom React Hooks", icon: "mdi:hook", iconColor: "#38bdf8" },
      { name: "Query Cache Management", icon: "mdi:database-sync-outline", iconColor: "#fbbf24" },
      { name: "Dependent & Cascading Fields", icon: "mdi:source-branch", iconColor: "#c084fc" },
      { name: "Schema-Based Validation", icon: "mdi:shield-check-outline", iconColor: "#34d399" },
      { name: "Dynamic Form Generation", icon: "mdi:form-textbox", iconColor: "#fb7185" },
    ],
  },
  architecture: {
    title: "Frontend Architecture",
    icon: MingcuteGroupLine,
    color: "from-indigo-500 to-cyan-600",
    skills: [
      { name: "Data-Intensive UI", icon: "mdi:table-large" },
      { name: "Metadata-Driven UI", icon: "mdi:layers-triple-outline" },
      { name: "Reusable Form Systems", icon: "mdi:form-textbox" },
      { name: "Workflow Interfaces", icon: "mdi:source-branch" },
      { name: "Permission-Aware UI", icon: "mdi:shield-check-outline" },
      { name: "Persistent Routed Workspaces", icon: "mdi:routes" },
      {
        name: "RTL Support",
        icon: "material-symbols:format-textdirection-r-to-l",
      },
      { name: "Server / Client Tables", icon: "mdi:table-sync" },
    ],
  },
  supporting: {
    title: "Backend, Integration & Tools",
    icon: MingcuteRocketLine,
    color: "from-purple-500 to-pink-600",
    skills: [
      { name: "Axios", icon: "simple-icons:axios" },
      { name: "ASP.NET Core", icon: "simple-icons:dotnet" },
      { name: "Entity Framework Core", icon: "simple-icons:dotnet" },
      { name: "Node.js", icon: "logos:nodejs-icon" },
      { name: "Express", icon: "simple-icons:express" },
      { name: "PostgreSQL", icon: "logos:postgresql" },
      { name: "SQL Server", icon: "simple-icons:microsoftsqlserver" },
      { name: "REST APIs", icon: "mdi:api" },
      { name: "Git / GitHub", icon: "logos:git-icon" },
      { name: "Vite", icon: "logos:vitejs" },
      { name: "Docker / Compose", icon: "logos:docker-icon" },
      { name: "Azure", icon: "logos:microsoft-azure" },
      { name: "CI/CD", icon: "simple-icons:githubactions" },
      { name: "Stimulsoft Report", icon: "mdi:file-chart-outline" },
    ],
  },
  testing: {
    title: "Testing & Quality Engineering",
    icon: MingcuteCodeLine,
    color: "from-amber-500 to-orange-600",
    skills: [
      { name: "Vitest", icon: "logos:vitest" },
      { name: "React Testing Library", icon: "logos:testing-library" },
      { name: "Playwright", icon: "logos:playwright" },
      { name: "Unit Testing", icon: "mdi:test-tube", iconColor: "#38bdf8" },
      { name: "Component Testing", icon: "mdi:puzzle-check-outline", iconColor: "#a78bfa" },
      { name: "Integration Testing", icon: "mdi:connection", iconColor: "#fbbf24" },
      { name: "End-to-End Testing", icon: "mdi:check-all", iconColor: "#34d399" },
      { name: "Regression Testing", icon: "mdi:history", iconColor: "#fb7185" },
    ],
  },
  security: {
    title: "Web Application Security (OWASP)",
    icon: SecurityIcon,
    color: "from-rose-500 to-red-600",
    skills: [
      { name: "OWASP Top 10 Awareness", icon: "mdi:shield-alert-outline", iconColor: "#fb7185" },
      { name: "Authentication & Session Management", icon: "mdi:account-key-outline", iconColor: "#38bdf8" },
      { name: "Role-Based Access Control", icon: "mdi:shield-account-outline", iconColor: "#a78bfa" },
      { name: "XSS Prevention", icon: "mdi:shield-code-outline", iconColor: "#fbbf24" },
      { name: "CSRF Protection", icon: "mdi:shield-lock-outline", iconColor: "#34d399" },
      { name: "SQL Injection Prevention", icon: "mdi:database-lock-outline", iconColor: "#60a5fa" },
      { name: "Secure API Integration", icon: "mdi:lock-outline", iconColor: "#2dd4bf" },
      { name: "Input Validation", icon: "mdi:check-decagram-outline", iconColor: "#c084fc" },
    ],
  },
};

const STACK_KEYS = Object.keys(SKILL_STACKS) as StackKey[];

function SkillGroup({ stack }: { stack: SkillStack }) {
  const IconComponent = stack.icon;
  return (
    <section className="rounded-2xl border border-slate-700/50 bg-slate-800/40 p-5 md:p-6 text-left">
      <h3 className="mb-4 flex items-center gap-3 text-lg font-semibold text-white">
        <span
          className={`flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br ${stack.color}`}
        >
          <IconComponent className="h-5 w-5 text-white" />
        </span>
        {stack.title}
      </h3>
      <ul className="flex flex-wrap gap-2">
        {stack.skills.map((skill) => (
          <li
            key={skill.name}
            className="flex items-center gap-2 rounded-lg border border-slate-600/50 bg-slate-900/40 px-3 py-1.5 text-sm text-slate-200"
          >
            <Icon
              icon={skill.icon}
              color={skill.iconColor}
              className="h-4 w-4 shrink-0"
              aria-hidden="true"
            />
            {skill.name}
          </li>
        ))}
      </ul>
    </section>
  );
}

export default function Skills() {
  return (
    <div className="relative py-20 md:py-28 bg-gradient-to-br from-blue-950 via-gray-950 to-blue-950">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Skills"
          title="Engineering Skills"
          subtitle="Frontend specialization backed by enterprise architecture, application integration, testing, and secure development."
        />
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {STACK_KEYS.map((key) => (
            <SkillGroup key={key} stack={SKILL_STACKS[key]} />
          ))}
        </div>
      </div>
    </div>
  );
}
