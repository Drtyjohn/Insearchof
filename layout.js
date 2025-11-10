import '../styles/globals.css'
export const metadata = {
  title: 'In Search Of',
  description: 'A modern marketplace built around intention — designed with simplicity and warmth.'
}
export default function RootLayout({ children }){
  return (
    <html lang="en">
      <head>
        <link rel="manifest" href="/manifest.json" />
        <link rel="icon" href="/favicon.svg" />
        <meta name="theme-color" content="#fbf7f3" />
      </head>
      <body>
        {children}
        <script dangerouslySetInnerHTML={{__html:`(function(){ if('serviceWorker' in navigator){navigator.serviceWorker.register('/service-worker.js').catch(()=>{});} })()`}} />
      </body>
    </html>
  )
}
