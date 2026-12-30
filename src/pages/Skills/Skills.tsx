import React, { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Button } from '../../components/Button';
import { SKILL_CATEGORIES, SKILL_DATA, SkillCategory, SkillItem } from '../../data/skills';
import { prefersReducedMotion, STITCH_EASE } from '../../utils/motion';
import './Skills.css';

function getRelatedProjectRoute(skill: SkillItem): string {
  const ref = skill.project.toLowerCase();
  const matches = [
    ref.includes('manuscriptlens') ? '/projects/manuscriptlens' : null,
    ref.includes('finshield') ? '/projects/finshield' : null,
    ref.includes('coldforge') ? '/projects/coldforge' : null,
  ].filter((value): value is string => value !== null);

  if (matches.length === 1) return matches[0];
  return '/projects';
}

export const Skills: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<SkillCategory>('All');
  const [activeSkill, setActiveSkill] = useState<SkillItem>(SKILL_DATA[0]);

  useEffect(() => {
    document.title = 'Technical Skills — Sakshi Kumari | THE WEB';
  }, []);

  const filteredSkills = useMemo(() => {
    if (activeCategory === 'All') return SKILL_DATA;
    return SKILL_DATA.filter((item) => item.cat === activeCategory);
  }, [activeCategory]);

  const handleCategoryChange = (cat: SkillCategory) => {
    setActiveCategory(cat);
    const list = cat === 'All' ? SKILL_DATA : SKILL_DATA.filter((s) => s.cat === cat);
    if (list.length > 0 && !list.some((s) => s.name === activeSkill.name)) {
      setActiveSkill(list[0]);
    }
  };

  return (
    <div className="flex-1">
      {/* Header & Category Filter */}
      <section className="max-w-[1360px] mx-auto px-gutter-md md:px-page-margin py-section-sm border-b border-outline">
        <div className="flex flex-col gap-gutter-md mb-gutter-xl">
          <div className="flex items-center gap-gutter-sm">
            <span className="inline-block w-6 h-0.5 bg-primary" aria-hidden="true" />
            <span className="font-label text-label-md text-primary uppercase" data-design-text-token="label-md">
              Technical Web
            </span>
          </div>
          <h1
            className="font-headline text-display-lg-mobile md:text-display-lg text-on-surface"
            data-design-text-token="display-lg"
          >
            My toolkit. My playground.
          </h1>
          <p className="font-body text-body-md text-on-surface-variant max-w-prose" data-design-text-token="body-md">
            Select any category or node in the web below to inspect how each technology connects to
            my engineering work.
          </p>
        </div>

        {/* Category Tabs */}
        <div id="category-tabs" className="flex flex-wrap gap-gutter-sm" role="tablist" aria-label="Skill Categories">
          {SKILL_CATEGORIES.map((cat) => {
            const isActive = cat === activeCategory;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => handleCategoryChange(cat)}
                className={
                  isActive
                    ? 'px-gutter-md py-gutter-sm bg-primary text-on-primary rounded-sm font-label text-label-md uppercase transition-colors duration-state-change'
                    : 'px-gutter-md py-gutter-sm bg-surface-container border border-outline text-on-surface-variant hover:border-primary hover:text-on-surface rounded-sm font-label text-label-md uppercase transition-colors duration-state-change'
                }
              >
                {cat}
              </button>
            );
          })}
        </div>
      </section>

      {/* Interactive Technical Web + Node Inspector */}
      <section className="max-w-[1360px] mx-auto px-gutter-md md:px-page-margin py-section-sm md:py-section-sm">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
          {/* Left: Connected Skill Nodes Grid */}
          <div className="lg:col-span-8">
            <div id="skills-node-grid" className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-gutter-md">
              {filteredSkills.map((skill) => {
                const isSelected = skill.name === activeSkill.name;
                return (
                  <button
                    key={`${skill.cat}-${skill.name}`}
                    type="button"
                    onClick={() => setActiveSkill(skill)}
                    className={`skills-node-btn text-left rounded-sm p-gutter-md flex flex-col justify-between gap-gutter-sm border ${
                      isSelected
                        ? 'bg-surface-container-high border-primary'
                        : 'bg-surface-container border-outline hover:border-primary'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-gutter-sm w-full">
                      <span
                        className={`w-2 h-2 rounded-full ${isSelected ? 'bg-primary' : 'bg-secondary'}`}
                        aria-hidden="true"
                      />
                      <span className="font-label text-label-sm text-on-surface-variant uppercase">
                        {skill.cat.split(' ')[0]}
                      </span>
                    </div>
                    <span className="font-title text-title-md text-on-surface">{skill.name}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right: Live Node Inspector */}
          <aside className="lg:col-span-4 lg:sticky lg:top-24 bg-surface-container border border-outline rounded-sm p-gutter-lg flex flex-col gap-gutter-lg">
            <div className="flex items-center justify-between border-b border-outline-variant pb-gutter-md gap-gutter-sm">
              <span
                className="font-label text-label-sm text-primary-text uppercase"
                data-design-text-token="label-sm"
              >
                Node Inspector
              </span>
              <span
                id="inspector-category"
                className="font-label text-label-sm text-secondary-text uppercase text-right"
                data-design-text-token="label-sm"
              >
                {activeSkill.cat}
              </span>
            </div>

            <motion.div
              key={activeSkill.name}
              initial={prefersReducedMotion() ? false : { opacity: 0.4, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.22, ease: STITCH_EASE.panelReveal }}
              className="flex flex-col gap-gutter-lg"
            >
              <div className="flex flex-col gap-gutter-sm">
                <h2
                  id="inspector-title"
                  className="font-headline text-headline-md text-on-surface"
                  data-design-text-token="headline-md"
                >
                  {activeSkill.name}
                </h2>
                <p
                  id="inspector-desc"
                  className="font-body text-body-md text-on-surface-variant text-pretty"
                  data-design-text-token="body-md"
                >
                  {activeSkill.desc}
                </p>
              </div>

              <div className="bg-surface border border-outline-variant p-gutter-md rounded-sm flex flex-col gap-gutter-xs">
                <span
                  className="font-label text-label-sm text-on-surface-variant uppercase"
                  data-design-text-token="label-sm"
                >
                  Applied In
                </span>
                <span
                  id="inspector-project"
                  className="font-title text-title-md text-on-surface"
                  data-design-text-token="title-md"
                >
                  {activeSkill.project}
                </span>
              </div>
            </motion.div>

            <Button to={getRelatedProjectRoute(activeSkill)} variant="primary" className="w-full">
              <span data-design-text-token="label-md">Inspect Related Projects</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Button>
          </aside>
        </div>
      </section>
    </div>
  );
};
