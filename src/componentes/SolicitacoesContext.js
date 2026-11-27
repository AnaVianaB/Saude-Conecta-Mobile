
import React, { createContext, useContext, useState } from 'react';

const SolicitacoesContext = createContext(null);

export function SolicitacoesProvider({ children }) {
  const [solicitacoes, setSolicitacoes] = useState([]);

  function adicionarSolicitacao(especialidade, unidade) {
    const novaSolicitacao = {
      id: Date.now().toString(),
      especialidade,
      unidade,
      data: new Date().toLocaleDateString('pt-BR'),
      status: 'Pendente',
    };

    setSolicitacoes((atual) => [
      novaSolicitacao,
      ...atual,
    ]);
  }

  return (
    <SolicitacoesContext.Provider
      value={{ solicitacoes, adicionarSolicitacao }}
    >
      {children}
    </SolicitacoesContext.Provider>
  );
}

export function useSolicitacoes() {
  const contexto = useContext(SolicitacoesContext);

  if (!contexto) {
    throw new Error(
      'useSolicitacoes precisa estar dentro de SolicitacoesProvider'
    );
  }

  return contexto;
}
