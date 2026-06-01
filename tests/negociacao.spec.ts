import { checkActiveNegociation, checkIntegration, checkIntegrationNewNegociation, disableAllTrades, disablePurchaseNegociation, insertNewNegociation, selectProducersTypeTobacco, updateChangeAveragePrice } from '../src/repositories/negociation.repository';
import { closeConnections } from '../src/database/database.connection';
import { formatDateToIsoDay } from '../src/utils/date.utils';
import { validarIntegracaoProcessada } from './helpers/integration.assertions';
import {
  addReportInfo,
  generateJsonReport,
} from '../src/reports/test-report';

describe('Negociação - setup de massa', () => {
  afterAll(async () => {
    await closeConnections();
    generateJsonReport('negociacao-report.json');
  });

  it('deve desativar negociações no portal e consultar integração no TOIS', async () => {

    /**
    const trades = await disableAllTrades();
    expect(trades).toBeDefined();
    addReportInfo('trades', trades);
     
    const { checkToisPortal, checkPortalStage, checkStageApp } = await checkIntegration();
    const chavesRegistro = checkToisPortal.slice(0, 10).map((integracao) => integracao.ChaveRegistro);
    addReportInfo('checkToisPortal-chavesRegistro', chavesRegistro);
    */

    const dataAtual = new Date().toISOString().slice(0, 10);
    
    /**
    checkToisPortal.slice(0, 10).forEach((integracao, index) => {
      const dataProcessamento = formatDateToIsoDay(
        integracao.DataProcessamento
      );

      const descricaoErro = integracao.DescricaoErro;

      expect(dataProcessamento).toBe(dataAtual);
      expect(descricaoErro).toBeNull();  
    });

    addReportInfo('checkPortalStage',checkPortalStage[0])
    addReportInfo('checkStageApp',checkStageApp[0]);

    const { activeNegociationTois, activeNegociationPortal, activeNegociationStage } = await checkActiveNegociation();
    expect(activeNegociationTois).toHaveLength(0);
    expect(activeNegociationPortal).toHaveLength(0);
    expect(activeNegociationStage).toHaveLength(0);    

    const newNegociationId = await insertNewNegociation(); 
    expect(newNegociationId).toHaveLength(45);
    addReportInfo('ids', newNegociationId)
    */

    const details = [610, 611, 612, 613, 614, 615, 616, 617, 618, 619, 620, 621, 622, 623, 624, 625, 626, 627, 628, 629, 630, 631, 632, 633, 634, 635, 636, 637, 638, 639, 640, 641, 642, 643, 644, 645, 646, 647, 648, 649, 650, 651, 652, 653, 654]
    for (const detalhe of details) {
      const chaveRegistro = String(detalhe);

      const integration = await checkIntegrationNewNegociation(chaveRegistro);

      const validacoes = [
        { origem: 'tois', registros: integration.checkNewToisPortal },
        { origem: 'portal', registros: integration.checkNewPortalStage },
        { origem: 'stage', registros: integration.checkNewStageApp },
      ];

      for (const validacao of validacoes) {
        validarIntegracaoProcessada(
          validacao.registros,
          dataAtual,
          validacao.origem,
          chaveRegistro
        );
      }
    }

    /**    
        const { setGerencia, setArea, setSupervisao } = await updateChangeAveragePrice();
        addReportInfo('setGerencia', setGerencia[0]); 
        addReportInfo('setArea', setArea[0]);
        addReportInfo('setSupervisao', setSupervisao[0]);
        //validar valor alterado depois conforme id
    */

  });
});