export const Pick = ({ portfolio, setPortfolio }) => {
  return (
    <section className="bg-zinc-900 py-16">
      <h2 className="text-white text-3xl text-center mb-8">
        Pick Your Portfolio
      </h2>

      <div className="flex justify-center gap-6">
        <button
          onClick={() => setPortfolio("web")}
          className={`px-8 py-4 rounded-lg ${
            portfolio === "web"
              ? "bg-blue-600 text-white"
              : "bg-white"
          }`}
        >
          💻 Web Development
        </button>

        <button
          onClick={() => setPortfolio("cad")}
          className={`px-8 py-4 rounded-lg ${
            portfolio === "cad"
              ? "bg-orange-500 text-white"
              : "bg-white"
          }`}
        >
          ⚙️ CAD & Engineering
        </button>
      </div>
    </section>
  );
};