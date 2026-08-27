import 'react'

declare module 'react' {
  interface StyleHTMLAttributes<T> {
    jsx?: boolean
    children?: string
  }
}

declare global {
  namespace JSX {
    interface IntrinsicElements {
      'style': React.DetailedHTMLProps<
        React.StyleHTMLAttributes<HTMLStyleElement> & {
          jsx?: boolean
          children?: string
        },
        HTMLStyleElement
      >
    }
  }
}

export {}
