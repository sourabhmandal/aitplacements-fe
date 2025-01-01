"use client";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
interface CallbackPageClientProps {
  accessToken?: string;
}

export default function CallbackPageClient({
  accessToken,
}: CallbackPageClientProps) {
  const router = useRouter();
  useEffect(() => {
    if (accessToken) {
      router.replace("/home");
    } else {
      router.replace("/");
    }
  }, [accessToken]);

  return <div></div>;
}
