SELECT f.ExternalCode, p.Name,
COUNT(fsc.CropId)
FROM Core.Farmer f
INNER JOIN Core.AreaFarmer af ON af.FarmerId = f.Id
INNER JOIN Core.Area a ON a.Id = af.AreaId
INNER JOIN Core.FarmerSeason fs ON fs.FarmerId = f.Id
INNER JOIN Core.FarmerSeasonCrop fsc ON fsc.FarmerSeasonId = fs.Id
INNER JOIN Core.Person p ON p.Id = f.PersonId
WHERE f.FarmerStatusId = 1 
AND a.Code = 1401
AND fs.SeasonId = 2 
GROUP BY f.ExternalCode,
        p.Name
        HAVING COUNT(fsc.CropId) > 2