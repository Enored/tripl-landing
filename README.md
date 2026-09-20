# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

## Run the project

```bash
npm install
npm run dev
```

Then open the local URL shown in the terminal (typically `http://localhost:5173`).

## Deploy to VPS

GitHub Actions on `main` builds the app, pushes `drozy-reactjs:latest` to Docker Hub, and SSHs into the VPS to run the container on **port 3002**.

**Current VPS:** `169.58.22.170`

### 1. Create an SSH key (on your Windows PC)

In PowerShell:

```powershell
ssh-keygen -t ed25519 -C "github-actions-tripl" -f $env:USERPROFILE\.ssh\tripl_deploy_ed25519 -N ""
```

This creates:

- Private key: `C:\Users\<you>\.ssh\tripl_deploy_ed25519` → GitHub secret `SSH_PRIVATE_KEY`
- Public key: `C:\Users\<you>\.ssh\tripl_deploy_ed25519.pub` → goes on the VPS

Show the public key (you will paste this on the server):

```powershell
Get-Content $env:USERPROFILE\.ssh\tripl_deploy_ed25519.pub
```

Show the private key (you will paste this into GitHub Secrets):

```powershell
Get-Content $env:USERPROFILE\.ssh\tripl_deploy_ed25519
```

### 2. First login as root

Use the password or key your VPS provider emailed you:

```powershell
ssh root@169.58.22.170
```

### 3. Create a deploy user on the VPS

Still as `root` on the server (Ubuntu/Debian):

```bash
adduser --disabled-password --gecos "" deploy
usermod -aG sudo deploy

mkdir -p /home/deploy/.ssh
chmod 700 /home/deploy/.ssh
nano /home/deploy/.ssh/authorized_keys
```

Paste the **public** key (one line starting with `ssh-ed25519`), save, then:

```bash
chmod 600 /home/deploy/.ssh/authorized_keys
chown -R deploy:deploy /home/deploy/.ssh
```

Allow the user to run Docker without sudo (needed after Docker is installed):

```bash
usermod -aG docker deploy
```

Test from your PC (new terminal):

```powershell
ssh -i $env:USERPROFILE\.ssh\tripl_deploy_ed25519 deploy@169.58.22.170
```

### 4. Install Docker on the VPS

As `root` (or `deploy` with sudo):

```bash
apt-get update
apt-get install -y ca-certificates curl
install -m 0755 -d /etc/apt/keyrings
curl -fsSL https://download.docker.com/linux/ubuntu/gpg -o /etc/apt/keyrings/docker.asc
chmod a+r /etc/apt/keyrings/docker.asc

echo "deb [arch=$(dpkg --print-architecture) signed-by=/etc/apt/keyrings/docker.asc] https://download.docker.com/linux/ubuntu $(. /etc/os-release && echo $VERSION_CODENAME) stable" > /etc/apt/sources.list.d/docker.list

apt-get update
apt-get install -y docker-ce docker-ce-cli containerd.io docker-compose-plugin
systemctl enable --now docker
usermod -aG docker deploy
```

Log out and SSH back in as `deploy`, then confirm:

```bash
docker --version
```

### 5. GitHub repository secrets

Repo → **Settings → Secrets and variables → Actions**. Set:

| Secret | Value |
|---|---|
| `VPS_HOST` | `169.58.22.170` |
| `VPS_USER` | `deploy` |
| `SSH_PRIVATE_KEY` | full private key file, including `-----BEGIN` and `-----END` lines |
| `DOCKER_USERNAME` | your Docker Hub username |
| `DOCKER_TOKEN` | Docker Hub access token |

Do not reuse the old VPS host or the old SSH key.

### 6. Deploy

Push to `main`. After the workflow succeeds, open `http://169.58.22.170:3002`.

To run the image locally:

```bash
docker compose up -d --build
```

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

```js
export default tseslint.config({
  extends: [
    // Remove ...tseslint.configs.recommended and replace with this
    ...tseslint.configs.recommendedTypeChecked,
    // Alternatively, use this for stricter rules
    ...tseslint.configs.strictTypeChecked,
    // Optionally, add this for stylistic rules
    ...tseslint.configs.stylisticTypeChecked,
  ],
  languageOptions: {
    // other options...
    parserOptions: {
      project: ['./tsconfig.node.json', './tsconfig.app.json'],
      tsconfigRootDir: import.meta.dirname,
    },
  },
})
```

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default tseslint.config({
  plugins: {
    // Add the react-x and react-dom plugins
    'react-x': reactX,
    'react-dom': reactDom,
  },
  rules: {
    // other rules...
    // Enable its recommended typescript rules
    ...reactX.configs['recommended-typescript'].rules,
    ...reactDom.configs.recommended.rules,
  },
})
```
