# Currency Converter - Vollständige Währungsumrechnungs-Anwendung

Eine moderne, vollständige Currency Converter Web-Applikation mit C# ASP.NET Core Backend und React.js Frontend. Die Anwendung bietet Echtzeit-Wechselkurse, deutsche Zahlenformatierung und ist im lokalen Netzwerk zugänglich.

## Inhaltsverzeichnis

- [Funktionen](#funktionen)
- [Technologie-Stack](#technologie-stack)
- [Projekt-Struktur](#projekt-struktur)
- [Voraussetzungen](#voraussetzungen)
- [Installation](#installation)
- [Starten der Anwendung](#starten-der-anwendung)
- [Netzwerk-Zugriff](#netzwerk-zugriff)
- [API-Dokumentation](#api-dokumentation)
- [Konfiguration](#konfiguration)
- [Features im Detail](#features-im-detail)
- [Testing](#testing)
- [Troubleshooting](#troubleshooting)

## Funktionen

- **Live Wechselkurse**: Automatische Aktualisierung alle 60 Sekunden
- **30+ Währungen**: Unterstützung für alle wichtigen Weltwährungen
- **Deutsche Zahlenformatierung**: Punkt als Tausender, Komma als Dezimal (1.234,56)
- **Kürzlich verwendete Währungen**: Automatische Speicherung im LocalStorage
- **Suchfunktion**: Schnelles Finden von Währungen
- **Mock-Daten Fallback**: Automatischer Fallback bei API-Ausfall mit visueller Warnung
- **Responsive Design**: Optimiert für Desktop, Tablet und Mobile
- **Swap-Funktion**: Schnelles Tauschen von Quell- und Zielwährung mit Animation
- **Netzwerk-Zugriff**: Zugriff von anderen Geräten im lokalen Netzwerk
- **Real-time Konvertierung**: Sofortige Umrechnung mit 300ms Debouncing

## Technologie-Stack

### Backend
- **Framework**: ASP.NET Core Web API (.NET 8)
- **Caching**: In-Memory Cache (IMemoryCache)
- **Logging**: ASP.NET Core Logging
- **API**: Exchange Rate API (exchangerate-api.com)
- **Background Service**: Periodic Timer für 60-Sekunden Updates

### Frontend
- **Framework**: React 18 mit Vite
- **Styling**: Tailwind CSS
- **HTTP Client**: Axios
- **Icons**: React Icons
- **State Management**: React Hooks (useState, useEffect)

## Projekt-Struktur

```
currency-converter/
├── backend/
│   ├── CurrencyConverter.API/
│   │   ├── Controllers/
│   │   │   └── CurrencyController.cs
│   │   ├── Services/
│   │   │   ├── IExchangeRateService.cs
│   │   │   ├── ExchangeRateService.cs
│   │   │   └── ExchangeRateBackgroundService.cs
│   │   ├── Models/
│   │   │   ├── CurrencyInfo.cs
│   │   │   ├── ExchangeRatesResponse.cs
│   │   │   ├── ConversionResponse.cs
│   │   │   └── ExternalApiResponse.cs
│   │   ├── Program.cs
│   │   ├── appsettings.json
│   │   └── Properties/
│   │       └── launchSettings.json
│   └── CurrencyConverter.Tests/
│       └── UnitTests/
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── CurrencyDropdown.jsx
│   │   │   ├── ConversionInput.jsx
│   │   │   ├── SwapButton.jsx
│   │   │   ├── LiveRateDisplay.jsx
│   │   │   └── MockDataBanner.jsx
│   │   ├── services/
│   │   │   └── apiService.js
│   │   ├── utils/
│   │   │   ├── formatNumber.js
│   │   │   └── localStorage.js
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── package.json
│   ├── vite.config.js
│   ├── tailwind.config.js
│   └── .env.example
├── README.md
└── .gitignore
```

## Voraussetzungen

### Für das Backend:
- .NET 8 SDK oder neuer
- Port 5000 verfügbar

### Für das Frontend:
- Node.js 18+ und npm
- Port 3000 verfügbar

## Installation

### 1. Repository klonen

```bash
git clone <repository-url>
cd Currency-Conversion-App
```

### 2. Backend einrichten

```bash
cd backend/CurrencyConverter.API

# .NET SDK sollte bereits installiert sein (wird automatisch beim ersten Start verwendet)
# Falls nicht, installieren Sie .NET 8 SDK von https://dotnet.microsoft.com/download

# NuGet-Pakete wiederherstellen (falls nötig)
dotnet restore
```

### 3. Frontend einrichten

```bash
cd ../../frontend

# Abhängigkeiten installieren
npm install
```

## Starten der Anwendung

### Backend starten

```bash
cd backend/CurrencyConverter.API
export PATH="/usr/local/dotnet:$PATH"  # Nur bei manueller .NET Installation nötig
dotnet run
```

Das Backend startet auf: `http://0.0.0.0:5000`
- API verfügbar unter: `http://localhost:5000/api`
- Swagger UI: `http://localhost:5000/swagger`

### Frontend starten

Öffnen Sie ein neues Terminal:

```bash
cd frontend
npm run dev
```

Das Frontend startet auf: `http://localhost:3000`

## Netzwerk-Zugriff

### Von anderen Geräten im lokalen Netzwerk zugreifen:

#### 1. Finden Sie Ihre lokale IP-Adresse

**Linux/Mac:**
```bash
ifconfig | grep "inet "
# oder
ip addr show
```

**Windows:**
```cmd
ipconfig
```

Suchen Sie nach Ihrer lokalen IPv4-Adresse (z.B. `192.168.1.100`)

#### 2. Backend ist bereits für Netzwerk-Zugriff konfiguriert

Das Backend lauscht auf `0.0.0.0:5000`, also auf allen Netzwerkschnittstellen.

#### 3. Frontend für Netzwerk-Zugriff konfigurieren

Erstellen Sie eine `.env` Datei im `frontend/` Ordner:

```bash
cp .env.example .env
```

Bearbeiten Sie `.env` und setzen Sie Ihre lokale IP:

```
VITE_API_URL=http://192.168.1.100:5000/api
```

#### 4. Zugriff von anderen Geräten

- **Backend API**: `http://192.168.1.100:5000/api`
- **Frontend**: `http://192.168.1.100:3000`

#### 5. Firewall-Einstellungen (falls nötig)

Stellen Sie sicher, dass die Ports 5000 und 3000 in Ihrer Firewall geöffnet sind:

**Linux (UFW):**
```bash
sudo ufw allow 5000
sudo ufw allow 3000
```

**Windows Firewall:**
- Öffnen Sie Windows Defender Firewall
- Neue eingehende Regel erstellen
- Port 5000 und 3000 erlauben

## API-Dokumentation

### Endpoints

#### 1. GET /api/rates

Gibt aktuelle Wechselkurse für alle Währungen zurück.

**Response:**
```json
{
  "base": "USD",
  "rates": {
    "EUR": 0.92,
    "GBP": 0.79,
    "JPY": 149.50,
    ...
  },
  "timestamp": "2026-01-22T10:30:00Z",
  "isLiveData": true
}
```

#### 2. GET /api/convert

Konvertiert einen Betrag von einer Währung in eine andere.

**Query Parameters:**
- `from` (string): Quellwährung (z.B. "USD")
- `to` (string): Zielwährung (z.B. "EUR")
- `amount` (decimal): Zu konvertierender Betrag

**Beispiel:**
```
GET /api/convert?from=USD&to=EUR&amount=100
```

**Response:**
```json
{
  "from": "USD",
  "to": "EUR",
  "amount": 100.0,
  "convertedAmount": 92.00,
  "rate": 0.9200,
  "timestamp": "2026-01-22T10:30:00Z",
  "isLiveData": true
}
```

#### 3. GET /api/currencies

Gibt eine Liste aller verfügbaren Währungen zurück.

**Response:**
```json
[
  {
    "code": "USD",
    "name": "US Dollar",
    "symbol": "$"
  },
  {
    "code": "EUR",
    "name": "Euro",
    "symbol": "€"
  },
  ...
]
```

## Konfiguration

### Backend-Konfiguration (appsettings.json)

```json
{
  "Logging": {
    "LogLevel": {
      "Default": "Information",
      "Microsoft.AspNetCore": "Warning",
      "CurrencyConverter.API": "Information"
    }
  },
  "ExchangeRateApi": {
    "BaseUrl": "https://api.exchangerate-api.com/v4/latest/",
    "UpdateIntervalSeconds": 60
  },
  "CacheSettings": {
    "RatesCacheDurationSeconds": 60
  },
  "AllowedHosts": "*"
}
```

### Frontend-Konfiguration (.env)

```
VITE_API_URL=http://localhost:5000/api
```

## Features im Detail

### 1. Deutsche Zahlenformatierung

Die Anwendung verwendet deutsche Zahlenformatierung:
- **Tausendertrennzeichen**: Punkt (`.`) - z.B. 1.234
- **Dezimaltrennzeichen**: Komma (`,`) - z.B. 1.234,56
- **Beispiel**: `1.234.567,89`

### 2. Kürzlich verwendete Währungen

Die letzten 5 verwendeten Währungen werden im LocalStorage gespeichert und oben in den Dropdowns angezeigt mit einem Stern-Icon.

### 3. Caching-Strategie

- Exchange Rates werden im In-Memory Cache gespeichert
- Cache-Dauer: 60 Sekunden
- Background Service aktualisiert die Rates alle 60 Sekunden automatisch

### 4. Mock-Daten Fallback

Bei API-Ausfall werden automatisch Mock-Daten verwendet:
- Gelber Banner am oberen Bildschirmrand
- Roter Indikator im Live-Rate Display
- Realistische Mock-Wechselkurse für alle Währungen

### 5. Responsive Design

- **Desktop**: Horizontales Layout, Dropdowns nebeneinander
- **Tablet**: Angepasstes Layout für mittlere Bildschirme
- **Mobile**: Vertikales Layout, Touch-optimierte Controls

## Testing

### Backend Tests (Geplant)

```bash
cd backend/CurrencyConverter.Tests
dotnet test
```

### Frontend Tests (Geplant)

```bash
cd frontend
npm test
```

## Troubleshooting

### Problem: Backend startet nicht

**Lösung 1**: Überprüfen Sie, ob Port 5000 bereits verwendet wird
```bash
# Linux/Mac
lsof -i :5000

# Windows
netstat -ano | findstr :5000
```

**Lösung 2**: Stellen Sie sicher, dass .NET 8 SDK installiert ist
```bash
dotnet --version
```

### Problem: Frontend kann Backend nicht erreichen

**Lösung 1**: Überprüfen Sie die API-URL in der Konsole
- Öffnen Sie Developer Tools (F12)
- Prüfen Sie die Network-Tab für API-Requests

**Lösung 2**: CORS-Probleme
- Das Backend ist bereits mit CORS konfiguriert
- Überprüfen Sie `Program.cs` für CORS-Einstellungen

### Problem: Keine Live-Daten (Mock-Daten Banner erscheint)

**Mögliche Ursachen:**
1. Keine Internetverbindung
2. Exchange Rate API ist nicht erreichbar
3. API-Limit erreicht (unwahrscheinlich bei exchangerate-api.com)

**Lösung:**
- Warten Sie 60 Sekunden, der Background Service versucht es erneut
- Überprüfen Sie Backend-Logs in der Konsole
- Die Anwendung funktioniert weiterhin mit Mock-Daten

### Problem: Zahlenformatierung funktioniert nicht richtig

**Lösung:**
- Stellen Sie sicher, dass Sie Punkt für Tausender und Komma für Dezimal verwenden
- Beispiel: `1.234,56` nicht `1,234.56`

## Entwicklung

### Backend-Entwicklung

Wichtige Dateien:
- `Services/ExchangeRateService.cs`: Kernlogik für Wechselkurse
- `Services/ExchangeRateBackgroundService.cs`: Periodische Updates
- `Controllers/CurrencyController.cs`: API-Endpoints

### Frontend-Entwicklung

Wichtige Komponenten:
- `App.jsx`: Haupt-Component mit State Management
- `components/CurrencyDropdown.jsx`: Währungsauswahl mit Suche
- `components/ConversionInput.jsx`: Eingabefeld mit deutscher Formatierung
- `utils/formatNumber.js`: Formatierungs-Utilities

## Lizenz

Dieses Projekt ist für Bildungszwecke erstellt.

## Autor

Erstellt mit Claude Code

## Support

Bei Fragen oder Problemen erstellen Sie bitte ein Issue im Repository.
