import { describe, it, expect, vi } from 'vitest';
import { AvaliacoesRepository } from '../src/avaliacoes/avaliacoes.repository.ts';

// Mock do banco de dados
vi.mock('../src/db/connection', () => ({
    db: {
        insert: vi.fn().mockReturnThis(),
        values: vi.fn().mockReturnThis(),
        returning: vi.fn().mockResolvedValue([{ id: 1, countryCode: 'BR', countryName: 'Brasil', vote: 'curti' }]),
    }
}));

describe('AvaliacoesRepository', () => {
    it('deve inserir uma avaliação', async () => {
        const repo = new AvaliacoesRepository();
        const result = await repo.insertAvaliacao({ codigo: 'BR', nome: 'Brasil', voto: 'curti' });
        expect(result[0]).toHaveProperty('countryCode', 'BR');
        expect(result[0]).toHaveProperty('vote', 'curti');
    });
});
