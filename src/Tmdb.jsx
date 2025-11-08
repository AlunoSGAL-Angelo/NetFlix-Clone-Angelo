const API_KEY = "14510e4ed1ab929f53ba65555d612fdd";
const API_BASE = "https://api.themoviedb.org/3";

/*
    -Originais
    -Recomendados
    -Em alta (top rated)
    - Ação
    - Terror
    - Comêdia
    - Romance
    -Documentários
*/

const basicFectch = async (endpoint) => {
    const req = await fetch(`${API_BASE}${endpoint}`);
    const json = await req.json();
    return json;
};

export default {
    getHomeList: async () => {
        return [
            {
                slug: "originals",
                title: "Originais da Netflix",
                items: await basicFectch(
                    `/discover/tv?with_network=213&language=pt-BR&api_key=${API_KEY}`,
                ),
            },
            {
                slug: "toprated",
                title: "Mais assistidos Ultimamente",
                items: await basicFectch(
                    `/movie/top_rated?language=pt-BR&api_key=${API_KEY}`,
                ),
            },
            {
                slug: "action",
                title: "Ação",
                items: await basicFectch(
                    `/discover/movie?with_genres=28&language=pt-BR&api_key=${API_KEY}`,
                ),
            },
            {
                slug: "horror",
                title: "Terror",
                items: await basicFectch(
                    `/discover/movie?with_genres=27&language=pt-BR&api_key=${API_KEY}`,
                ),
            },
            {
                slug: "comedy",
                title: "Comédia",
                items: await basicFectch(
                    `/discover/movie?with_genres=35&language=pt-BR&api_key=${API_KEY}`,
                ),
            },
            {
                slug: "documentary",
                title: "Documentário",
                items: await basicFectch(
                    `/discover/movie?with_genres=99&language=pt-BR&api_key=${API_KEY}`,
                ),
            },
        ];
    },
};
