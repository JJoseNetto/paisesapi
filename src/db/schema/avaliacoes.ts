import { pgTable, serial, timestamp, varchar } from "drizzle-orm/pg-core";
import { avaliacoesVoteEnum } from "../enums/avaliacoes-vote.ts";

export const avaliacoes = pgTable("avaliacoes", {
    id: serial("id").primaryKey(),
    countryCode: varchar("country_code", { length: 4 }).notNull(),
    countryName: varchar("country_name", { length: 100 }).notNull(),
    vote: avaliacoesVoteEnum("vote").notNull(),
    createdAt: timestamp("created_at").defaultNow(),
});
