import { useState } from 'react';
import { BrowserRouter as Router } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Shield, 
  Gauge, 
  MapPin, 
  Phone, 
  Clock, 
  ArrowRight, 
  CheckCircle2, 
  Menu, 
  X, 
  ChevronDown, 
  Star, 
  Lock, 
  Award
} from 'lucide-react';

// Interfaces for structured data
interface Service {
  id: string;
  title: string;
  description: string;
  price: string;
  image: string;
  features: string[];
}

interface FAQItem {
  question: string;
  answer: string;
}

export default function App() {
  return (
    <Router>
      <MainLayout />
    </Router>
  );
}

function MainLayout() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeFAQ, setActiveFAQ] = useState<number | null>(null);

  const whatsappUrl = "https://wa.me/5511999333062?text=Ol%C3%A1%2C%20gostaria%20de%20solicitar%20um%20or%C3%A7amento%20para%20est%C3%A9tica%20automotiva%20na%20Matsumoto.";

  // Services data
  const services: Service[] = [
    {
      id: "vitrificacao",
      title: "Vitrificação Cerâmica 9H+",
      description: "Proteção nano-tecnológica alemã para o verniz. Cria uma camada de vidro de extrema dureza que repele água, poeira e protege contra riscos leves e raios UV por até 5 anos.",
      price: "A partir de R$ 1.490",
      image: "/images/img_1.jpg",
      features: ["Proteção permanente por até 60 meses", "Efeito super hidrofóbico (repulsão de líquidos)", "Brilho tridimensional profundo (efeito espelho)", "Proteção contra fezes de pássaros e seiva de árvore"]
    },
    {
      id: "correcao",
      title: "Polimento Técnico & Correção",
      description: "Processo cirúrgico de correção do verniz para eliminação de até 95% de riscos, hologramas e marcas de lavagem inadequada. Devolve a nitidez absoluta da pintura.",
      price: "A partir de R$ 890",
      image: "/images/img_2.jpg",
      features: ["Nivelamento microscópico do verniz", "Eliminação completa de marcas de holograma", "Brilho reflexivo impecável", "Preparação ideal para proteção cerâmica"]
    },
    {
      id: "ppf",
      title: "Película PPF Autoregenerativa",
      description: "A blindagem física definitiva contra pedradas de estrada, arranhões e pequenos impactos cotidianos. Película poliuretânica ultra-resistente e invisível.",
      price: "A partir de R$ 4.500",
      image: "/images/img_3.jpg",
      features: ["Cura térmica automática de arranhões", "Resistência extrema a detritos e fricção", "Transparência óptica de 99%", "Garantia contratual de 10 anos"]
    },
    {
      id: "detalhamento-interno",
      title: "Higienização & Spa Interno",
      description: "Desmontagem técnica opcional e higienização profunda de toda a cabine. Tratamento premium com condicionamento e hidratação de couro ou alcântara.",
      price: "A partir de R$ 650",
      image: "/images/img_4.jpg",
      features: ["Oxi-sanitização avançada contra fungos/bactérias", "Condicionamento e proteção UV de plásticos", "Tratamento de couro com toque seco original", "Limpeza detalhada de dutos e frestas"]
    }
  ];

  // FAQ data
  const faqs: FAQItem[] = [
    {
      question: "Qual o tempo de duração da Vitrificação?",
      answer: "A vitrificação de pintura da Matsumoto utiliza produtos importados de padrão europeu e japonês, garantindo proteção por até 5 anos, dependendo dos cuidados e manutenções periódicas recomendadas a cada 6 meses."
    },
    {
      question: "O que é o PPF e qual a diferença do adesivo comum?",
      answer: "O PPF (Paint Protection Film) é uma película de poliuretano de alta tecnologia desenvolvida militarmente para resistir a impactos físicos, como pedriscos na rodovia. Diferente de adesivos comuns, ele é auto-regenerativo: pequenos riscos somem sozinhos ao entrar em contato com o calor do sol ou água morna."
    },
    {
      question: "Como funciona a garantia do serviço na Matsumoto?",
      answer: "Oferecemos garantia documentada em todos os nossos serviços high-ticket. A vitrificação acompanha certificado de aplicação físico e digital, e o PPF possui garantia de fábrica contra amarelamento e bolhas de até 10 anos."
    },
    {
      question: "Preciso agendar com antecedência?",
      answer: "Sim. Como trabalhamos com foco em perfeição cirúrgica, limitamos a entrada a no máximo 2 veículos por vez no estúdio de São Caetano do Sul. Isso garante dedicação total e exclusiva ao seu carro."
    }
  ];

  // Utility to scroll smoothly
  const scrollToId = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setMobileMenuOpen(false);
  };

  return (
    <div className="relative min-h-screen bg-obsidian text-titanium-light overflow-x-hidden font-sans">
      
      {/* BACKGROUND GLOWS */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-carmine/5 rounded-full blur-[120px] pointer-events-none -z-10" />
      <div className="absolute top-[40%] right-1/4 w-[600px] h-[600px] bg-carmine/3 rounded-full blur-[140px] pointer-events-none -z-10" />

      {/* HEADER */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-obsidian/85 backdrop-blur-md border-b border-white/5 transition-all duration-300">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center space-x-3 cursor-pointer" onClick={() => scrollToId('hero')}>
            <div className="w-10 h-10 rounded-lg bg-carmine flex items-center justify-center shadow-glow-red relative overflow-hidden">
              <span className="font-heading font-black text-xl text-white tracking-widest">M</span>
              <div className="absolute inset-0 bg-white/20 transform -skew-x-12 translate-x-full hover:translate-x-[-150%] transition-transform duration-1000" />
            </div>
            <div>
              <span className="font-heading text-lg font-bold text-white tracking-wider block leading-tight">MATSUMOTO</span>
              <span className="text-[10px] text-carmine font-semibold tracking-[0.25em] block uppercase">Estética Automotiva</span>
            </div>
          </div>

          {/* Desktop Nav Links */}
          <nav className="hidden md:flex items-center space-x-8">
            <button onClick={() => scrollToId('hero')} className="text-sm font-medium hover:text-carmine transition-colors">Início</button>
            <button onClick={() => scrollToId('servicos')} className="text-sm font-medium hover:text-carmine transition-colors">Serviços</button>
            <button onClick={() => scrollToId('bento-local')} className="text-sm font-medium hover:text-carmine transition-colors">O Estúdio</button>
            <button onClick={() => scrollToId('depoimentos')} className="text-sm font-medium hover:text-carmine transition-colors">Diferenciais</button>
            <button onClick={() => scrollToId('faq')} className="text-sm font-medium hover:text-carmine transition-colors">Dúvidas</button>
          </nav>

          {/* Header Action button */}
          <div className="hidden md:flex items-center">
            <a 
              href={whatsappUrl} 
              target="_blank" 
              rel="noopener noreferrer"
              className="px-6 py-2.5 rounded-full bg-white text-obsidian font-semibold text-sm hover:bg-carmine hover:text-white transition-all duration-300 shadow-glow-white hover:shadow-glow-red flex items-center gap-2 group"
            >
              <span>Orçamento Premium</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>
          </div>

          {/* Mobile Menu Icon */}
          <button 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-white hover:text-carmine transition-colors"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Navigation Dropdown */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden bg-obsidian border-b border-white/10"
            >
              <div className="px-6 py-6 flex flex-col space-y-4">
                <button onClick={() => scrollToId('hero')} className="text-left py-2 font-medium border-b border-white/5">Início</button>
                <button onClick={() => scrollToId('servicos')} className="text-left py-2 font-medium border-b border-white/5">Serviços</button>
                <button onClick={() => scrollToId('bento-local')} className="text-left py-2 font-medium border-b border-white/5">O Estúdio</button>
                <button onClick={() => scrollToId('depoimentos')} className="text-left py-2 font-medium border-b border-white/5">Diferenciais</button>
                <button onClick={() => scrollToId('faq')} className="text-left py-2 font-medium border-b border-white/5">Dúvidas</button>
                <a 
                  href={whatsappUrl}
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-full py-3 rounded-xl bg-carmine text-white text-center font-bold shadow-glow-red flex items-center justify-center gap-2"
                >
                  <Phone className="w-4 h-4" />
                  <span>Chamar no WhatsApp</span>
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* HERO SECTION */}
      <section 
        id="hero" 
        className="relative h-screen max-h-screen min-h-[600px] w-full flex items-center overflow-hidden bg-obsidian pt-20"
      >
        <div className="max-w-7xl mx-auto w-full h-full px-6 flex items-center">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center w-full h-full py-6">
            
            {/* Left Content Column */}
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="flex flex-col justify-center text-left space-y-5"
            >
              {/* Badge */}
              <div className="inline-flex items-center self-start px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-semibold text-carmine tracking-wider uppercase gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-carmine animate-pulse" />
                Estúdio de Detalhamento Exclusivo
              </div>

              {/* Title - Citing exact Street, District and City as required */}
              <h1 className="font-heading text-3xl md:text-5xl font-extrabold text-white leading-[1.1] tracking-tight">
                O único detalhamento do <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-titanium-dark">Bairro Osvaldo Cruz</span> que entrega padrão de showroom europeu em <span className="text-carmine">São Caetano do Sul</span>.
              </h1>

              {/* Subtitle */}
              <p className="text-titanium text-sm md:text-base max-w-lg leading-relaxed font-light">
                Tratamento cirúrgico para supercarros. Vitrificação 9H, polimento técnico corretivo e películas regenerativas PPF aplicadas por especialistas certificados na Rua Paschoale Cavana, 242.
              </p>

              {/* CTA Group */}
              <div className="flex flex-col sm:flex-row items-center gap-4 pt-2">
                <a 
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-carmine hover:bg-carmine-dark text-white font-bold text-base transition-all duration-300 shadow-glow-red text-center flex items-center justify-center gap-2 group"
                >
                  <span>Garantir Vaga Exclusiva</span>
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </a>
                <button 
                  onClick={() => scrollToId('servicos')}
                  className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-white/5 hover:bg-white/10 text-white font-semibold text-base transition-all border border-white/10 text-center"
                >
                  Conhecer Serviços
                </button>
              </div>

              {/* Minimal Trust Badge */}
              <div className="flex items-center gap-6 pt-3 text-xs text-titanium-dark">
                <div className="flex items-center gap-1.5">
                  <Shield className="w-4 h-4 text-carmine" />
                  <span>Produtos Originais Certificados</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Gauge className="w-4 h-4 text-carmine" />
                  <span>Controle de Temperatura de Cura</span>
                </div>
              </div>
            </motion.div>

            {/* Right Media Column */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative hidden lg:flex items-center justify-center h-full max-h-[70vh] w-full"
            >
              {/* Main Image Frame with sleek glow */}
              <div className="relative w-full h-[55vh] rounded-3xl overflow-hidden border border-white/10 shadow-premium group">
                <img 
                  src="/images/img_5.jpg" 
                  alt="Estética Automotiva Premium Matsumoto"
                  className="w-full h-full object-cover transform scale-100 group-hover:scale-105 transition-transform duration-700"
                />
                
                {/* Visual dark overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-transparent to-transparent opacity-60" />
                
                {/* Floating Glassmorphism Review Card */}
                <motion.div 
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.6 }}
                  className="absolute bottom-6 left-6 right-6 p-5 glass-card rounded-2xl flex items-center justify-between border-white/10 shadow-premium"
                >
                  <div className="flex flex-col space-y-1">
                    <span className="text-[10px] text-carmine font-bold uppercase tracking-wider">Lançamento Exclusivo</span>
                    <div className="flex items-center space-x-1.5">
                      {/* Exact ratings & review count requested by user briefing (rating: None, count: 0) */}
                      <span className="font-heading text-lg font-bold text-white">⭐ Novo no Google Maps</span>
                    </div>
                    <span className="text-xs text-titanium">Estúdio físico recém-inaugurado (0 avaliações)</span>
                  </div>
                  <div className="px-3 py-1.5 rounded-lg bg-carmine/25 border border-carmine/45 text-[10px] text-white font-bold uppercase tracking-widest">
                    Visite-nos
                  </div>
                </motion.div>
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* SERVICES SECTION */}
      <section id="servicos" className="py-24 bg-obsidian-light border-y border-white/5">
        <div className="max-w-7xl mx-auto px-6">
          
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs text-carmine font-bold tracking-[0.2em] uppercase">SERVIÇOS DE ELITE</span>
            <h2 className="font-heading text-3xl md:text-4xl font-extrabold mt-3 mb-4 text-white">
              Engenharia Estética de Alta Performance
            </h2>
            <p className="text-titanium text-sm md:text-base font-light">
              Cada veículo passa por uma análise de micragem digital antes de qualquer intervenção. Conheça nossos tratamentos de preservação e embelezamento.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {services.map((service, index) => (
              <motion.div 
                key={service.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="glass-card glass-card-hover rounded-3xl overflow-hidden p-6 md:p-8 flex flex-col justify-between"
              >
                <div>
                  {/* Service Image */}
                  <div className="w-full h-48 rounded-2xl overflow-hidden border border-white/5 mb-6 relative">
                    <img 
                      src={service.image} 
                      alt={service.title} 
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-obsidian/70 to-transparent" />
                  </div>

                  <div className="flex justify-between items-start mb-4">
                    <h3 className="font-heading text-xl md:text-2xl font-bold text-white">{service.title}</h3>
                    <span className="text-sm font-semibold text-carmine bg-carmine/10 px-3 py-1 rounded-full border border-carmine/20">{service.price}</span>
                  </div>

                  <p className="text-titanium text-xs md:text-sm leading-relaxed mb-6 font-light">{service.description}</p>
                  
                  {/* Features list */}
                  <ul className="space-y-2 mb-8">
                    {service.features.map((feature, fIndex) => (
                      <li key={fIndex} className="flex items-center text-xs text-titanium-light gap-2">
                        <CheckCircle2 className="w-4 h-4 text-carmine shrink-0" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <a 
                  href={`${whatsappUrl}&text=Olá,%20gostaria%20de%20conversar%20sobre%20o%20serviço%20de%20${encodeURIComponent(service.title)}.`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3 rounded-xl bg-white/5 hover:bg-carmine text-white hover:text-white border border-white/10 hover:border-carmine text-center font-bold text-xs uppercase tracking-wider transition-all duration-300 flex items-center justify-center gap-2 group"
                >
                  <span>Reservar Horário</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </a>
              </motion.div>
            ))}
          </div>

        </div>
      </section>

      {/* BENTO BOX - DOMINÂNCIA LOCAL */}
      <section id="bento-local" className="py-24 bg-obsidian">
        <div className="max-w-7xl mx-auto px-6">
          
          <div className="max-w-3xl mb-12">
            <span className="text-xs text-carmine font-bold tracking-[0.2em] uppercase">DOMINÂNCIA LOCAL</span>
            <h2 className="font-heading text-3xl md:text-4xl font-extrabold mt-3 text-white">
              O Epicentro do Detalhamento Automotivo em São Caetano
            </h2>
          </div>

          {/* Bento Box Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            
            {/* Box 1: The Google Map (2 columns in desktop) */}
            <div className="lg:col-span-2 glass-card rounded-3xl p-6 min-h-[350px] lg:min-h-[450px] flex flex-col justify-between border-white/10 shadow-premium relative overflow-hidden group">
              <div className="mb-4">
                <span className="text-[10px] text-carmine font-bold uppercase tracking-wider">Localização Estratégica</span>
                <h3 className="font-heading text-lg font-bold text-white mt-1">Sua máquina no estúdio mais seguro da região</h3>
                <p className="text-xs text-titanium font-light mt-1">Rua Paschoale Cavana, 242 - Osvaldo Cruz, São Caetano do Sul - SP</p>
              </div>
              
              {/* Map embed */}
              <div className="w-full flex-1 rounded-2xl overflow-hidden border border-white/5 shadow-xl relative min-h-[220px]">
                <iframe 
                  className="w-full h-full rounded-2xl shadow-xl border-0 min-h-[220px]" 
                  loading="lazy" 
                  src="https://maps.google.com/maps?q=-23.636374,-46.565845&z=15&output=embed"
                  title="Mapa Matsumoto Estética Automotiva"
                ></iframe>
              </div>
            </div>

            {/* Box 2: Aggressive Sales Copy (1 column) */}
            <div className="glass-card rounded-3xl p-6 md:p-8 flex flex-col justify-between border-white/10 shadow-premium bg-gradient-to-br from-carbon via-carbon-light to-obsidian">
              <div>
                <span className="text-[10px] text-carmine font-bold uppercase tracking-wider">Diferencial Único</span>
                <h3 className="font-heading text-xl md:text-2xl font-bold text-white mt-2 mb-4">
                  Por que a Matsumoto domina o mercado em São Caetano do Sul
                </h3>
                <p className="text-xs md:text-sm text-titanium leading-relaxed font-light mb-4">
                  Enquanto lava-rápidos comuns utilizam químicos ácidos e panos sujos que destroem seu verniz, a Matsumoto atua sob o padrão cirúrgico de detalhamento.
                </p>
                <p className="text-xs md:text-sm text-titanium leading-relaxed font-light">
                  Possuímos cabine climatizada com filtragem de ar ativa para vitrificação perfeita, luzes de inspeção alemãs Scangrip que expõem o menor defeito e seguro de cobertura total para supercarros enquanto estiverem sob nossos cuidados.
                </p>
              </div>

              <div className="pt-6 border-t border-white/5 flex items-center justify-between">
                <div className="flex flex-col">
                  <span className="text-[10px] text-titanium-dark uppercase">Controle de Cura</span>
                  <span className="text-xs text-white font-semibold">Tecnologia Infravermelho</span>
                </div>
                <div className="w-10 h-10 rounded-full bg-carmine/10 flex items-center justify-center">
                  <Award className="w-5 h-5 text-carmine" />
                </div>
              </div>
            </div>

            {/* Box 3: Detail badge (1 column in desktop) */}
            <div className="glass-card rounded-3xl p-6 flex flex-col justify-between border-white/10 shadow-premium">
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-xl bg-carmine/10 flex items-center justify-center">
                  <Lock className="w-6 h-6 text-carmine" />
                </div>
                <div>
                  <h4 className="font-heading text-lg font-bold text-white">Privacidade & Segurança</h4>
                  <p className="text-xs text-titanium leading-relaxed font-light mt-1.5">
                    Estúdio fechado com monitoramento interno de 24 horas por câmeras de alta definição e sistema de alarme blindado. Seus dados e seu veículo com sigilo total.
                  </p>
                </div>
              </div>
              <div className="pt-4 text-xs font-semibold text-carmine flex items-center gap-1">
                <span>Instalações 100% Blindadas</span>
              </div>
            </div>

            {/* Box 4: Detail badge (1 column in desktop) */}
            <div className="glass-card rounded-3xl p-6 flex flex-col justify-between border-white/10 shadow-premium">
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-xl bg-carmine/10 flex items-center justify-center">
                  <Clock className="w-6 h-6 text-carmine" />
                </div>
                <div>
                  <h4 className="font-heading text-lg font-bold text-white">Atendimento Concorrido</h4>
                  <p className="text-xs text-titanium leading-relaxed font-light mt-1.5">
                    Trabalhamos sob agendamento restrito para entregar o máximo de atenção a cada detalhe. Recomendamos agendar sua vaga com no mínimo 7 dias de antecedência.
                  </p>
                </div>
              </div>
              <div className="pt-4 text-xs font-semibold text-carmine flex items-center gap-1">
                <span>Vagas limitadas por semana</span>
              </div>
            </div>

            {/* Box 5: Detail badge (1 column in desktop) */}
            <div className="glass-card rounded-3xl p-6 flex flex-col justify-between border-white/10 shadow-premium bg-gradient-to-r from-carmine/20 to-transparent">
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-xl bg-carmine flex items-center justify-center shadow-glow-red">
                  <Star className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h4 className="font-heading text-lg font-bold text-white">Garantia Documentada</h4>
                  <p className="text-xs text-titanium leading-relaxed font-light mt-1.5">
                    Todos os serviços de vitrificação cerâmica e PPF são acompanhados de termo físico e instruções detalhadas de lavagem técnica pós-serviço.
                  </p>
                </div>
              </div>
              <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="pt-4 text-xs font-bold text-white hover:text-carmine transition-colors flex items-center gap-1.5 group">
                <span>Solicitar orçamento agora</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </a>
            </div>

          </div>

        </div>
      </section>

      {/* WHY CHOOSE US / VALUE PROPOSITION */}
      <section id="depoimentos" className="py-24 bg-obsidian-light border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="text-xs text-carmine font-bold tracking-[0.2em] uppercase">MÉTODO MATSUMOTO</span>
              <h2 className="font-heading text-3xl md:text-4xl font-extrabold mt-3 mb-6 text-white">
                Como garantimos o padrão de Showroom Europeu?
              </h2>
              <p className="text-titanium text-sm md:text-base font-light mb-8 leading-relaxed">
                Nossos profissionais são qualificados internacionalmente e passam por reciclagem periódica. Não usamos as receitas comuns do mercado brasileiro: importamos o melhor da tecnologia de cura e proteção mundial.
              </p>

              <div className="space-y-6">
                <div className="flex gap-4">
                  <div className="w-10 h-10 rounded-lg bg-carmine/10 border border-carmine/20 flex items-center justify-center shrink-0">
                    <span className="text-carmine font-bold">1</span>
                  </div>
                  <div>
                    <h4 className="font-heading text-base font-semibold text-white">Inspeção Digital Termográfica</h4>
                    <p className="text-xs text-titanium font-light mt-1">Aferimos a espessura de verniz em mais de 30 pontos para mapear seções com histórico de repintura e garantir a segurança do lixamento técnico.</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-10 h-10 rounded-lg bg-carmine/10 border border-carmine/20 flex items-center justify-center shrink-0">
                    <span className="text-carmine font-bold">2</span>
                  </div>
                  <div>
                    <h4 className="font-heading text-base font-semibold text-white">Cura por Infravermelho Ondas Curtas</h4>
                    <p className="text-xs text-titanium font-light mt-1">Não deixamos a cerâmica secar ao vento. Usamos painéis infravermelhos que aquecem o verniz e aceleram a cristalização molecular do revestimento.</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-10 h-10 rounded-lg bg-carmine/10 border border-carmine/20 flex items-center justify-center shrink-0">
                    <span className="text-carmine font-bold">3</span>
                  </div>
                  <div>
                    <h4 className="font-heading text-base font-semibold text-white">Água de Enxágue Desmineralizada</h4>
                    <p className="text-xs text-titanium font-light mt-1">Toda a água de lavagem passa por um filtro de deionização para remoção completa de calcário, cloro e sais minerais que geram manchas e riscam no toque.</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="w-full h-[450px] rounded-3xl overflow-hidden border border-white/10 shadow-premium relative">
                <img 
                  src="/images/img_6.jpg" 
                  alt="Técnico da Matsumoto aplicando vitrificador"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-tr from-obsidian via-transparent to-transparent opacity-55" />
                
                {/* Floating Micro-Badge */}
                <div className="absolute top-6 right-6 p-4 glass-card rounded-2xl flex items-center gap-3 border-white/10">
                  <div className="w-10 h-10 rounded-full bg-green-500/20 flex items-center justify-center border border-green-500/30">
                    <CheckCircle2 className="w-5 h-5 text-green-400" />
                  </div>
                  <div>
                    <span className="text-[10px] text-titanium uppercase block">Padrão Operacional</span>
                    <span className="text-xs text-white font-bold">100% de Conformidade</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* QUICK CONVERSION BANNER */}
      <section className="py-16 bg-gradient-to-r from-carmine-dark to-carmine relative overflow-hidden">
        <div className="absolute inset-0 bg-black/20" />
        {/* Abstract lines bg */}
        <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-white/5 rounded-full blur-[100px] pointer-events-none" />

        <div className="max-w-5xl mx-auto px-6 text-center relative z-10">
          <h2 className="font-heading text-2xl md:text-4xl font-extrabold text-white mb-4">
            Valorize e Proteja o Seu Maior Patrimônio
          </h2>
          <p className="text-white/80 text-sm md:text-base max-w-2xl mx-auto mb-8 font-light">
            Não arrisque a pintura do seu veículo com lavagens amadoras e produtos corrosivos. Agende uma consultoria estética na Matsumoto hoje mesmo.
          </p>
          <a 
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 bg-white text-carmine-dark font-extrabold text-base md:text-lg px-8 py-4 rounded-xl shadow-2xl hover:bg-obsidian hover:text-white transition-all duration-300"
          >
            <Phone className="w-5 h-5" />
            <span>Solicitar Orçamento Grátis via WhatsApp</span>
          </a>
          <p className="text-xs text-white/60 mt-3">Agendamentos rápidos. Respondemos em menos de 5 minutos.</p>
        </div>
      </section>

      {/* FAQ SECTION */}
      <section id="faq" className="py-24 bg-obsidian">
        <div className="max-w-4xl mx-auto px-6">
          
          <div className="text-center mb-16">
            <span className="text-xs text-carmine font-bold tracking-[0.2em] uppercase">TIRA-DÚVIDAS</span>
            <h2 className="font-heading text-3xl md:text-4xl font-extrabold mt-3 text-white">
              Perguntas Frequentes
            </h2>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, index) => {
              const isOpen = activeFAQ === index;
              return (
                <div 
                  key={index}
                  className="glass-card rounded-2xl overflow-hidden border border-white/5 transition-all duration-300"
                >
                  <button 
                    onClick={() => setActiveFAQ(isOpen ? null : index)}
                    className="w-full px-6 py-5 text-left flex justify-between items-center bg-transparent hover:bg-white/5 transition-colors"
                  >
                    <span className="font-heading font-semibold text-white text-sm md:text-base">{faq.question}</span>
                    <ChevronDown className={`w-5 h-5 text-carmine transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
                  </button>
                  
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div 
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                      >
                        <div className="px-6 pb-6 pt-1 text-xs md:text-sm text-titanium leading-relaxed font-light border-t border-white/5">
                          {faq.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-obsidian border-t border-white/10 py-16 text-xs md:text-sm text-titanium">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
            
            {/* Col 1: Brand Info */}
            <div className="md:col-span-2 space-y-4">
              <div className="flex items-center space-x-3">
                <div className="w-9 h-9 rounded-lg bg-carmine flex items-center justify-center">
                  <span className="font-heading font-black text-lg text-white">M</span>
                </div>
                <span className="font-heading text-base font-bold text-white tracking-wider">MATSUMOTO ESTÉTICA AUTOMOTIVA</span>
              </div>
              <p className="max-w-sm text-titanium-dark leading-relaxed font-light">
                O único estúdio de estética automotiva premium no bairro Osvaldo Cruz, São Caetano do Sul. Oferecendo técnicas avançadas de vitrificação de pintura e PPF de padrão europeu.
              </p>
              <div className="flex space-x-4 pt-2">
                <a 
                  href={whatsappUrl}
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-8 h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-carmine transition-colors text-white"
                >
                  <Phone className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* Col 2: Services Quick Links */}
            <div>
              <h4 className="font-heading font-bold text-white text-xs uppercase tracking-wider mb-4">Serviços Premium</h4>
              <ul className="space-y-2">
                <li><button onClick={() => scrollToId('servicos')} className="hover:text-carmine transition-colors font-light">Vitrificação Cerâmica 9H</button></li>
                <li><button onClick={() => scrollToId('servicos')} className="hover:text-carmine transition-colors font-light">Polimento Técnico Corretivo</button></li>
                <li><button onClick={() => scrollToId('servicos')} className="hover:text-carmine transition-colors font-light">Película PPF Regenerativa</button></li>
                <li><button onClick={() => scrollToId('servicos')} className="hover:text-carmine transition-colors font-light">Higienização e Spa Interno</button></li>
              </ul>
            </div>

            {/* Col 3: Contact & Address */}
            <div className="space-y-3">
              <h4 className="font-heading font-bold text-white text-xs uppercase tracking-wider mb-1">Contato & Endereço</h4>
              <div className="flex items-start gap-2 font-light">
                <MapPin className="w-4 h-4 text-carmine shrink-0 mt-0.5" />
                <span>Rua Paschoale Cavana, 242<br />Osvaldo Cruz, São Caetano do Sul - SP<br />CEP 09570-550</span>
              </div>
              <div className="flex items-center gap-2 font-light">
                <Phone className="w-4 h-4 text-carmine shrink-0" />
                <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="hover:text-carmine transition-colors">(11) 99933-3062</a>
              </div>
              <div className="flex items-center gap-2 font-light">
                <Clock className="w-4 h-4 text-carmine shrink-0" />
                <span>Seg a Sex: 08h às 18h | Sáb: 08h às 13h</span>
              </div>
            </div>

          </div>

          {/* Copyright Row */}
          <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-titanium-dark">
            <div>
              <span>© {new Date().getFullYear()} Matsumoto Estética Automotiva. Todos os direitos reservados.</span>
            </div>
            <div className="flex items-center space-x-6">
              <a 
                href="https://maps.google.com/maps?q=-23.636374,-46.565845&z=15" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="hover:text-carmine transition-colors flex items-center gap-1"
              >
                <MapPin className="w-3.5 h-3.5" />
                <span>Ver no Google Maps</span>
              </a>
            </div>
          </div>

        </div>
      </footer>

    </div>
  );
}
