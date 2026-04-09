import { Parser } from 'json2csv';
import { Response } from 'express';

export const exportToCSV = (data: any[], fields: string[], filename: string, res: Response) => {
  const parser = new Parser({ fields });
  const csv = parser.parse(data);
  res.setHeader('Content-Type', 'text/csv');
  res.setHeader('Content-Disposition', `attachment; filename=${filename}.csv`);
  res.send(csv);
};