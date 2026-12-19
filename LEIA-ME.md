# Site Conectta Car (www.appconectta.com.br)

Site estático (HTML + CSS + JS), sem build. A raiz do repositório é o próprio site.

## Publicar (GitHub + Cloudflare Pages)
1. GitHub Desktop: novo repositório `conectta-car-site` (na organização conecttacar-lava-jato), copie estes arquivos para a pasta, commit e Publish.
2. Cloudflare > Workers & Pages > Create > Pages > Connect to Git > escolha `conectta-car-site`.
   - Framework preset: None
   - Build command: (vazio)
   - Build output directory: `/`
3. Em Custom domains do projeto, adicione `www.appconectta.com.br` (o domínio já está na mesma conta Cloudflare, então o DNS é criado sozinho).

O endereço sem www (`appconectta.com.br`) continua sendo o sistema (Worker). Não mexa nele.

## Editar
- Textos: index.html e politica-de-privacidade.html
- Cores e layout: css/site.css (variáveis no topo)
- WhatsApp: procure por 5533999394073
