import { ReactNode } from "react";
import { Sidebar } from "@/components/Sidebar";
import styles from "@/styles/MainLayout.module.css"

export default function DashboardLayout({ children }: {children: ReactNode}) {
  return (
    <div className={styles.mainFlex}>
        <Sidebar />
        <section >{children}</section>
    </div>
  );
}