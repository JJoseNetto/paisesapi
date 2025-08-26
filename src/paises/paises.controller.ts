import { FastifyInstance } from 'fastify';
import { PaisesService } from './paises.service.ts';

export async function paisesRoutes(app: FastifyInstance) {
  const paisesService = new PaisesService();

  app.get('/paises/top10', async () => {
      const lista = await paisesService.getAllCountries();
      return {
        status: 'sucesso',
        lista,
      };
  });

  app.get('/paises/:nome', async (request) => {
    const { nome } = request.params as { nome: string };
    const pais = await paisesService.getCountryByName(nome);
    return {
      status: 'sucesso',
      pais,
    };
  });
}