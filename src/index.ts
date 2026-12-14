import 'dotenv/config';
import express, { Request, Response, NextFunction } from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(helmet());
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:3000',
  credentials: true
}));
app.use(morgan('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Health check
app.get('/health', (_req: Request, res: Response) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// API routes placeholder
app.get('/api', (_req: Request, res: Response) => {
  res.json({ 
    name: 'Hisab API',
    version: '1.0.0',
    description: 'Personal finance ledger backend'
  });
});

// Money Sources routes
app.get('/api/sources', (_req: Request, res: Response) => {
  // TODO: Implement - fetch user's money sources
  res.json({ data: [], message: 'Not implemented yet' });
});

app.post('/api/sources', (_req: Request, res: Response) => {
  // TODO: Implement - create money source
  res.status(201).json({ message: 'Not implemented yet' });
});

// Transactions routes
app.get('/api/transactions', (_req: Request, res: Response) => {
  // TODO: Implement - fetch transactions with filters (period, source, kind)
  res.json({ data: [], message: 'Not implemented yet' });
});

app.post('/api/transactions', (_req: Request, res: Response) => {
  // TODO: Implement - create transaction
  res.status(201).json({ message: 'Not implemented yet' });
});

app.patch('/api/transactions/:id', (_req: Request, res: Response) => {
  // TODO: Implement - update transaction
  res.json({ message: 'Not implemented yet' });
});

app.delete('/api/transactions/:id', (_req: Request, res: Response) => {
  // TODO: Implement - delete transaction
  res.status(204).send();
});

// Dues routes
app.get('/api/dues', (_req: Request, res: Response) => {
  // TODO: Implement - fetch dues
  res.json({ data: [], message: 'Not implemented yet' });
});

app.post('/api/dues', (_req: Request, res: Response) => {
  // TODO: Implement - create due
  res.status(201).json({ message: 'Not implemented yet' });
});

app.patch('/api/dues/:id', (_req: Request, res: Response) => {
  // TODO: Implement - update due
  res.json({ message: 'Not implemented yet' });
});

app.delete('/api/dues/:id', (_req: Request, res: Response) => {
  // TODO: Implement - delete due
  res.status(204).send();
});

// Reports routes
app.get('/api/reports/summary', (_req: Request, res: Response) => {
  // TODO: Implement - get financial summary (net worth, cash flow, balances)
  res.json({ message: 'Not implemented yet' });
});

app.get('/api/reports/cashflow', (_req: Request, res: Response) => {
  // TODO: Implement - get cash flow data for charts
  res.json({ message: 'Not implemented yet' });
});

// Error handling
app.use((_req: Request, res: Response) => {
  res.status(404).json({ error: 'Not found' });
});

app.use((err: Error, _req: Request, res: Response, _next: NextFunction) => {
  console.error('Error:', err);
  res.status(500).json({ error: 'Internal server error' });
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Hisab API server running on http://localhost:${PORT}`);
  console.log(`📝 Environment: ${process.env.NODE_ENV || 'development'}`);
});

export default app;