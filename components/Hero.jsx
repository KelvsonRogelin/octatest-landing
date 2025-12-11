export default function Hero() {
  return (
    <header className="w-full bg-gradient-to-r from-white to-slate-50 border-b">
      <div className="max-w-6xl mx-auto px-6 py-12 flex flex-col md:flex-row items-center gap-8">
        <div className="flex-1">
          <div className="flex items-center gap-3">
            <img src="/mascot.png" alt="OctaTest mascot" className="w-14 h-14" />
            <h1 className="text-4xl md:text-5xl font-extrabold text-octaBlue">OctaTest</h1>
          </div>
          <p className="mt-4 text-lg text-gray-600 max-w-xl">
            Plataforma de automação visual para testes Web, Mobile e API. Grave a navegação, gere testes com IA e execute em qualquer ambiente — sem escrever código.
          </p>

          <div className="mt-6 flex items-center gap-4">
            <a href="#pricing" className="bg-accentBlue hover:bg-blue-600 text-white px-5 py-3 rounded-md font-semibold shadow">
              Teste Gratis
            </a>
            <a href="#contact" className="text-octaBlue border border-slate-200 px-5 py-3 rounded-md hover:bg-slate-50">
              Licenciar / Comprar
            </a>
          </div>

          <div className="mt-6 grid grid-cols-2 gap-3 max-w-md">
            <div className="p-3 bg-white rounded-lg shadow-sm border">
              <div className="text-sm text-gray-500">Redução média</div>
              <div className="text-xl font-bold text-octaBlue">80% tempo QA</div>
            </div>
            <div className="p-3 bg-white rounded-lg shadow-sm border">
              <div className="text-sm text-gray-500">Suporte</div>
              <div className="text-xl font-bold text-octaBlue">Licença + Royalties</div>
            </div>
          </div>
        </div>

        <div className="w-full md:w-96">
          <div className="bg-white p-6 rounded-xl shadow-xl border">
            <h3 className="text-lg font-bold text-octaBlue">Demo Rápida</h3>
            <p className="text-sm text-gray-500 mt-2">Assista a demonstração e veja como gravamos e executamos testes automaticamente.</p>
            <div className="mt-4">
              <a href="#video" className="block w-full text-center bg-octaAqua text-white px-4 py-2 rounded-md">Assistir Demo</a>
            </div>

            <div className="mt-4 text-xs text-gray-500">
              Seu instalador/zip e documentação são fornecidos ao fechar a negociação.
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}