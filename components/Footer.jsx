export default function Footer() {
  return (
    <footer className="mt-16 bg-octaBlue text-white">
      <div className="max-w-6xl mx-auto px-6 py-8 flex flex-col md:flex-row justify-between items-center">
        <div className="flex items-center gap-3">
          <img src="/mascot.png" alt="mascot" className="w-10 h-10" />
          <div>
            <div className="font-bold">OctaTest</div>
            <div className="text-xs text-slate-200">Automação de testes Web · Mobile · API</div>
          </div>
        </div>

        <div className="mt-4 md:mt-0 text-sm text-slate-200">
          © {new Date().getFullYear()} OctaTest — Licenciamento & Royalties
        </div>
      </div>
    </footer>
  );
}