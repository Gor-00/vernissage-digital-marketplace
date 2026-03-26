import { AnimatePresence, motion } from "framer-motion";
import { useRouter } from "next/router";
import { ReactNode } from "react";
import Footer from "@/components/Footer";
import Header from "@/components/Header";

interface LayoutProps {
  children: ReactNode;
  modalSlot?: ReactNode;
  notificationSlot?: ReactNode;
}

export default function Layout({ children, modalSlot, notificationSlot }: LayoutProps) {
  const router = useRouter();

  return (
    <div className="min-h-screen bg-gradient-to-b from-zinc-50 via-white to-zinc-100 text-zinc-900">
      <Header />
      <AnimatePresence mode="wait" initial={false}>
        <motion.main
          key={router.asPath}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.24, ease: "easeOut" }}
          className="mx-auto min-h-[calc(100vh-132px)] w-full max-w-6xl px-4 py-6 md:py-8"
        >
          {children}
        </motion.main>
      </AnimatePresence>
      <Footer />

      <div className="pointer-events-none fixed inset-x-0 top-16 z-50 mx-auto flex w-full max-w-6xl justify-end px-4">
        {notificationSlot}
      </div>
      <div className="fixed inset-0 z-40">{modalSlot}</div>
    </div>
  );
}
