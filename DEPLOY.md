# Guía de despliegue — Hyperion One

Esta web es una app **Next.js 15** (sitio estático/SSG, sin base de datos ni secretos). Se puede desplegar de tres formas. Elige UNA.

- **Opción A — Vercel (lo más fácil, 5 minutos).** Recomendada si no quieres administrar un servidor.
- **Opción B — Servidor propio en Contabo o GCP.** Más control; requiere consola Linux.
- En cualquier caso, al final se conecta el **dominio de Hostinger**.

Requisitos comunes del servidor/PC: Node.js 20+, npm 10+, git.

---

## Opción A — Vercel (recomendada)

1. Entra a https://vercel.com e inicia sesión con GitHub.
2. **Add New → Project → Import** el repo `Andre230906/WebHyperion`.
3. Vercel detecta Next.js solo. Deja todo por defecto:
   - Framework: **Next.js**
   - Build Command: `next build` (automático)
   - Output: automático
   - Install Command: `npm install` (el `.npmrc` del repo ya trae `legacy-peer-deps`)
4. **Deploy**. En ~2 minutos queda en una URL `*.vercel.app`.
5. Cada `git push` a `main` vuelve a desplegar solo.

Conectar el dominio de Hostinger en Vercel:
1. En el proyecto: **Settings → Domains → Add** y escribe tu dominio (ej. `hyperion.la`).
2. Vercel te muestra los registros DNS. En Hostinger (**hPanel → Dominios → DNS / Nameservers → Administrar registros DNS**):
   - Dominio raíz `@`: registro **A** → `76.76.21.21` (la IP que indique Vercel).
   - Subdominio `www`: registro **CNAME** → `cname.vercel-dns.com`.
3. Guarda. Propaga en minutos/horas. El **HTTPS lo emite Vercel automáticamente**.

---

## Opción B — Servidor propio (Contabo VPS o GCP VM)

Sirve igual para un VPS de **Contabo** o una **VM de Compute Engine en GCP** con **Ubuntu 22.04+**.

### B.1 Crear el servidor

- **Contabo:** crea un "Cloud VPS" con Ubuntu 22.04. Anota la **IP pública**.
- **GCP:** Compute Engine → crear instancia (e2-small basta), Ubuntu 22.04, y en "Firewall" marca **Permitir tráfico HTTP y HTTPS**. Anota la **IP externa**.

Entra por SSH:
```bash
ssh root@TU_IP        # Contabo
# en GCP normalmente: gcloud compute ssh NOMBRE_VM   (o el botón SSH de la consola)
```

### B.2 Instalar dependencias

```bash
sudo apt update && sudo apt -y upgrade
# Node.js 20 LTS
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt install -y nodejs git nginx
sudo npm install -g pm2
node -v   # debe decir v20.x
```

### B.3 Clonar, compilar y arrancar

```bash
cd /var/www
sudo git clone https://github.com/Andre230906/WebHyperion.git hyperion
sudo chown -R $USER:$USER hyperion
cd hyperion
npm install
npm run build
# Arrancar con PM2 (se reinicia solo si se cae o si se reinicia el servidor)
pm2 start "npm run start" --name hyperion
pm2 save
pm2 startup        # ejecuta el comando que imprima
```
La app queda escuchando en `http://127.0.0.1:3000` (solo local). Nginx la expone al exterior.

### B.4 Nginx como proxy inverso

```bash
sudo nano /etc/nginx/sites-available/hyperion
```
Pega (reemplaza `TU_DOMINIO`):
```nginx
server {
    listen 80;
    server_name TU_DOMINIO www.TU_DOMINIO;

    location / {
        proxy_pass http://127.0.0.1:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_cache_bypass $http_upgrade;
    }
}
```
Activa y recarga:
```bash
sudo ln -s /etc/nginx/sites-available/hyperion /etc/nginx/sites-enabled/
sudo nginx -t && sudo systemctl reload nginx
```

### B.5 HTTPS gratis (Let's Encrypt)

Primero apunta el dominio (paso B.6); cuando el DNS ya resuelva a la IP:
```bash
sudo apt install -y certbot python3-certbot-nginx
sudo certbot --nginx -d TU_DOMINIO -d www.TU_DOMINIO
```
Certbot configura el SSL y la renovación automática.

### B.6 Apuntar el dominio de Hostinger al servidor

En Hostinger: **hPanel → Dominios → DNS / Nameservers → Administrar registros DNS**:
- Registro **A**: nombre `@` → valor = **IP pública del servidor**.
- Registro **A**: nombre `www` → misma **IP** (o un CNAME `www` → tu dominio raíz).
- Borra registros A/AAAA viejos que apunten a otro lado.

Espera la propagación (minutos a un par de horas) y prueba `http://TU_DOMINIO`. Luego corre certbot (B.5) para el candado HTTPS.

### B.7 Actualizar el sitio en el futuro

```bash
cd /var/www/hyperion
git pull
npm install
npm run build
pm2 restart hyperion
```

---

## Recursos del servidor

- Mínimo cómodo: **2 vCPU / 2 GB RAM / 20 GB disco**. El `npm run build` consume RAM y disco; con menos de 2 GB conviene añadir swap.
- Puertos abiertos: **80** y **443** (HTTP/HTTPS). El 3000 NO debe exponerse al exterior.

## Notas

- No hay variables de entorno con secretos. Si en el futuro se agrega un backend, se documentan aquí.
- El mapa usa teselas de CARTO por internet; el servidor solo necesita salida a internet (ya la tiene).
- Si cambias el dominio final, actualiza `metadataBase` en `app/layout.tsx` para que los enlaces sociales/SEO usen la URL correcta.
