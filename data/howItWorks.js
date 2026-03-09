import { UserPlus, FileText, Zap, TrendingUp } from "lucide-react";

export const howItWorks = [
  {
    title: "Quick Setup",
    description: "Tell us your industry and target role in 2 minutes",
    icon: <UserPlus className="w-8 h-8 text-primary" />,
  },
  {
    title: "Generate & Optimize",
    description: "AI creates resumes and cover letters tailored to each job",
    icon: <FileText className="w-8 h-8 text-primary" />,
  },
  {
    title: "Master Interviews",
    description: "Practice with AI that mimics real recruiter questions",
    icon: <Zap className="w-8 h-8 text-primary" />,
  },
  {
    title: "Get Hired",
    description: "Land interviews faster with competitive career insights",
    icon: <TrendingUp className="w-8 h-8 text-primary" />,
  },
];