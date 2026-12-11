import { createRoot } from 'react-dom/client'
import './styles/theme.css'
import './styles/sections.css'
import App from './App'
import { WeddingProvider, resolveWedding } from './data/context'
createRoot(document.getElementById('root')!).render(<WeddingProvider data={resolveWedding()}><App /></WeddingProvider>)
