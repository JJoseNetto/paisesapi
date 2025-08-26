import { describe, it, expect } from 'vitest';
import { AvaliacoesService } from '../src/avaliacoes/avaliacoes.service.ts';
import { AvaliarPaisDTO } from '../src/avaliacoes/dto/avaliacoes.dto.ts';

// Mock repository
const mockRepo = {
    insertAvaliacao: async (dto: AvaliarPaisDTO) => [{ ...dto, id: 1 }],
};

describe('AvaliacoesService', () => {
    it('deve avaliar um país', async () => {
        const service = new AvaliacoesService(mockRepo as any);
        const dto: AvaliarPaisDTO = { codigo: 'BR', nome: 'Brasil', voto: 'curti' };
        const result = await service.avaliarPais(dto);
        expect(result).toHaveProperty('codigo', 'BR');
        expect(result).toHaveProperty('voto', 'curti');
    });
});
