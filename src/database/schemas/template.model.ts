// src/template-types.ts (FINAL DEFINITIVE FIX)

import { PopulatedDoc, Document } from 'mongoose';
import { TemplateService } from './TemplateService.model';
import { TemplateReportSection } from './TemplateReportSection.model';
import { TemplateFinding } from './TemplateFinding.model';


// 1. Import the BASE SCHEMA CLASSES only (to avoid Document conflicts)


// --- Define Local Document Types for Inheritance ---
// This safely gives us the base properties + Mongoose methods without circular imports.
type TemplateServiceDoc = TemplateService & Document;
type TemplateReportSectionDoc = TemplateReportSection & Document;
type TemplateFindingDoc = TemplateFinding & Document;

// --- 1. FINDING ---
// Base populated type, inherits all Document properties.
export interface PopulatedTemplateFinding extends TemplateFindingDoc {}

// --- 2. SECTION ---
// OMIT the conflicting reference array ('defaultFindings') from the base Document type.
export interface PopulatedTemplateReportSection
  extends Omit<TemplateReportSectionDoc, 'defaultFindings'> {
  // Redefine the property as the populated type (optional, for safety)
  defaultFindings?: PopulatedDoc<PopulatedTemplateFinding[]>;
}

// --- 3. SERVICE (Fixes the persistent error) ---
// OMIT the conflicting reference array ('sections') from the base Document type.
export interface PopulatedTemplateService
  extends Omit<TemplateServiceDoc, 'sections'> {
  // Redefine the property correctly
  sections?: PopulatedDoc<PopulatedTemplateReportSection[]>;
}
