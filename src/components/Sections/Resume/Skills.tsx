import { FC, memo, PropsWithChildren } from "react";

import { SkillGroup as SkillGroupType } from "../../../data/dataDef";

export const SkillGroup: FC<PropsWithChildren<{ skillGroup: SkillGroupType }>> =
  memo(({ skillGroup }) => {
    const { name, skills } = skillGroup;
    return (
      <div className="flex flex-col rounded-2xl border border-neutral-200/80 bg-white/70 p-5 md:p-6">
        <span className="mb-4 text-center font-display text-base font-bold leading-snug text-neutral-900 sm:text-lg">
          {name}
        </span>
        <ul className="flex flex-wrap justify-center gap-2">
          {skills.map((skill) => (
            <li
              className="rounded-full border border-neutral-200 bg-neutral-50 px-3 py-1 text-sm font-medium text-neutral-800"
              key={skill}
            >
              {skill}
            </li>
          ))}
        </ul>
      </div>
    );
  });

SkillGroup.displayName = "SkillGroup";
