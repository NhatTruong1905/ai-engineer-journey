---
name: AI Engineer Journey
description: A learning workspace with slate surfaces and lavender actions.
colors:
  bg: '#171820'
  panel: '#22232f'
  surface: '#2b2d3c'
  border: '#56576b'
  muted: '#b9b9cc'
  text: '#f4f2fa'
  accent: '#c5b8f4'
  accent-soft: '#343047'
  on-accent: '#221934'
  success: '#9ed9bc'
  success-bg: '#233d33'
  danger: '#ffb6be'
  danger-bg: '#4a2934'
  overlay: '#080b14b8'
  hover: '#ffffff0a'
  heat-1: '#514664'
  heat-2: '#8f79b5'
  light-bg: '#f4f2fa'
  light-panel: '#ffffff'
  light-surface: '#eae7f2'
  light-border: '#858296'
  light-muted: '#5e5a70'
  light-text: '#252333'
  light-accent: '#6549a2'
  light-accent-soft: '#e9e2f5'
  light-on-accent: '#ffffff'
  light-success: '#236345'
  light-success-bg: '#e2f2e9'
  light-danger: '#9e263c'
  light-danger-bg: '#fbe7ec'
  light-hover: '#25233308'
  light-heat-1: '#d6c6ed'
  light-heat-2: '#a58acb'
typography:
  headline:
    fontFamily: 'Geist, Arial, Helvetica, sans-serif'
    fontSize: 'clamp(25px, 2.4vw, 35px)'
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: '-0.03em'
  title:
    fontFamily: 'Geist, Arial, Helvetica, sans-serif'
    fontSize: '21px'
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: '-0.02em'
  body:
    fontFamily: 'Geist, Arial, Helvetica, sans-serif'
    fontSize: '16px'
    lineHeight: 1.65
  button:
    fontFamily: 'Geist, Arial, Helvetica, sans-serif'
    fontSize: '14px'
    fontWeight: 600
    lineHeight: 1.5
rounded:
  control: '8px'
  field: '7px'
  stat: '12px'
  panel: '14px'
spacing:
  panel: '23px'
  next-card: '28px'
  dashboard-gap: '23px'
components:
  button-primary:
    backgroundColor: '{colors.accent}'
    textColor: '{colors.on-accent}'
    rounded: '{rounded.control}'
    padding: '10px 16px'
  button-secondary:
    backgroundColor: '{colors.surface}'
    textColor: '{colors.text}'
    rounded: '{rounded.control}'
    padding: '10px 16px'
  button-ghost:
    backgroundColor: 'transparent'
    textColor: '{colors.muted}'
    rounded: '{rounded.control}'
    padding: '10px 16px'
  button-danger:
    backgroundColor: '{colors.danger-bg}'
    textColor: '{colors.danger}'
    rounded: '{rounded.control}'
    padding: '10px 16px'
  panel:
    backgroundColor: '{colors.panel}'
    textColor: '{colors.text}'
    rounded: '{rounded.panel}'
    padding: '23px'
  field:
    backgroundColor: '{colors.panel}'
    textColor: '{colors.text}'
    rounded: '{rounded.field}'
    padding: '9px 11px'
  nav-active:
    backgroundColor: '{colors.accent-soft}'
    textColor: '{colors.accent}'
    rounded: '7px'
    padding: '10px 13px'
  status-in-progress:
    backgroundColor: '{colors.accent-soft}'
    textColor: '{colors.accent}'
    rounded: '5px'
    padding: '4px 7px'
---

# Design System: AI Engineer Journey

## Overview

**Creative North Star: "The Learning Workspace"**

A familiar workspace uses slate surfaces, lavender actions and numbered stages to organize the next learning task. The light theme keeps the same structure with pale cool surfaces and deep purple actions.

The user selected the category-standard preview and asked to keep its direction. The implementation is code-led, with Lucide icons and CSS surfaces; no shipping raster imagery is used.

**Key Characteristics:**

- Tonal surfaces with visible borders.
- Next topic and stage index before supporting analytics.
- Dark by default, with an explicit light-theme toggle.

## Colors

Slate neutrals support a soft lavender primary accent; light mode uses cool whites and a deeper purple accent. Frontmatter records the exact `globals.css` values: unsuffixed tokens are dark defaults and `light-` tokens are explicit overrides.

### Primary

`accent` identifies primary actions, active navigation, current stages and progress. `accent-soft` carries selected surfaces; `on-accent` carries primary-button text.

### Neutral

`bg` is the page canvas, `panel` is the card and dialog surface, and `surface` supports controls and empty heatmap cells. `border`, `text` and `muted` retain their semantic roles in both themes. `overlay` is shared across themes.

Success and danger each pair text/border colors with a background token. The heatmap uses `surface`, `heat-1`, `heat-2`, then `accent`.

## Typography

**Display / Body Fonts:** Geist, Arial, Helvetica, sans-serif. Geist is loaded through `next/font/google`; headings and body share the family.

### Hierarchy

- **Headline:** responsive headline token; page headings use 28px below 640px.
- **Title:** 21px; panel headings use 20px. Next-topic headings use 27px, reduced to 25px below 768px.
- **Body:** 16px with 1.65 line-height; supporting page and card copy commonly uses 15px.
- **Label:** 12?14px for navigation, status, metadata and controls. Statistic values use 29px with tabular numerals, reduced to 26px below 768px.

## Layout

The fixed desktop sidebar is 234px wide; the main shell offsets by the same amount. The main content caps at 1600px and uses 38px horizontal padding, reduced to 18px below 640px. The topbar is 73px high, reduced to 66px below 960px.

The dashboard uses four statistic columns and two equal primary columns. Primary columns collapse below 1050px. Below 960px the sidebar becomes a 240px off-canvas drawer. Below 768px statistics use two columns and the dashboard reorders next topic, statistics, stage summary, daily goal and analytics. Resource, note, project and settings grids collapse below 640px.

Spacing is component-specific: dashboard stack 23px, primary grid 22px, statistics gap 15px, standard panel padding 23px and next-topic padding 28px (23px below 768px).

## Elevation & Depth

Depth comes from tonal surfaces, 1px borders and the dark overlay. Cards, primary buttons and dialogs explicitly use no box shadow. The mobile drawer backdrop uses a 2px blur; dialogs use no backdrop blur.

Control color feedback takes 0.16s, progress width feedback 0.2s and the mobile drawer transform 0.2s. Reduced-motion preference disables transitions and animations.

## Shapes

Panels and next-topic cards use 14px corners; statistics use 12px. Shared buttons use 8px corners, fields and navigation 7px, status chips 5px and tags 4px. Progress tracks and heatmap details use their own compact shapes.

## Components

Account and cloud-session controls extend Settings using the same panels, labeled fields and buttons. The account section spans the settings grid, with form content limited to 48rem and introductory text to 75ch. Loading, account scope, import target and request failures use text labels; cloud and local are never distinguished by color alone.

- **Buttons:** filled accent primary, bordered secondary, transparent ghost and danger variants. All shared buttons have a 44px minimum height. Primary hover brightens to 1.08; secondary hover uses `accent-soft`; disabled controls use 0.5 opacity and a not-allowed cursor. No additional pressed color is defined.
- **Inputs:** visible labels, panel background, 1px border, 7px corners and at least 44px single-line height. Error text uses `danger`. Search has a shared outlined wrapper.
- **Navigation:** muted icon-and-label rows; the active route uses `accent-soft` with `accent` text. The numbered stage index uses the same selected treatment, while completed stages use `success`.
- **Cards:** bordered panel surfaces with explicit headings. The next-topic card groups stage metadata, topic, criteria/practice copy and its primary action.
- **Status chips:** text plus a small dot; in-progress uses the accent pair and completed uses the success pair. Labels convey state alongside color.
- **Dialogs:** panel surface over the shared overlay, no shadow, scroll-limited content and visible action controls.
- **Theme toggle:** sun/moon icon with the target theme label, hidden visually below 768px while the accessible label remains. The theme is stored separately from learner backups; storage failure keeps the current visit's appearance and shows a status notice.

Shared keyboard focus is a 2px accent outline with 4px offset; search uses 3px offset on its wrapper. Hover and disabled feedback are defined where applicable; the CSS has no separate universal active/pressed treatment.

## Do's and Don'ts

### Do:

- **Do** use the shared semantic colors in both themes.
- **Do** preserve the 44px minimum height of shared buttons and single-line fields.
- **Do** use the 2px accent focus outline with 4px offset for interactive controls.
- **Do** keep learning completion and activity tied to explicit learner data.

### Don't:

- **Don't** hard-code dark-theme colors into new components.
- **Don't** turn planned AI features into simulated responses.
- **Don't** add decorative imagery or long motion sequences to the learning workspace.
