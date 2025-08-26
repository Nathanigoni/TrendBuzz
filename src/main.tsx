import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './components/index.css'
import Nav from './components/Nav.tsx'
import Hero from './components/Hero.tsx'
import MovieRow from './components/MovieRow.tsx'
import '@fontsource/eagle-lake';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Nav />
    <Hero/>
    <MovieRow/>
  </StrictMode>,
)
