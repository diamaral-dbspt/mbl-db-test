BEGIN TRY
    BEGIN TRAN;

    DECLARE @InsertedIds TABLE
    (
        Id INT
    );

    INSERT INTO ReceivingCatalog.ConfiguracaoNegociacaoCompra
    (
        Id,
        TipoTabacoCodigo,
        AreaProdutorId,
        TipoNegociacaoCompraTabacoCodigo,
        PoliticaNegociacaoCompraId,
        PrecoMinimo,
        PrecoMaximo,
        DataInicio,
        UsuarioInicio,
        DataFim,
        UsuarioFim
    )
    OUTPUT INSERTED.Id INTO @InsertedIds
    VALUES
    (NEXT VALUE FOR ReceivingCatalog.ConfiguracaoNegociacaoCompraSeq,'V',1000,1,NULL,NULL,NULL,getdate()-1,'edborba',NULL,NULL),
    (NEXT VALUE FOR ReceivingCatalog.ConfiguracaoNegociacaoCompraSeq,'V',1000,2,NULL,NULL,NULL,getdate()-1,'edborba',NULL,NULL),
    (NEXT VALUE FOR ReceivingCatalog.ConfiguracaoNegociacaoCompraSeq,'V',1000,3,NULL,1,3,getdate()-1,'edborba',NULL,NULL),
    (NEXT VALUE FOR ReceivingCatalog.ConfiguracaoNegociacaoCompraSeq,'V',1000,4,1,NULL,NULL,getdate()-1,'edborba',NULL,NULL),
    (NEXT VALUE FOR ReceivingCatalog.ConfiguracaoNegociacaoCompraSeq,'V',1000,5,NULL,NULL,NULL,getdate()-1,'edborba',NULL,NULL),
    (NEXT VALUE FOR ReceivingCatalog.ConfiguracaoNegociacaoCompraSeq,'B',1000,1,NULL,NULL,NULL,getdate()-1,'edborba',NULL,NULL),
    (NEXT VALUE FOR ReceivingCatalog.ConfiguracaoNegociacaoCompraSeq,'B',1000,2,NULL,NULL,NULL,getdate()-1,'edborba',NULL,NULL),
    (NEXT VALUE FOR ReceivingCatalog.ConfiguracaoNegociacaoCompraSeq,'B',1000,3,NULL,2,4,getdate()-1,'edborba',NULL,NULL),
    (NEXT VALUE FOR ReceivingCatalog.ConfiguracaoNegociacaoCompraSeq,'B',1000,4,1,NULL,NULL,getdate()-1,'edborba',NULL,NULL),
    (NEXT VALUE FOR ReceivingCatalog.ConfiguracaoNegociacaoCompraSeq,'B',1000,5,NULL,NULL,NULL,getdate()-1,'edborba',NULL,NULL),
    (NEXT VALUE FOR ReceivingCatalog.ConfiguracaoNegociacaoCompraSeq,'C',1000,1,NULL,NULL,NULL,getdate()-1,'edborba',NULL,NULL),
    (NEXT VALUE FOR ReceivingCatalog.ConfiguracaoNegociacaoCompraSeq,'C',1000,2,NULL,NULL,NULL,getdate()-1,'edborba',NULL,NULL),
    (NEXT VALUE FOR ReceivingCatalog.ConfiguracaoNegociacaoCompraSeq,'C',1000,3,NULL,3,5,getdate()-1,'edborba',NULL,NULL),
    (NEXT VALUE FOR ReceivingCatalog.ConfiguracaoNegociacaoCompraSeq,'C',1000,4,1,NULL,NULL,getdate()-1,'edborba',NULL,NULL),
    (NEXT VALUE FOR ReceivingCatalog.ConfiguracaoNegociacaoCompraSeq,'C',1000,5,NULL,NULL,NULL,getdate()-1,'edborba',NULL,NULL),
    (NEXT VALUE FOR ReceivingCatalog.ConfiguracaoNegociacaoCompraSeq,'V',1400,1,NULL,NULL,NULL,getdate()-1,'edborba',NULL,NULL),
    (NEXT VALUE FOR ReceivingCatalog.ConfiguracaoNegociacaoCompraSeq,'V',1400,2,NULL,NULL,NULL,getdate()-1,'edborba',NULL,NULL),
    (NEXT VALUE FOR ReceivingCatalog.ConfiguracaoNegociacaoCompraSeq,'V',1400,3,NULL,4,6,getdate()-1,'edborba',NULL,NULL),
    (NEXT VALUE FOR ReceivingCatalog.ConfiguracaoNegociacaoCompraSeq,'V',1400,4,1,NULL,NULL,getdate()-1,'edborba',NULL,NULL),
    (NEXT VALUE FOR ReceivingCatalog.ConfiguracaoNegociacaoCompraSeq,'V',1400,5,NULL,NULL,NULL,getdate()-1,'edborba',NULL,NULL),
    (NEXT VALUE FOR ReceivingCatalog.ConfiguracaoNegociacaoCompraSeq,'B',1400,1,NULL,NULL,NULL,getdate()-1,'edborba',NULL,NULL),
    (NEXT VALUE FOR ReceivingCatalog.ConfiguracaoNegociacaoCompraSeq,'B',1400,2,NULL,NULL,NULL,getdate()-1,'edborba',NULL,NULL),
    (NEXT VALUE FOR ReceivingCatalog.ConfiguracaoNegociacaoCompraSeq,'B',1400,3,NULL,5,7,getdate()-1,'edborba',NULL,NULL),
    (NEXT VALUE FOR ReceivingCatalog.ConfiguracaoNegociacaoCompraSeq,'B',1400,4,1,NULL,NULL,getdate()-1,'edborba',NULL,NULL),
    (NEXT VALUE FOR ReceivingCatalog.ConfiguracaoNegociacaoCompraSeq,'B',1400,5,NULL,NULL,NULL,getdate()-1,'edborba',NULL,NULL),
    (NEXT VALUE FOR ReceivingCatalog.ConfiguracaoNegociacaoCompraSeq,'C',1400,1,NULL,NULL,NULL,getdate()-1,'edborba',NULL,NULL),
    (NEXT VALUE FOR ReceivingCatalog.ConfiguracaoNegociacaoCompraSeq,'C',1400,2,NULL,NULL,NULL,getdate()-1,'edborba',NULL,NULL),
    (NEXT VALUE FOR ReceivingCatalog.ConfiguracaoNegociacaoCompraSeq,'C',1400,3,NULL,6,8,getdate()-1,'edborba',NULL,NULL),
    (NEXT VALUE FOR ReceivingCatalog.ConfiguracaoNegociacaoCompraSeq,'C',1400,4,1,NULL,NULL,getdate()-1,'edborba',NULL,NULL),
    (NEXT VALUE FOR ReceivingCatalog.ConfiguracaoNegociacaoCompraSeq,'C',1400,5,NULL,NULL,NULL,getdate()-1,'edborba',NULL,NULL),
    (NEXT VALUE FOR ReceivingCatalog.ConfiguracaoNegociacaoCompraSeq,'V',1401,1,NULL,NULL,NULL,getdate()-1,'edborba',NULL,NULL),
    (NEXT VALUE FOR ReceivingCatalog.ConfiguracaoNegociacaoCompraSeq,'V',1401,2,NULL,NULL,NULL,getdate()-1,'edborba',NULL,NULL),
    (NEXT VALUE FOR ReceivingCatalog.ConfiguracaoNegociacaoCompraSeq,'V',1401,3,NULL,7,9,getdate()-1,'edborba',NULL,NULL),
    (NEXT VALUE FOR ReceivingCatalog.ConfiguracaoNegociacaoCompraSeq,'V',1401,4,1,NULL,NULL,getdate()-1,'edborba',NULL,NULL),
    (NEXT VALUE FOR ReceivingCatalog.ConfiguracaoNegociacaoCompraSeq,'V',1401,5,NULL,NULL,NULL,getdate()-1,'edborba',NULL,NULL),
    (NEXT VALUE FOR ReceivingCatalog.ConfiguracaoNegociacaoCompraSeq,'B',1401,1,NULL,NULL,NULL,getdate()-1,'edborba',NULL,NULL),
    (NEXT VALUE FOR ReceivingCatalog.ConfiguracaoNegociacaoCompraSeq,'B',1401,2,NULL,NULL,NULL,getdate()-1,'edborba',NULL,NULL),
    (NEXT VALUE FOR ReceivingCatalog.ConfiguracaoNegociacaoCompraSeq,'B',1401,3,NULL,8,10,getdate()-1,'edborba',NULL,NULL),
    (NEXT VALUE FOR ReceivingCatalog.ConfiguracaoNegociacaoCompraSeq,'B',1401,4,1,NULL,NULL,getdate()-1,'edborba',NULL,NULL),
    (NEXT VALUE FOR ReceivingCatalog.ConfiguracaoNegociacaoCompraSeq,'B',1401,5,NULL,NULL,NULL,getdate()-1,'edborba',NULL,NULL),
    (NEXT VALUE FOR ReceivingCatalog.ConfiguracaoNegociacaoCompraSeq,'C',1401,1,NULL,NULL,NULL,getdate()-1,'edborba',NULL,NULL),
    (NEXT VALUE FOR ReceivingCatalog.ConfiguracaoNegociacaoCompraSeq,'C',1401,2,NULL,NULL,NULL,getdate()-1,'edborba',NULL,NULL),
    (NEXT VALUE FOR ReceivingCatalog.ConfiguracaoNegociacaoCompraSeq,'C',1401,3,NULL,9,11,getdate()-1,'edborba',NULL,NULL),
    (NEXT VALUE FOR ReceivingCatalog.ConfiguracaoNegociacaoCompraSeq,'C',1401,4,1,NULL,NULL,getdate()-1,'edborba',NULL,NULL),
    (NEXT VALUE FOR ReceivingCatalog.ConfiguracaoNegociacaoCompraSeq,'C',1401,5,NULL,NULL,NULL,getdate()-1,'edborba',NULL,NULL);

    COMMIT;

    SELECT Id
    FROM @InsertedIds
    ORDER BY Id;

END TRY
BEGIN CATCH
    IF @@TRANCOUNT > 0
        ROLLBACK;

    THROW;
END CATCH;