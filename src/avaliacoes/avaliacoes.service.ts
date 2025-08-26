import { AvaliacoesRepository } from './avaliacoes.repository.ts';
import { AvaliarPaisDTO } from './dto/avaliacoes.dto.ts';

export class AvaliacoesService {
    constructor(private AvaliacoesRepository: AvaliacoesRepository) {}

    async avaliarPais(avaliarPaisDTO: AvaliarPaisDTO) {
        const result = await this.AvaliacoesRepository.insertAvaliacao(avaliarPaisDTO);

        return result[0];
    }

    async getAvaliacoesByCountryCode(name: string) {
        const result = await this.AvaliacoesRepository.getAvaliacoesByCountryCode(name);
        if (!result) throw new Error('Avaliações não encontradas');
        return result;
    }

    async getTopAvaliacoes() {
        const result = await this.AvaliacoesRepository.getAllAvaliacoes();
        if (!result) throw new Error('Avaliações não encontradas');
        return result;
    }
}