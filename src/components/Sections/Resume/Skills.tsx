import { FC, memo, PropsWithChildren } from "react";

import { SkillGroup as SkillGroupType } from "../../../data/dataDef";

export const SkillGroup: FC<PropsWithChildren<{ skillGroup: SkillGroupType }>> =
  memo(({ skillGroup }) => {
    const { name, skills } = skillGroup;
    return (
      <div className="flex flex-col gap-3">
        <span className="font-display text-base font-bold leading-snug text-neutral-900 sm:text-lg">
          {name}
        </span>
        <ul className="flex flex-wrap gap-2">
          {skills.map((skill) => (
            <li
              className="rounded-full border border-neutral-300/80 bg-white/80 px-3 py-1 text-sm font-medium text-neutral-800 transition hover:border-orange-300 hover:text-neutral-950"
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
