# Mac App Store screenshots

Pre-sized PNGs for **App Store Connect → macOS → Screenshots**.

Drag files from any size folder into Connect (all are 16∶10):

| Folder | Size |
|--------|------|
| `1280x800/` | 1280 × 800 px |
| `1440x900/` | 1440 × 900 px |
| `2560x1600/` | 2560 × 1600 px |
| `2880x1800/` | 2880 × 1800 px |

Up to **10 screenshots** per localization. Use one folder consistently (2560×1600 is a good default).

Current exports:

- `GhostMindMac_HomePage.png`
- `Ghostmind_Mac_Playground_Preview.png`
- `Ghostmind_Mac_Config_Preview.png`

## Regenerate after adding images

Drop new `.png` files in `web/public/`, then:

```bash
cd web/public/app-store
chmod +x generate-screenshots.sh
./generate-screenshots.sh
```

Source images are **center-cropped** to 16∶10 (no letterbox bars).
