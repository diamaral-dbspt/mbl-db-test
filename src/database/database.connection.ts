import sql from 'mssql';
import { databases } from '../config/database.config';

type DatabaseName = 'portal' | 'tois' | 'stage';

const pools: Partial<Record<DatabaseName, sql.ConnectionPool>> = {};

export async function getConnection(database: DatabaseName) {
  if (pools[database]?.connected) {
    return pools[database]!;
  }

  const pool = new sql.ConnectionPool(databases[database]);
  pools[database] = await pool.connect();

  return pools[database]!;
}

export async function closeConnections() {
  await Promise.all(
    Object.values(pools)
      .filter((pool): pool is sql.ConnectionPool => Boolean(pool))
      .map((pool) => pool.close())
  );
}