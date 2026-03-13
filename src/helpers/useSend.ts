"use client"
import { useRouter } from "next/navigation";


export function useSendTo() {
  const router = useRouter();

  return (path: string) => {
    router.push(path);
  };
}
