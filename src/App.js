
import './App.css';

import Hero from './components/Hero/Hero.jsx';
import Services from './components/services/Services.jsx';
import Portfolio from './components/portfolio/Portfolio.jsx';
import Contact from './components/contact/Contact.jsx';

const App = () => {
  return (
    <div className="container">
      <section className="#home"><Hero /></section>
      <section className='#service'><Services /></section>
      <section className='#portfolio'><Portfolio /></section>
      <section className='contact'><Contact /></section>

    </div>
  )
}

export default App
