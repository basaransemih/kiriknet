# KırıkNet

YKS Yanlış Defteri & PNG Kart Motoru. Svelte 5, SvelteKit, TypeScript ve Capacitor ile web ve Android için tek uygulama.

## Başlangıç

```sh
npm ci
npm run dev
```

Üretim web derlemesi `build/` klasörüne çıkar. Android web varlıklarını güncellemek ve Gradle projesini eşitlemek için:

```sh
npm run build
npx cap sync android
```

Debug APK için Android SDK ve Java 17 gerekir:

```sh
cd android
./gradlew assembleDebug
```

Windows PowerShell'de `./gradlew` yerine `./gradlew.bat` kullanın.

## GitHub

```sh
git init
git branch -M main
git add .
git commit -m "Initial KırıkNet app"
gh repo create basaransemih/kiriknet --public --source=. --remote=origin --push
```

Push sonrası Android workflow APK'yı Actions artifact olarak yükler. Pages workflow statik web çıktısını GitHub Pages'e dağıtır; repo ayarlarında **Settings → Pages → Build and deployment → GitHub Actions** seçilmelidir. Telegram, tarayıcıdan doğrudan Bot API'ye istek atar; token yalnızca cihazın localStorage alanında tutulur.

## Depolama ve yedek

Kayıtlar tarayıcının localStorage alanında cihaz başına saklanır. Yedek indir/yükle JSON dosyası kullanır. Bu yerel kayıtlar farklı cihazlarla otomatik eşitlenmez.
