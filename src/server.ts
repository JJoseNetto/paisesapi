import { fastify } from "fastify";
import {
    serializerCompiler,
    validatorCompiler,
    type ZodTypeProvider,
} from 'fastify-type-provider-zod'
import { fastifyCors } from '@fastify/cors'
import { env } from "./env.ts";
import { avaliacoesRoutes } from "./avaliacoes/avaliacoes.controller.ts";
import { paisesRoutes } from "./paises/paises.controller.ts";

const app = fastify().withTypeProvider<ZodTypeProvider>()

app.register(fastifyCors, {
    origin: '*',
})

app.setSerializerCompiler(serializerCompiler)
app.setValidatorCompiler(validatorCompiler)

app.get('/health', () => {
    return { status: 'ok' }
})

app.listen({ port: env.PORT })
app.register(avaliacoesRoutes, paisesRoutes);