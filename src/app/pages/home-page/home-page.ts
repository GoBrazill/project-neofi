import { Component } from '@angular/core';
import { HeroSection } from '../../components/hero-section/hero-section';
import { PartnerSection } from '../../components/partner-section/partner-section';
import { FeaturesSection } from '../../components/features-section/features-section';
import { StatisticsSection } from '../../components/statistics-section/statistics-section';
import { BlockchainTechnologySection } from '../../components/blockchain-technology-section/blockchain-technology-section';
import { FaqSection } from '../../components/faq-section/faq-section';
import { RevolutonarySection } from '../../components/revolutonary-section/revolutonary-section';

@Component({
  selector: 'app-home-page',
  imports: [
    HeroSection,
    PartnerSection,
    FeaturesSection,
    StatisticsSection,
    BlockchainTechnologySection,
    FaqSection,
    RevolutonarySection,
  ],
  templateUrl: './home-page.html',
  styleUrl: './home-page.scss',
})
export class HomePage {

}
