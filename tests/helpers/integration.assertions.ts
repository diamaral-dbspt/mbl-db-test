import { formatDateToIsoDay } from '../../src/utils/date.utils';

type IntegracaoProcessada = {
  DataProcessamento: Date | string;
  DescricaoErro: string | null;
};

export function validarIntegracaoProcessada(
  registros: IntegracaoProcessada[],
  dataAtual: string,
  origem: string,
  chaveRegistro: string
) {
  expect(registros.length).toBeGreaterThan(0);

  const primeiroRegistro = registros[0];
  const dataProcessamento = formatDateToIsoDay(
    primeiroRegistro.DataProcessamento
  );

  try {
    expect(dataProcessamento).toBe(dataAtual);
    expect(primeiroRegistro.DescricaoErro).toBeNull();
  } catch (error) {
    console.log('Falha ao validar integracao', {
      origem,
      chaveRegistro,
      dataEsperada: dataAtual,
      dataRecebida: dataProcessamento,
      descricaoErro: primeiroRegistro.DescricaoErro,
      primeiroRegistro,
    });

    throw error;
  }
}