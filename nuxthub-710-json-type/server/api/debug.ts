// Debug: check schema types directly
import { projects } from 'hub:db:schema'

// Hover over 'projects' - does it have correct column types?
export const test = projects

// Hover over 'styles' column
export const stylesColumn = projects.styles

// What's the inferred type?
type ProjectsType = typeof projects
type StylesColumnType = typeof projects.styles
