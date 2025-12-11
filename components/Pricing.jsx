const plans = [
  {
    name: "Starter",
    price: "R$ 29 / mês",
    bullets: ["1 usuário", "50 execuções/mês", "Suporte comunidade"]
  },
  {
    name: "Pro",
    price: "R$ 99 / mês",
    bullets: ["Até 5 usuários", "500 execuções/mês", "Web + API", "Suporte e-mail"]
  },
  {
    name: "Business",
    price: "R$ 399 / mês",
    bullets: ["Até 20 usuários", "5k execuções/mês", "Web + API + Mobile", "Integrações"]
  }
];

export default function Pricing() {
  return (
    <section id="pricing" className="mt-16">
      <h2 className="text-3xl font-extrabold text-center text-octaBlue">Planos</h2>
      <p className="text-center text-gray-600 mt-2">Modelos pensados para times small-to-medium. Licenciamento e royalties disponíveis.</p>

      <div className="mt-8 grid gap-6 grid-cols-1 md:grid-cols-3">
        {plans.map((p, idx) => (
          <div key={idx} className="bg-white p-6 rounded-xl shadow-lg border">
            <div className="text-sm font-semibold text-gray-500">{p.name}</div>
            <div className="mt-3 text-2xl font-bold text-octaBlue">{p.price}</div>
            <ul className="mt-4 space-y-2">
              {p.bullets.map((b,i) => <li key={i} className="text-gray-600">• {b}</li>)}
            </ul>
            <div className="mt-6">
              <a href="#contact" className="block text-center bg-accentBlue text-white px-4 py-2 rounded-md font-semibold">Solicitar Licença</a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}