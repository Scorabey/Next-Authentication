import { AuthHeader, QuestBurgerMenu, GuestHeader, SkeletonHeader, AuthBurgerMenu } from "@/widgets";
import { HeaderRender } from "@/widgets/header/header-render/header-render";
import { ReactNode, Suspense } from "react";

export default async function HomeLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <Suspense fallback={<SkeletonHeader />}>
        <HeaderRender
          auth={
            <>
              <AuthHeader />
              <AuthBurgerMenu />
            </>
          }
          guest={
            <>
              <GuestHeader />
              <QuestBurgerMenu />
            </>
          }
        />
      </Suspense>
      <main className="pt-20">
        {children}
      </main>
    </>
  )
}
