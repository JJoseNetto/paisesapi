import { pgEnum } from 'drizzle-orm/pg-core';

export const avaliacoesVoteEnum = pgEnum('avaliacoes_vote', ['curti', 'não curti']);