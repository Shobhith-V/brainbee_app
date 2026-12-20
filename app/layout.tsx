import './style.css'
export const metadata = {title:'NeuroBee | Brain Bee practice',description:'Practice neuroscience, review flashcards and test your knowledge.'}
export default function Layout({children}:{children:React.ReactNode}) {
  return <html lang="en"><body>{children}</body></html>
}
