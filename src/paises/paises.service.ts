import { CountryDto } from "./dto/paises.dto.ts";

export class PaisesService {
  async getAllCountries() {
    const response = await fetch('https://restcountries.com/v3.1/all?fields=name,capital,region,cca2,population');
    if (!response.ok) throw new Error('Erro ao buscar países');
    const data = await response.json() as CountryDto[];
    const paises = data.map((pais: CountryDto) => ({
      nome: pais.name.common,
      capital: pais.capital,
      continente: pais.region,
      codigo: pais.cca2, 
      populacao: pais.population,
    }));

    const top10 = paises.sort((a, b) => b.populacao - a.populacao).slice(0, 10);
    return top10;
  }

  async getCountryByName(nome: string) {
    const response = await fetch(`https://restcountries.com/v3.1/name/${encodeURIComponent(nome)}`);
    if (!response.ok) throw new Error('País não encontrado');
    const data = await response.json() as CountryDto[];
    const pais = data[0];
    return {
      nome: pais.name.common,
      populacao: pais.population,
      continente: pais.region,
      codigo: pais.cca2,
    };
  }
}