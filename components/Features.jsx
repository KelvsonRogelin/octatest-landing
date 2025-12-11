const features = [
  {
    title: "Recorder Web",
    desc: "Grave interações no navegador — cliques, inputs e navegação. Gere passos confiáveis e exporte para WebdriverIO/Playwright."
  },
  {
    title: "Recorder Mobile",
    desc: "Capture toques, swipes e inputs em apps Android/iOS (Appium). Converta em passos reprodutíveis."
  },
  {
    title: "Geração IA",
    desc: "Gere cenários e casos de teste automaticamente a partir da descrição e da navegação registrada."
  },
  {
    title: "Execução Híbrida",
    desc: "Rode testes em navegadores e emuladores integrados. Resultado e screenshots armazenados para análise."
  }
];

export default function Features() {
  return (
    <section className="mt-12">
      <h2 className="text-3xl font-extrabold text-center text-octaBlue">Recursos principais</h2>
      <p className="text-center text-gray-600 mt-2">Tudo que a sua equipe precisa para automatizar testes de ponta a ponta.</p>

      <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
        {features.map((f, i) => (
          <div key={i} className="bg-white p-6 rounded-xl shadow border">
            <h3 className="text-xl font-semibold text-octaBlue">{f.title}</h3>
            <p className="mt-2 text-gray-600">{f.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}