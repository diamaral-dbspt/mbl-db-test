import { getConnection } from './database.connection';
import {
  addReportFail
} from '../../src/reports/test-report';

export async function executeQuery<T = unknown>(
  database: 'portal' | 'tois' | 'stage',
  query: string,
  params?: Record<string, unknown>
): Promise<T[]> {
  const pool = await getConnection(database);
  const request = pool.request();

  if (params) {
    for (const [key, value] of Object.entries(params)) {
      request.input(key, value);
    }
  }

  const result = await request.query(query);
  return result.recordset as T[];
}

export async function executeCommand(
  database: 'portal' | 'tois' | 'stage',
  query: string,
  params?: Record<string, unknown>
): Promise<number[]> {
  try {
    const pool = await getConnection(database);
    const request = pool.request();

    if (params) {
      for (const [key, value] of Object.entries(params)) {
        request.input(key, value);
      }
    }

    const result = await request.query(query);
    return result.rowsAffected;
  } catch (error) {
    addReportFail('Database:', database);
    addReportFail('Query:', query);
    throw error;
  }
}