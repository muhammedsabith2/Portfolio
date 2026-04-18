$ErrorActionPreference = 'Stop'

Write-Host "Downloading Node.js portable..."
Invoke-WebRequest -Uri "https://nodejs.org/dist/v20.12.0/node-v20.12.0-win-x64.zip" -OutFile "node.zip"

Write-Host "Extracting Node.js..."
Expand-Archive -Path "node.zip" -DestinationPath "node_portable" -Force

Write-Host "Setting up PATH..."
$env:PATH += ";$PWD\node_portable\node-v20.12.0-win-x64"

Write-Host "Node version: "
node -v
Write-Host "NPM version: "
npm -v

Write-Host "Installing dependencies..."
npm install

Write-Host "Starting development server..."
npm run dev
