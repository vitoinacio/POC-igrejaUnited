import { AuthEditorialPanel } from "./AuthEditorialPanel";
import { AuthFooter } from "./AuthFooter";
import { AuthHeader } from "./AuthHeader";
import { AuthMotion } from "./AuthMotion";

export function AuthShell({ children }: { children: React.ReactNode }) {
  return (
    <AuthMotion>
      <AuthHeader />
      <main
        id="united-team"
        className="relative grid flex-1 min-[68.75rem]:grid-cols-[60%_40%]"
      >
        <AuthEditorialPanel />
        <div className="relative z-10 flex items-center justify-center px-6 pt-8 pb-14 sm:px-10 sm:pt-10 sm:pb-16 min-[68.75rem]:pt-0 min-[68.75rem]:pb-10 min-[68.75rem]:pr-[5.4vw] min-[68.75rem]:pl-[2.8vw]">
          <div
            data-auth-form
            className="w-full max-w-[480px] min-[68.75rem]:max-w-[460px]"
          >
            {children}
          </div>
        </div>
      </main>
      <AuthFooter />
    </AuthMotion>
  );
}
