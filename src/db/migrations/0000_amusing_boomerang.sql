CREATE TYPE "avaliacoes_vote" AS ENUM ('curti', 'não curti');

CREATE TABLE "avaliacoes" (
	"id" serial PRIMARY KEY NOT NULL,
	"country_code" varchar(4) NOT NULL,
	"country_name" varchar(100) NOT NULL,
	"vote" "avaliacoes_vote" NOT NULL,
	"created_at" timestamp DEFAULT now()
);
