import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from "./components/header/header";
import { HeaderOauth2 } from './components/header-oauth2/header-oauth2';
import { HeroSection } from './components/hero-section/hero-section';
import { PartnerSection } from './components/partner-section/partner-section';
import { FeaturesSection } from './components/features-section/features-section';
import { StatisticsSection } from './components/statistics-section/statistics-section';
import { BlockchainTechnologySection } from './components/blockchain-technology-section/blockchain-technology-section';
import { FaqSection } from './components/faq-section/faq-section';
import { RevolutonarySection } from './components/revolutonary-section/revolutonary-section';
import { Footer } from './components/footer/footer';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet,
    // Header,
    HeaderOauth2,
    HeroSection,
    PartnerSection,
    FeaturesSection,
    StatisticsSection,
    BlockchainTechnologySection,
    FaqSection,
    RevolutonarySection,
    Footer
  ],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('neofi');
}
