export default function ContactCta() {
  return (
    <section id="contact" className="mt-16 bg-gradient-to-r from-slate-50 to-white p-8 rounded-xl shadow-inner">
      <div className="max-w-4xl mx-auto flex flex-col md:flex-row items-center gap-6">
        <div className="flex-1">
          <h3 className="text-2xl font-bold text-octaBlue">Quer licenciar o OctaTest?</h3>
          <p className="text-gray-600 mt-2">Envie sua mensagem e nós retornamos com proposta comercial e demonstração privada.</p>
        </div>

        <div className="w-full md:w-96">
          <a
            href="https://docs.google.com/forms/d/e/1FAIpQLScewunIvOxscCme20mddI0rsJkS30aSupj49RByLodfTXpbKg/viewform?usp=dialog"
            target="_blank"
            rel="noopener noreferrer"
            className="block w-full text-center bg-octaAqua text-white px-4 py-2 rounded font-semibold"
          >
            Abrir Formulário
          </a>
        </div>
      </div>
    </section>
  );
}