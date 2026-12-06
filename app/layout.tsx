import type { Metadata } from "next";
import "./globals.css";
import styles from "@/styles/MainLayout.module.css"
import { ReactNode } from "react";
import { Header } from "@/components/Header";

export const metadata: Metadata = {
  title: "DevBoard",
  description: "Моя панель разработчика",
};

export default function RootLayout({ children }: {children: ReactNode}) {
  return (
    <html lang="ru">
      <body className={styles.primaryPage}>
        <Header />
        <div className={styles.mainFlex}>
        {children}
        </div>
      </body>
    </html>
  );
}
