# Nous Studios — Site Oficial (`www.nousstudios.com.br`)

Vitrine técnica, central de download direta (conectada às Releases do GitHub `NousStudios/nous`) e hub do ecossistema coletivo **SuperApp Nous**.

## Como publicar grátis no Cloudflare Pages

1. Suba esta pasta (`d:\Nous\nous-site`) para um repositório no GitHub (ex.: `NousStudios/nous-site`).
2. No painel da Cloudflare → **Workers & Pages** → **Create** → **Pages** → **Connect to Git** e selecione o repositório.
3. Em **Build settings**:
   - **Build command:** *(deixe em branco)*
   - **Build output directory:** `/` (ou `.`)
4. Clique em **Save and Deploy** e, depois, em **Custom domains**, adicione `www.nousstudios.com.br` e `nousstudios.com.br`.

## Como adicionar os vídeos do YouTube

Edite o arquivo `data/videos.js` e preencha o `youtubeId` do vídeo principal e dos 22 episódios da série.
