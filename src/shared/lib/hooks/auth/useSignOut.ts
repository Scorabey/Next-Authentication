'use client'

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { SignOutApi } from "../../api";
import { useRouter } from "next/navigation";

const signOutApi = new SignOutApi()

export const useSignOut = () => {
  const router = useRouter()
  const queryClient = useQueryClient()

  const signOut = useMutation({
    mutationKey: ["me", "sign-out"],
    mutationFn: () => signOutApi.signOut(),
    onSuccess: () => {
      queryClient.setQueryData(["me"], null)
      queryClient.removeQueries({ predicate: (q) => q.queryKey[0] !== "me" })
      router.refresh()
    }
  })

  return {
    signOut
  };
}
