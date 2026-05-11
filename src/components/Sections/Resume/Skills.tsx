import { FC, memo, PropsWithChildren, useMemo } from "react";

import {
  Skill as SkillType,
  SkillGroup as SkillGroupType,
} from "../../../data/dataDef";

export const SkillGroup: FC<PropsWithChildren<{ skillGroup: SkillGroupType }>> =
  memo(({ skillGroup }) => {
    const { name, skills } = skillGroup;
    return (
      <div className="flex flex-col rounded-2xl border border-neutral-200/80 bg-white/70 p-5 shadow-sm md:p-6">
        <span className="mb-4 text-center font-display text-base font-bold leading-snug text-neutral-900 sm:text-lg">
          {name}
        </span>
        <div className="flex flex-col gap-y-3">
          {skills.map((skill, index) => (
            <Skill key={`${skill.name}-${index}`} skill={skill} />
          ))}
        </div>
      </div>
    );
  });

SkillGroup.displayName = "SkillGroup";

export const Skill: FC<{ skill: SkillType }> = memo(({ skill }) => {
  const { name, level, max = 10 } = skill;
  const percentage = useMemo(
    () => Math.round((level / max) * 100),
    [level, max],
  );

  return (
    <div className="flex flex-col">
      <span className="ml-2 text-sm font-medium">{name}</span>
      <div className="h-2.5 w-full overflow-hidden rounded-full bg-neutral-200/90 ring-1 ring-inset ring-neutral-300/50">
        <div
          className="h-full rounded-full bg-gradient-to-r from-orange-500 to-amber-400 shadow-sm"
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
});

Skill.displayName = "Skill";
