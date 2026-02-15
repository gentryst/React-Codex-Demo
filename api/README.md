# Weather API (.NET 8)

A minimal .NET 8 Web API that provides weather forecast data.

## API Endpoints

- `GET /api/weather` - Returns a list of 5 fake weather forecasts

### Response Example

```json
[
  {
    "date": "2026-02-16",
    "temperatureC": 12,
    "temperatureF": 53,
    "summary": "Mild"
  },
  ...
]
```

## Running on Snapdragon (ARM64 Windows)

### Prerequisites

1. **Install .NET 8 SDK for ARM64**: Download from [dotnet.microsoft.com](https://dotnet.microsoft.com/download)
   - Snapdragon devices run Windows on ARM (ARM64 architecture)
   - .NET 8 includes native ARM64 support
   - Select the **"ARM64"** version when downloading

2. **Verify Installation**:
   ```powershell
   dotnet --version
   ```

### Running the API

1. **Navigate to the api folder**:
   ```powershell
   cd api
   ```

2. **Restore dependencies**:
   ```powershell
   dotnet restore
   ```

3. **Run the application**:
   ```powershell
   dotnet run
   ```

4. **Access the API**:
   - Weather endpoint: `https://localhost:7289/api/weather`
   - Swagger UI: `https://localhost:7289/swagger/ui`

### Building for Snapdragon

To build a self-contained application for ARM64:

```powershell
dotnet publish -c Release -r win-arm64 --self-contained
```

This creates a standalone executable that doesn't require .NET to be installed on the target machine.

### Troubleshooting

- **SSL Certificate Issues**: Add the `-k` flag or `--insecure` when using curl/tools if testing locally
- **Port Already in Use**: The API uses port 7289 by default; modify in `appsettings.json` if needed
- **ARM64 Build Failed**: Ensure you have the ARM64 version of the .NET 8 SDK installed
