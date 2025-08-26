import { describe, it, expect } from 'vitest';
import { PaisesService } from '../src/paises/paises.service.ts';

// Mock fetch global
(global as any).fetch = async () => ({
    ok: true,
    json: async () => ([
        { name: {common:  'Brasil'}, capital: 'Brasília', region: 'Americas', cca2: 'BR', population: 200000000 },
        { name: {common:  'Argentina'}, capital: 'Buenos Aires', region: 'Americas', cca2: 'AR', population: 45000000 },
        { name: {common:  'EUA'}, capital: 'Washington', region: 'Americas', cca2: 'US', population: 330000000 },
    ])
});

describe('PaisesService', () => {
    it('deve retornar os top 10 países mais populosos', async () => {
        const service = new PaisesService();
        const result = await service.getAllCountries();
        expect(result.length).toBeLessThanOrEqual(10);
        expect(result[0].populacao).toBeGreaterThanOrEqual(result[1].populacao);
    });

    it('deve buscar país por nome', async () => {
        const service = new PaisesService();
        (global as any).fetch = async () => ({
            ok: true,
            json: async () => ([{ name: {common: 'Brasil'}, capital: 'Brasília', region: 'Americas', cca2: 'BR', population: 200000000 }])
        });
        const pais = await service.getCountryByName('Brasil');
        expect(pais.nome).toBe('Brasil');
        expect(pais.codigo).toBe('BR');
    });
});
