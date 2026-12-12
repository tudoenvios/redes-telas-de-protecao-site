/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import HomePage from './components/HomePage';
import LocalLandingPage from './components/LocalLandingPage';
import ServiceAreasPage from './components/ServiceAreasPage';
import MosquitoScreensPage from './components/MosquitoScreensPage';
import ServiceTopicPage from './components/ServiceTopicPage';
import ProtectionPillarPage from './components/ProtectionPillarPage';
import CondoRankingGuidePage from './components/CondoRankingGuidePage';
import CatsApartmentGuidePage from './components/CatsApartmentGuidePage';
import WarehouseProtectionPage from './components/WarehouseProtectionPage';
import AntiBirdProtectionPage from './components/AntiBirdProtectionPage';
import BlogPage from './components/BlogPage';
import RealEstatePartnershipPage from './components/RealEstatePartnershipPage';
import { findServiceArea } from './data/serviceAreas';
import { findServiceTopic } from './data/serviceTopics';

export default function App() {
  const pathname = window.location.pathname.replace(/\/$/, '') || '/';
  const serviceArea = findServiceArea(pathname);
  const serviceTopic = findServiceTopic(pathname);

  if (serviceArea) {
    return <LocalLandingPage area={serviceArea} />;
  }

  if (pathname === '/servicos/rede-de-protecao-para-galpoes') {
    return <WarehouseProtectionPage />;
  }

  if (pathname === '/servicos/rede-anti-passaro') {
    return <AntiBirdProtectionPage />;
  }

  if (pathname === '/blog' || pathname.startsWith('/blog/')) {
    return <BlogPage />;
  }

  if (serviceTopic) {
    return <ServiceTopicPage topic={serviceTopic} />;
  }

  if (pathname === '/parcerias-imobiliarias') {
    return <RealEstatePartnershipPage />;
  }

  if (pathname === '/areas-atendidas') {
    return <ServiceAreasPage />;
  }

  if (pathname === '/telas-mosquiteiras') {
    return <MosquitoScreensPage />;
  }

  if (pathname === '/rede-de-protecao') {
    return <ProtectionPillarPage />;
  }

  if (pathname === '/guias/ranking-bairros-condominios-sao-paulo') {
    return <CondoRankingGuidePage />;
  }

  if (pathname === '/guias/como-proteger-gatos-em-apartamento') {
    return <CatsApartmentGuidePage />;
  }

  return <HomePage />;
}
