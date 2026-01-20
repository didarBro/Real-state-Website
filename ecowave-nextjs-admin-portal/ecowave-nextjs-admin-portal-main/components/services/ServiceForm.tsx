'use client';
import React from 'react';
import { ServiceFormData, Service, ServiceFormProps } from './types';
import { HeroSection } from './sections/HeroSection';
import { StatsSection } from './sections/StatsSection';
import { PhilosophySection } from './sections/PhilosophySection';
import { ProjectsSection } from './sections/ProjectsSection';
import { DesignPatternSection } from './sections/DesignPatternSection';
import { ServiceRecommendationsSection } from './sections/ServiceRecommendationsSection';

export const ServiceForm: React.FC<ServiceFormProps> = ({
  formData,
  onHeroChange,
  onPhilosophyChange,
  imageFile,
  onImageChange,
  onProjectChange,
  onProjectImageChange,
  addProject,
  removeProject,
  onDesignPatternChange,
  onDesignPatternImageChange,
  addPattern,
  removePattern,
  onPatternFieldChange,
  toggleServiceSlug,
  onNestedChange,
  onFeaturedChange,
  projectImages,
  designPatternImages,
  onDesignPatternImageRemove,
  onDesignPatternExistingImageRemove,
  touchedFields,
  setTouchedFields,
  hasAttemptedSubmit,
}) => {
  return (
    <div className="pb-32">
      <HeroSection
        formData={formData}
        imageFile={imageFile}
        onHeroChange={onHeroChange}
        onImageChange={onImageChange}
        onFeaturedChange={onFeaturedChange}
        touchedFields={touchedFields}
        setTouchedFields={setTouchedFields}
        hasAttemptedSubmit={hasAttemptedSubmit}
      />

      <StatsSection
        formData={formData}
        onNestedChange={onNestedChange}
      />

      <PhilosophySection
        formData={formData}
        onPhilosophyChange={onPhilosophyChange}
        touchedFields={touchedFields}
        setTouchedFields={setTouchedFields}
        hasAttemptedSubmit={hasAttemptedSubmit}
      />

      <ProjectsSection
        formData={formData}
        projectImages={projectImages}
        onProjectChange={onProjectChange}
        onProjectImageChange={onProjectImageChange}
        addProject={addProject}
        removeProject={removeProject}
        touchedFields={touchedFields}
        setTouchedFields={setTouchedFields}
        hasAttemptedSubmit={hasAttemptedSubmit}
      />

      <DesignPatternSection
        formData={formData}
        designPatternImages={designPatternImages}
        onDesignPatternChange={onDesignPatternChange}
        onDesignPatternImageChange={onDesignPatternImageChange}
        onDesignPatternImageRemove={onDesignPatternImageRemove}
        onDesignPatternExistingImageRemove={onDesignPatternExistingImageRemove}
        addPattern={addPattern}
        removePattern={removePattern}
        onPatternFieldChange={onPatternFieldChange}
      />

      {/* <ServiceRecommendationsSection
        formData={formData}
        toggleServiceSlug={toggleServiceSlug}
      /> */}
    </div>
  );
};

