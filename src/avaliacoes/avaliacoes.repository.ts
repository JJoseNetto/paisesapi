import { count, desc, eq } from 'drizzle-orm';
import { db } from '../db/connection.ts';
import { avaliacoes } from '../db/schema/avaliacoes.ts';
import { AvaliarPaisDTO } from './dto/avaliacoes.dto.ts';

export class AvaliacoesRepository {
    async insertAvaliacao(data: AvaliarPaisDTO) {
        return db.insert(avaliacoes).values({ countryCode: data.codigo, countryName: data.nome, vote: data.voto }).returning();
    }

    async getAvaliacoesByCountryCode(name: string) {
        const curtidasCount = count(avaliacoes.id);
        return db.select({
        countryCode: avaliacoes.countryCode,
        countryName: avaliacoes.countryName,
        curtidas: curtidasCount,
        })
        .from(avaliacoes)
        .where(eq(avaliacoes.countryName, name))
        .groupBy(avaliacoes.countryCode, avaliacoes.countryName)
        .orderBy(desc(curtidasCount));
    }

    async getAllAvaliacoes() {
        const curtidasCount = count(avaliacoes.id);
        return db.select({
        countryCode: avaliacoes.countryCode,
        countryName: avaliacoes.countryName,
        curtidas: curtidasCount,
        })
        .from(avaliacoes)
        .where(eq(avaliacoes.vote, "curti"))
        .groupBy(avaliacoes.countryCode, avaliacoes.countryName)
        .orderBy(desc(curtidasCount))
        .limit(10);
    }
}
