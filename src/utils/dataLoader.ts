import * as fs from 'fs';
import * as path from 'path';
import csv from 'csv-parser';

export interface TestData {
  [key: string]: string | number | boolean;
}

export async function loadJsonData(filePath: string): Promise<TestData[]> {
  const fullPath = path.resolve(filePath);
  const data = fs.readFileSync(fullPath, 'utf8');
  return JSON.parse(data);
}

export async function loadCsvData(filePath: string): Promise<TestData[]> {
  const fullPath = path.resolve(filePath);
  const results: TestData[] = [];
  
  return new Promise((resolve, reject) => {
    fs.createReadStream(fullPath)
      .pipe(csv())
      .on('data', (data) => results.push(data))
      .on('end', () => resolve(results))
      .on('error', (error) => reject(error));
  });
}

export function getTestDataPath(fileName: string): string {
  return path.join(process.cwd(), 'test-data', fileName);
} 