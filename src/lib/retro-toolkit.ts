// Additional tools are grounded in the portfolio's projects, FAQ, and career entries.
export const extraRetroSkills = [
  { name: 'JavaScript', description: 'Building interactive behavior and application logic for the web.' },
  { name: 'CSS', description: 'Creating responsive layouts, visual details, and custom interactions.' },
  { name: 'Node.js', description: 'Building server-side functionality for JavaScript applications.' },
  { name: 'PostgreSQL', description: 'Organizing application data with a relational database.' },
  { name: 'Supabase', description: 'Connecting application workflows to a PostgreSQL-backed platform.' },
  { name: 'GSAP', description: 'Animating custom interface details such as the portfolio’s pixel cursor trail.' },
  { name: 'Axios', description: 'Handling API requests in data-driven frontend projects.' },
  { name: 'Python', description: 'Teaching programming fundamentals through hands-on projects and games.' },
  { name: 'Bun', description: 'Running TypeScript tooling in the VanGio terminal assistant project.' },
  { name: 'SolidJS', description: 'Exploring reactive terminal interfaces in the VanGio project.' },
  { name: 'AI SDK', description: 'Connecting AI models and tooling in the VanGio project.' },
] as const

// Eight-by-eight pixel drawings represent each tool's purpose rather than brand logos.
export const skillPixels: Record<string, string[]> = {
  React: ['11101110','10101010','11101110','00000000','11101110','10101010','11101110','00000000'],
  TailwindCSS: ['00111000','01100110','11000011','00000000','00111000','01100110','11000011','00000000'],
  TypeScript: ['11111111','00011000','00011000','00011000','11011011','00111010','11011011','00000000'],
  HTML5: ['10000001','01000010','00100100','00011000','00100100','01000010','10000001','00000000'],
  'Next.js': ['11111111','10000001','11001001','10101001','10011001','10001001','11111111','00000000'],
  'Framer Motion': ['10000000','11000000','11111111','01111110','00111100','00011000','00001000','00000000'],
  'TanStack Query': ['01111110','11000011','10011001','10111101','10011001','11000011','01111110','00000000'],
  'Radix UI': ['00110000','01111000','11111100','00110000','00110000','00110000','00110000','00000000'],
  Redux: ['00110000','01111000','00110000','11111111','11011011','11011011','00110000','00000000'],
  JavaScript: ['11111111','10000001','10110001','10010001','10010111','11110101','11111111','00000000'],
  CSS: ['11111111','10000001','10111101','10000001','10111101','10000001','11111111','00000000'],
  'Node.js': ['00111100','01100110','11000011','11011011','11000011','01100110','00111100','00000000'],
  PostgreSQL: ['00111100','01111110','11011011','11011011','11000011','01111110','00111100','00000000'],
  Supabase: ['00001100','00011100','00111000','01111110','00011100','00111000','00110000','00000000'],
  GSAP: ['10000001','01000010','00100100','00011000','00111100','01011010','10011001','00000000'],
  Axios: ['11000011','01100110','00111100','00011000','00111100','01100110','11000011','00000000'],
  Python: ['01111000','11001100','11000000','01111000','00001100','11001100','01111000','00000000'],
  Bun: ['00111100','01111110','11111111','11011011','11111111','01111110','00100100','00000000'],
  SolidJS: ['11000000','11110000','01111100','00111110','00011111','00000111','00000011','00000000'],
  'AI SDK': ['00011000','01011010','00111100','11111111','00111100','01011010','00011000','00000000'],
}
