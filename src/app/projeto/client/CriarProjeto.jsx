"use client";
import { CriarProjeto } from "@/app/projeto/server/actions";

export default function CriarProjetoClient({ aberto, setAberto, onCriado }) {
  async function handleProjeto(e) {
    e.preventDefault();
    const dados = new FormData(e.currentTarget);
    await CriarProjeto(dados);
    setAberto(false);
    onCriado?.();
  }

  if (!aberto) return null;

  return (
    <div className="fixed inset-0 z-50 grid place-items-center p-4">
      <div className="relative w-full max-w-md rounded-2xl border bg-white p-6 shadow-2xl">
        <button
          onClick={() => setAberto(false)}
          className="absolute right-3 top-3 rounded-lg border px-3 py-1 text-sm hover:bg-red-200"
          aria-label="Fechar"
        >
          X
        </button>

        <h1 className="mb-4 text-2xl font-bold">Criar Projeto</h1>

        <form onSubmit={handleProjeto} className="space-y-3">
          <div>
            <input
              name="nomeProjeto"
              type="text"
              placeholder="Nome projeto"
              className="w-full rounded-xl bg-gray-200 p-3"
              required
            />
          </div>

          <div>
            <textarea
              name="descricaoProjeto"
              placeholder="Descrição projeto"
              className="h-48 w-full resize-y rounded-xl bg-gray-200 p-3"
            />
          </div>

          <div className="grid">
            <button
              type="submit"
              className="justify-self-end rounded-md bg-blue-500 px-5 py-2 text-white hover:bg-blue-700"
            >
              Criar Projeto
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
