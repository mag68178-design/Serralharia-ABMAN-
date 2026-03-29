import { LucideIcon } from 'lucide-react';

export interface Product {
  id: string;
  name: string;
  description: string;
  image: string;
  whatsappMessage: string;
}

export interface SiteContent {
  logoUrl: string;
  backgroundImage: string;
  overlayOpacity: number;
  accentColor: 'blue' | 'green' | 'yellow';
  heroTitle: string;
  heroSubtitle: string;
  heroCta: string;
  aboutTitle: string;
  aboutStory: string;
  whatsappNumber: string;
  products: Product[];
}

export const INITIAL_CONTENT: SiteContent = {
  logoUrl: "https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&q=80&w=100",
  backgroundImage: "https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&q=80&w=2000",
  overlayOpacity: 0.4,
  accentColor: 'blue',
  heroTitle: "Serralheria ABMAN",
  heroSubtitle: "Transformando metal em soluções duradouras com a força do aço e a precisão do mestre.",
  heroCta: "Solicitar Orçamento",
  aboutTitle: "Nossa História",
  aboutStory: "Fundada com o sonho de unir a tradição da serralharia artesanal com as tecnologias modernas, a Serralheria ABMAN nasceu em uma pequena oficina. Hoje, somos referência em qualidade e confiança, construindo não apenas estruturas, mas a segurança e o conforto de milhares de famílias. Cada faísca em nossa oficina é um compromisso com a excelência.",
  whatsappNumber: "+258845640250",
  products: [
    {
      id: "1",
      name: "Portões",
      description: "Portões automáticos e manuais com design moderno e alta segurança.",
      image: "https://images.unsplash.com/photo-1505641983340-9943d782c9f2?auto=format&fit=crop&q=80&w=800",
      whatsappMessage: "Olá! Gostaria de solicitar orçamento para Portões na Serralheria ABMAN."
    },
    {
      id: "2",
      name: "Grades",
      description: "Proteção robusta para janelas e muros com acabamento impecável.",
      image: "https://images.unsplash.com/photo-1516962080544-eac695c93791?auto=format&fit=crop&q=80&w=800",
      whatsappMessage: "Olá! Gostaria de solicitar orçamento para Grades na Serralheria ABMAN."
    },
    {
      id: "3",
      name: "Escadas",
      description: "Escadas metálicas sob medida, retas ou em caracol.",
      image: "https://images.unsplash.com/photo-1505330622279-bf7d7fc918f4?auto=format&fit=crop&q=80&w=800",
      whatsappMessage: "Olá! Gostaria de solicitar orçamento para Escadas na Serralheria ABMAN."
    },
    {
      id: "4",
      name: "Corrimões",
      description: "Segurança e elegância para suas escadas e varandas.",
      image: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80&w=800",
      whatsappMessage: "Olá! Gostaria de solicitar orçamento para Corrimões na Serralheria ABMAN."
    },
    {
      id: "5",
      name: "Prateleiras",
      description: "Estruturas metálicas para organização industrial ou residencial.",
      image: "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?auto=format&fit=crop&q=80&w=800",
      whatsappMessage: "Olá! Gostaria de solicitar orçamento para Prateleiras na Serralheria ABMAN."
    },
    {
      id: "6",
      name: "Alpendres",
      description: "Coberturas metálicas resistentes para garagens e áreas de lazer.",
      image: "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&q=80&w=800",
      whatsappMessage: "Olá! Gostaria de solicitar orçamento para Alpendres na Serralheria ABMAN."
    },
    {
      id: "7",
      name: "Reforço de Grades e Portas",
      description: "Serviços de manutenção e reforço para maior durabilidade.",
      image: "https://images.unsplash.com/photo-1517646287270-a5a9ca602e5c?auto=format&fit=crop&q=80&w=800",
      whatsappMessage: "Olá! Gostaria de solicitar reforço de grades/portas na Serralheria ABMAN."
    },
    {
      id: "8",
      name: "Fabricação de Fogões",
      description: "Fogões industriais e artesanais de alta performance.",
      image: "https://images.unsplash.com/photo-1584622781564-1d9876a13d00?auto=format&fit=crop&q=80&w=800",
      whatsappMessage: "Olá! Gostaria de solicitar orçamento para Fabricação de Fogões na Serralheria ABMAN."
    },
    {
      id: "9",
      name: "Trabalhos Personalizados",
      description: "Tem uma ideia? Nós transformamos em metal.",
      image: "https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&q=80&w=800",
      whatsappMessage: "Olá! Gostaria de solicitar um trabalho personalizado na Serralheria ABMAN."
    }
  ]
};
