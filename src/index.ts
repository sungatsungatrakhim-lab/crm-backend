import express, { Request, Response } from 'express';

const app = express();
const PORT = 3000;

// Учим сервер понимать JSON в теле запроса
app.use(express.json());

// Описание клиента: какие поля у него есть
interface Client {
  id: number;
  name: string;
}

// "База данных" — обычный массив в памяти сервера
const clients: Client[] = [{ id: 1, name: 'Алия' }];
let nextId = 2;

// 1. Проверка, что сервер работает
app.get('/api/health', (req: Request, res: Response) => {
  res.status(200).json({ status: 'ok' });
});

// 2. Получить всех клиентов
app.get('/api/clients', (req: Request, res: Response) => {
  res.status(200).json(clients);
});

// 3. Добавить нового клиента
app.post('/api/clients', (req: Request, res: Response) => {
  const name = req.body?.name;

  // Проверка: имя должно быть непустой строкой
  if (typeof name !== 'string' || name.trim() === '') {
    res.status(400).json({ error: 'Поле name должно быть непустой строкой' });
    return;
  }

  const newClient: Client = { id: nextId, name: name.trim() };
  nextId++;
  clients.push(newClient);
  res.status(201).json(newClient);
});

// Запуск сервера на порту 3000
app.listen(PORT, () => {
  console.log(`Сервер запущен: http://localhost:${PORT}`);
});