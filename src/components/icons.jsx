const Svg = ({ children, size = '1em' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    {children}
  </svg>
)

export const eyeIcon = <Svg><path d="M2 12s3.6-6 10-6 10 6 10 6-3.6 6-10 6-10-6-10-6Z" /><circle cx="12" cy="12" r="2.5" /></Svg>
export const playIcon = <Svg><path d="m7 4 12 8-12 8Z" fill="currentColor" /></Svg>
export const stopIcon = <Svg><rect x="6" y="6" width="12" height="12" fill="currentColor" /></Svg>
export const resetIcon = <Svg><path d="M3 12a9 9 0 1 0 3-6.7" /><path d="M3 4v5h5" /></Svg>
export const presetsIcon = <Svg><path d="M4 6h16M4 12h16M4 18h16" /><circle cx="8" cy="6" r="1.4" fill="currentColor" /><circle cx="15" cy="12" r="1.4" fill="currentColor" /><circle cx="11" cy="18" r="1.4" fill="currentColor" /></Svg>
export const diagramIcon = <Svg><path d="M4 15c3-8 5-8 8 0s5 8 8 0" /><path d="M4 9c3 8 5 8 8 0s5-8 8 0" /></Svg>
export const drawIcon = <Svg><path d="M12 19H20" /><path d="M16 4 4 16l4 4 12-12-4-4Z" /></Svg>
export const closeIcon = <Svg><path d="M5 5 19 19M19 5 5 19" /></Svg>
export const expandIcon = <Svg><path d="M8 3H3v5M16 3h5v5M8 21H3v-5M16 21h5v-5" /></Svg>
export const searchIcon = <Svg><circle cx="11" cy="11" r="6" /><path d="m16 16 5 5" /></Svg>
export const infoIcon = <Svg><circle cx="12" cy="12" r="9" /><path d="M12 11v5" /><path d="M12 8v.01" /></Svg>
