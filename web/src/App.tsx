
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { ProblemSection } from './components/ProblemSection';
import { AmplificationSection } from './components/AmplificationSection';
import { SolutionSection } from './components/SolutionSection';
import { TestimonialSection } from './components/TestimonialSection';
import { OfferSection } from './components/OfferSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import './index.css';

function App() {
    return (
        <div className="app">
            <Header />
            <main>
                <HeroSection />
                <ProblemSection />
                <AmplificationSection />
                <SolutionSection />
                <TestimonialSection />
                <OfferSection />
                <ContactSection />
            </main>
            <Footer />
        </div>
    );
}

export default App;
