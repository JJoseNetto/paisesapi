import { FastifyInstance } from 'fastify';
import { AvaliacoesService } from './avaliacoes.service.ts';
import { AvaliacoesRepository } from './avaliacoes.repository.ts';
import { AvaliarPaisDTO } from './dto/avaliacoes.dto.ts';

export async function avaliacoesRoutes(app: FastifyInstance) {
  const avaliacoesRepository = new AvaliacoesRepository();
  const avaliacoesService = new AvaliacoesService(avaliacoesRepository);

  app.post('/paises/avaliar', async (request, reply) => {
    try {
      const avaliarPaisDTO = request.body as AvaliarPaisDTO;
      const votos = await avaliacoesService.avaliarPais(avaliarPaisDTO);

      return {
        status: 'sucesso',
        votos,
      };
    } catch (err) {
      reply.status(400);
      return { error: 'Erro ao avaliar país' };
    }
  });

  app.get('/paises/avaliacoes/:nome', async (request) => {
    const { nome } = request.params as { nome: string };
    const pais = await avaliacoesService.getAvaliacoesByCountryCode(nome);
    return {
      status: 'sucesso',
      pais,
    };
  });

  app.get('/paises/avaliacoes', async () => {
      const lista = await avaliacoesService.getTopAvaliacoes();
      return {
        status: 'sucesso',
        lista,
      };
  });
}