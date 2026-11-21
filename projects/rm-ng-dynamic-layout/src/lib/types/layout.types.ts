/**
 * Layout configuration interface
 */
export interface LayoutConfig {
  /** Number of columns in the grid */
  columns?: number;
  /** Number of rows in the grid */
  rows?: number;
  /** Gap between grid items */
  gap?: string;
  /** Column gap */
  columnGap?: string;
  /** Row gap */
  rowGap?: string;
  /** Grid template columns (overrides columns) */
  templateColumns?: string;
  /** Grid template rows (overrides rows) */
  templateRows?: string;
  /** Grid template areas */
  templateAreas?: string;
  /** Auto columns sizing */
  autoColumns?: string;
  /** Auto rows sizing */
  autoRows?: string;
  /** Auto flow direction */
  autoFlow?: 'row' | 'column' | 'row dense' | 'column dense';
}

/**
 * Layout item configuration interface
 */
export interface LayoutItemConfig {
  /** Column span */
  colSpan?: number;
  /** Row span */
  rowSpan?: number;
  /** Column start position */
  colStart?: number;
  /** Column end position */
  colEnd?: number;
  /** Row start position */
  rowStart?: number;
  /** Row end position */
  rowEnd?: number;
  /** Grid area name */
  area?: string;
  /** Item order */
  order?: number;
  /** Justify self */
  justifySelf?: 'start' | 'end' | 'center' | 'stretch';
  /** Align self */
  alignSelf?: 'start' | 'end' | 'center' | 'stretch';
}

/**
 * Responsive breakpoint configuration
 */
export interface ResponsiveConfig<T> {
  /** Default configuration */
  default?: T;
  /** Small screens (min-width: 576px) */
  sm?: T;
  /** Medium screens (min-width: 768px) */
  md?: T;
  /** Large screens (min-width: 992px) */
  lg?: T;
  /** Extra large screens (min-width: 1200px) */
  xl?: T;
  /** Extra extra large screens (min-width: 1400px) */
  xxl?: T;
}
