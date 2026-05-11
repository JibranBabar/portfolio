import { FC, memo } from "react";

import { education, experience, SectionId, skills } from "../../../data/data";
import Section from "../../Layout/Section";
import ResumeSection from "./ResumeSection";
import { SkillGroup } from "./Skills";
import TimelineItem from "./TimelineItem";

const Resume: FC = memo(() => {
  return (
    <Section
      className="relative border-t border-neutral-200/80 bg-gradient-to-b from-neutral-100 to-zinc-100"
      sectionId={SectionId.Resume}
    >
      <div className="flex flex-col divide-y divide-neutral-200/90">
        <ResumeSection title="Education">
          {education.map((item, index) => (
            <TimelineItem item={item} key={`${item.title}-${index}`} />
          ))}
        </ResumeSection>
        <ResumeSection title="Work">
          {experience.map((item, index) => (
            <TimelineItem item={item} key={`${item.title}-${index}`} />
          ))}
        </ResumeSection>
        <ResumeSection title="Skills">
          <p className="pb-8 text-neutral-700">
            Snapshot of tooling I use regularly—weighted toward recent
            production work (web APIs, Next.js, React Native, Flutter, and
            ship-to-store mobile flows). Levels are illustrative; happy to
            refine in conversation.
          </p>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            {skills.map((skillgroup, index) => (
              <SkillGroup
                key={`${skillgroup.name}-${index}`}
                skillGroup={skillgroup}
              />
            ))}
          </div>
        </ResumeSection>
      </div>
    </Section>
  );
});

Resume.displayName = "Resume";
export default Resume;
