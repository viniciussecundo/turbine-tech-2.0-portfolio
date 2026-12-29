# Turbine Tech — Site 2.0

Site institucional da Turbine Tech (marketing de varejo), feito do zero com base no protótipo do Canva.
Domínio: **www.turbinetech.com.br**

## Estrutura

```
index.html            página única (Hero, Quem somos, Nossos clientes, Serviços)
assets/css/style.css  estilos (cores, fontes, responsivo)
assets/js/main.js     menu mobile, faixa animada, animações de entrada
assets/img/           imagens otimizadas (.webp) vindas do protótipo do Canva
assets/fonts/         fontes Montserrat e Poppins hospedadas no próprio site
vercel.json           configuração de cache e segurança na Vercel
```

Site estático: HTML, CSS e JS puros, sem etapa de build.

## Rodar localmente

```bash
python3 -m http.server 8000
```

Depois abra http://localhost:8000

## Publicar (Vercel)

1. Na Vercel: **Add New → Project** → importar este repositório.
2. Framework Preset: **Other**. Build Command e Output Directory: deixar em branco.
3. Depois do deploy: no projeto antigo, em **Settings → Domains**, remover `turbinetech.com.br` e `www.turbinetech.com.br`.
4. No projeto novo, em **Settings → Domains**, adicionar os dois domínios.

Como o DNS do domínio já está na Vercel, não é preciso mexer em DNS.

## Pendências

- Seções "Métricas" e "Planos" ainda não têm conteúdo (planos sem valores, por decisão dos sócios).
- Cases por cliente, depoimentos, política de privacidade, GA4 e Meta Pixel (fase 2).
