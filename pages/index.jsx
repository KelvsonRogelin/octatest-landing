import Hero from "../components/Hero";
import Features from "../components/Features";
import Pricing from "../components/Pricing";
import ContactCta from "../components/ContactCta";
import Footer from "../components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <Hero />
      <main className="max-w-6xl mx-auto w-full px-6">
        <Features />
        <section id="video" className="mt-16">
          <h2 className="text-3xl font-extrabold text-center text-octaBlue">Veja o OctaTest em ação</h2>
          <p className="text-center text-gray-600 mt-2">Vídeo demonstrativo da captura, geração e execução automática de testes.</p>

          <div className="mt-6 flex justify-center">
            {/* Substitua o src abaixo pelo link do seu vídeo do YouTube se quiser embedar */}
            <div className="w-full max-w-4xl aspect-video rounded-xl overflow-hidden shadow-lg">
              <iframe
                className="w-full h-full"
                src="https://www.youtube.com/embed/4C0KgukXBr8?rel=0"
                title="OctaTest – A Plataforma que Automatiza Testes Web, Mobile e API sem Código | Demo Oficial"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          </div>
        </section>

        <Pricing />

        <ContactCta />
      </main>

      <Footer />
    </div>
  );
}