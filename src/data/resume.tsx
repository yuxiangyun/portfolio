import { Icons } from "@/components/icons";
import { Home, NotebookText } from "lucide-react";

export const DATA = {
  name: "喻祥云",
  initials: "喻",
  avatarUrl: "",
  url: "https://yuxiangyun.top",
  location: "湖南省长沙市",
  description: "软件工程本科生，喜欢把想法做成真正有人使用的产品。",
  summary:
    "湖南文理学院软件工程专业本科生（2024—2028）。关注全栈开发与 AI 应用，喜欢从真实问题出发，独立完成产品设计、开发、部署和维护；也用文字记录生活与成长。",
  phone: "18573175385",
  email: "xiangyun24@qq.com",
  skills: [
    "TypeScript", "React", "Next.js", "Bun", "Hono", "SQLite", "Drizzle ORM",
    "PostgreSQL", "Mastra", "CopilotKit", "微信小程序", "Nginx",
  ],
  education: {
    school: "湖南文理学院",
    degree: "软件工程 · 本科 · CET-4",
    start: "2024/09",
    end: "2028/06",
  },
  projects: [
    {
      title: "文理小助手",
      period: "2026/03 — 至今",
      summary:
        "校园服务聚合平台，整合课表、成绩、评教和一卡通入口。独立完成微信小程序、React Web 管理后台与服务端的设计、开发、部署和运维，累计服务 1,300+ 名用户，工作日日活约 100。",
      technologies: [
        "TypeScript", "Bun", "Hono", "SQLite", "Drizzle ORM", "React",
        "TanStack Query", "Zustand", "Tailwind CSS", "Vite",
      ],
      links: [
        { label: "服务端", href: "https://github.com/yuxiangyun/huas-backend" },
        { label: "微信小程序", href: "https://github.com/yuxiangyun/huas-wechat" },
      ],
    },
    {
      title: "健身教练智能体",
      period: "2026/06 — 至今",
      summary:
        "AI 健身教练工作台，支持多会话、训练计划、结构化训练反馈、饮食记录和阶段复盘。",
      technologies: [
        "TypeScript", "Next.js", "React", "Mastra", "CopilotKit", "AG-UI",
        "PostgreSQL", "Drizzle ORM",
      ],
      links: [
        { label: "GitHub", href: "https://github.com/yuxiangyun/fitcoach-agent" },
      ],
    },
  ],
  navbar: [
    { href: "/", icon: Home, label: "首页" },
    { href: "/blog", icon: NotebookText, label: "文章" },
  ],
  contact: {
    email: "xiangyun24@qq.com",
    social: {
      GitHub: {
        name: "GitHub",
        url: "https://github.com/Yuxiangyun",
        icon: Icons.github,
        navbar: true,
      },
      Email: {
        name: "Email",
        url: "mailto:xiangyun24@qq.com",
        icon: Icons.email,
        navbar: false,
      },
    },
  },
};
