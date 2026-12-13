import { AboutSkillsJourney } from "./AboutSkillsJourney";
import { ExperienceContact } from "./ExperienceContact";
import { FeaturedProjects } from "./FeaturedProjects";
import { Hero } from "./Hero";

import './HomeScreen.css';
const HomeScreen = () => {

    return (
        <section id="homeScreen" className="asj-section">
                <Hero />
                <AboutSkillsJourney />
                <FeaturedProjects />
                <ExperienceContact />
        </section>
    );
}
export default HomeScreen;
