import { app } from './expressApp';

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Servidor de Payroll corriendo en http://localhost:${PORT}`);
});