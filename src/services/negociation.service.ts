export const SET_DESATIVAR_NEGOCIACOES = `
  UPDATE ReceivingCatalog.ConfiguracaoNegociacaoCompra SET DataFim = GETDATE() -1 WHERE DataFim IS  NULL
`;

export const GET_CHECK_INTEGRACAO_TOIS_PORTAL = `
	SELECT TOP 200 * FROM  Integration.IntegracaoMobileaf 
  WHERE NomeOperacao = 'NewMBL.BuyingConfiguration.v1' ORDER BY DataCriacao DESC
`;

export const GET_CHECK_INTEGRACAO_PORTAL_STAGE = `
	SELECT TOP 200 * FROM  Core.InboxMessage WHERE ReceivedOnUtc > GETDATE() - 1 
  ORDER BY ReceivedOnUtc DESC
`;

export const GET_CHECK_INTEGRACAO_STAGE_APP = `
	SELECT TOP 200 * FROM  Services.InboxMessage WHERE ReceivedOnUtc > GETDATE() - 1 
  ORDER BY ReceivedOnUtc DESC
`;

export const GET_CHECK_ACTIVE_NEGOCIATIONS_TOIS = `
	SELECT * FROM  ReceivingCatalog.ConfiguracaoNegociacaoCompra WHERE DataFim IS NULL
`;

export const GET_CHECK_ACTIVE_NEGOCIATIONS_PORTAL = `
	SELECT * FROM Core.NegotiationBuyingConfiguration WHERE EndDate IS NULL
`;

export const GET_CHECK_ACTIVE_NEGOCIATIONS_STAGE = `
	SELECT * FROM Catalog.NegotiationBuyingConfiguration WHERE EndDate IS NULL
`;

export const GET_CHECK_INTEGRATION_NEW_NEGOCIATION_TOIS_PORTAL = `
	SELECT *
	FROM Integration.IntegracaoMobileaf
	WHERE DataCriacao > GETDATE() - 1
	AND NomeOperacao = 'NewMBL.BuyingConfiguration.v1'
	AND ChaveRegistro = @chaveRegistro
	ORDER BY DataCriacao DESC
`;

export const GET_CHECK_INTEGRATION_NEW_NEGOCIATION_PORTAL_STAGE = ` 
	SELECT * FROM Core.InboxMessage WHERE ReceivedOnUtc > GETDATE()	- 1 and Payload like '%@chaveRegistro%'
`;

export const GET_CHECK_INTEGRATION_NEW_NEGOCIATION_STAGE_APP = `
	SELECT * FROM Services.InboxMessage WHERE  ReceivedOnUtc > GETDATE() - 1 and Payload like '%@chaveRegistro%' ORDER BY ReceivedOnUtc DESC
`;

export const SET_GERENCIA = `
	UPDATE ReceivingCatalog.ConfiguracaoNegociacaoCompra SET PrecoMinimo = PrecoMinimo +7, PrecoMaximo = PrecoMaximo + 7 WHERE TipoTabacoCodigo = 'V' and AreaProdutorId = 1000 and TipoNegociacaoCompraTabacoCodigo = 3
`;

export const SET_SUPERVISAO = `
	UPDATE ReceivingCatalog.ConfiguracaoNegociacaoCompra SET PrecoMinimo = PrecoMinimo +7, PrecoMaximo = PrecoMaximo + 7 WHERE TipoTabacoCodigo = 'V' and AreaProdutorId = 1400 and TipoNegociacaoCompraTabacoCodigo = 3
`;

export const SET_AREA = `
	UPDATE ReceivingCatalog.ConfiguracaoNegociacaoCompra SET PrecoMinimo = PrecoMinimo +7, PrecoMaximo = PrecoMaximo + 7 WHERE TipoTabacoCodigo = 'V' and AreaProdutorId = 1401 and TipoNegociacaoCompraTabacoCodigo = 3
`;

export const SET_DISABLE_PURCHASE_NEGOCIATION = `
	UPDATE ReceivingCatalog.ConfiguracaoNegociacaoCompra SET DataFim = GETDATE()
	WHERE UsuarioInicio = 'edborba' AND DataFim IS NULL
`;