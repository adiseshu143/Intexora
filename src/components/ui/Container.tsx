import React from "react";
import styles from "./Container.module.scss";
import { cn } from "@/lib/utilities";

interface ContainerProps {
  children: React.ReactNode;
  className?: string;
  as?: "div" | "section" | "header" | "footer" | "main";
}

export default function Container({ children, className, as: Tag = "div" }: ContainerProps) {
  return <Tag className={cn(styles.container, className)}>{children}</Tag>;
}
