import { executeCommand, executeQuery } from '../database/database.query';
import { loadSqlScript } from '../database/sql-loader';
import * as queries from '../services/negociation.service';

export async function disableAllTrades() {
  const desativacaoRowsAffected = await executeCommand(
    'tois', 
    queries.SET_DESATIVAR_NEGOCIACOES
  );

  return desativacaoRowsAffected;
}

export async function checkIntegration() {
  const checkToisPortal = await executeQuery<any>(
    'tois',
    queries.GET_CHECK_INTEGRACAO_TOIS_PORTAL
  );

  const checkPortalStage = await executeQuery<any>(
    'portal',
    queries.GET_CHECK_INTEGRACAO_PORTAL_STAGE
  );

  const checkStageApp = await executeQuery<any>(
    'stage',
    queries.GET_CHECK_INTEGRACAO_STAGE_APP
  );

  return {
    checkToisPortal,
    checkPortalStage,
    checkStageApp
  };
}

export async function checkActiveNegociation(){
  const activeNegociationTois = await executeQuery<any>(
    'tois', queries.GET_CHECK_ACTIVE_NEGOCIATIONS_TOIS
  );

  const activeNegociationPortal = await executeQuery<any>(
    'portal', queries.GET_CHECK_ACTIVE_NEGOCIATIONS_PORTAL
  );

  const activeNegociationStage = await executeQuery<any>(
    'stage', queries.GET_CHECK_ACTIVE_NEGOCIATIONS_STAGE
  );

  return {
    activeNegociationTois,
    activeNegociationPortal,
    activeNegociationStage
  };
}

type InsertedNegociation = {
  Id: number;
};

export async function insertNewNegociation() {
  const query = loadSqlScript('insert-new-negociation.sql');

  const insertedRows = await executeQuery<InsertedNegociation>(
    'tois',
    query
  );

  const insertedIds = insertedRows.map((row) => row.Id);

  return insertedIds;
}

export async function checkIntegrationNewNegociation(chaveRegistro: string) {
  const checkNewToisPortal = await executeQuery<any>(
    'tois', queries.GET_CHECK_INTEGRATION_NEW_NEGOCIATION_TOIS_PORTAL, 
    {
      chaveRegistro,
    }
  );

  const checkNewPortalStage = await executeQuery<any>(
    'portal', queries.GET_CHECK_INTEGRATION_NEW_NEGOCIATION_PORTAL_STAGE, 
    {
      chaveRegistro,
    }
  );

  const checkNewStageApp = await executeQuery<any>(
    'stage', queries.GET_CHECK_INTEGRATION_NEW_NEGOCIATION_STAGE_APP, 
    {
      chaveRegistro,
    }
  );
  return {
    checkNewToisPortal,
    checkNewPortalStage,
    checkNewStageApp
  };
}

export async function selectProducersTypeTobacco() {
  const query = loadSqlScript(
    'select-producers.sql'
  );

  return executeQuery('portal', query);
}

export async function updateChangeAveragePrice() {
  const setGerencia = await executeCommand(
    'tois', queries.SET_GERENCIA
  );

  const setArea = await executeCommand(
    'tois', queries.SET_AREA
  );

  const setSupervisao = await executeCommand(
    'tois', queries.SET_SUPERVISAO
  );
  
  return {
    setGerencia,
    setArea,
    setSupervisao
  };
}

export async function disablePurchaseNegociation() {
  const disablePurchaseNegociation = await executeCommand(
    'tois', queries.SET_DISABLE_PURCHASE_NEGOCIATION
  );

  return disablePurchaseNegociation;
}
