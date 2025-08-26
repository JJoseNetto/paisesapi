import { avaliacoesVoteEnum } from "../../db/enums/avaliacoes-vote.ts";

export type AvaliacoesVote = (typeof avaliacoesVoteEnum.enumValues)[number];

export interface AvaliarPaisDTO {
    codigo: string;
    nome: string;
    voto: AvaliacoesVote;
}
