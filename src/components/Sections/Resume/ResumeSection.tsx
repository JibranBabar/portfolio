import { FC, memo, PropsWithChildren } from "react";

const ResumeSection: FC<PropsWithChildren<{ title: string }>> = memo(
  ({ title, children }) => {
    return (
      <div className="grid grid-cols-1 gap-y-6 py-10 first:pt-2 last:pb-2 md:grid-cols-4 md:gap-y-8">
        <div className="col-span-1 flex justify-center md:justify-start">
          <div className="relative h-max">
            <h2 className="font-display text-xl font-bold tracking-tight text-neutral-900 sm:text-2xl">
              {title}
            </h2>
            <span className="absolute inset-x-0 -bottom-1.5 h-1 rounded-full bg-gradient-to-r from-orange-500 to-amber-400" />
          </div>
        </div>
        <div className="col-span-1 flex flex-col md:col-span-3">{children}</div>
      </div>
    );
  },
);

ResumeSection.displayName = "ResumeSection";
export default ResumeSection;
