import fs from 'node:fs';
import path from 'node:path';

const projectRoot = process.cwd();
const androidDir = path.join(projectRoot, 'android');
const androidResDir = path.join(androidDir, 'app', 'src', 'main', 'res');
const manifestPath = path.join(
  androidDir,
  'app',
  'src',
  'main',
  'AndroidManifest.xml'
);

// Only standard, sideload-safe permissions required for reliable background local notifications
const REQUIRED_PERMISSIONS = [
  'android.permission.POST_NOTIFICATIONS',
  'android.permission.SCHEDULE_EXACT_ALARM',
  'android.permission.RECEIVE_BOOT_COMPLETED',
  'android.permission.WAKE_LOCK',
  'android.permission.VIBRATE',
];

const NOTIFICATION_ICON_XML = `<?xml version="1.0" encoding="utf-8"?>
<vector xmlns:android="http://schemas.android.com/apk/res/android"
    android:width="24dp"
    android:height="24dp"
    android:viewportWidth="24"
    android:viewportHeight="24">
    <path
        android:fillColor="#FFFFFF"
        android:pathData="M12,2L14.8,6.2L19.8,6.2L17.8,10.8L21,14.5L16.2,16.2L15.2,21L12,18L8.8,21L7.8,16.2L3,14.5L6.2,10.8L4.2,6.2L9.2,6.2Z" />
</vector>
`;

const ADAPTIVE_ICON_V26_XML = `<?xml version="1.0" encoding="utf-8"?>
<adaptive-icon xmlns:android="http://schemas.android.com/apk/res/android">
    <background android:drawable="@color/ic_launcher_background" />
    <foreground android:drawable="@mipmap/ic_launcher_foreground" />
</adaptive-icon>
`;

const ADAPTIVE_ICON_V33_XML = `<?xml version="1.0" encoding="utf-8"?>
<adaptive-icon xmlns:android="http://schemas.android.com/apk/res/android">
    <background android:drawable="@color/ic_launcher_background" />
    <foreground android:drawable="@mipmap/ic_launcher_foreground" />
    <monochrome android:drawable="@drawable/ic_stat_vakit_dua" />
</adaptive-icon>
`;

const LAUNCHER_BACKGROUND_XML = `<?xml version="1.0" encoding="utf-8"?>
<resources>
    <color name="ic_launcher_background">#183B2E</color>
</resources>
`;

function ensureAndroidManifestPermissions() {
  if (!fs.existsSync(manifestPath)) {
    console.log(
      '[prepare-android] android/app/src/main/AndroidManifest.xml not found. Run "npx cap add android" first.'
    );
    return;
  }

  let manifest = fs.readFileSync(manifestPath, 'utf8');

  // Remove USE_EXACT_ALARM if previously injected (can trigger OEM sideload blocks)
  manifest = manifest.replace(
    /\s*<uses-permission\s+android:name="android\.permission\.USE_EXACT_ALARM"\s*\/>\s*/g,
    '\n'
  );

  const missingPermissions = REQUIRED_PERMISSIONS.filter(
    (perm) => !manifest.includes(`android:name="${perm}"`)
  );

  if (missingPermissions.length > 0) {
    const permissionTags = missingPermissions
      .map((perm) => `    <uses-permission android:name="${perm}" />`)
      .join('\n');

    manifest = manifest.replace(
      /<application\b/,
      `${permissionTags}\n\n    <application`
    );
  }

  fs.writeFileSync(manifestPath, manifest, 'utf8');
  console.log('[prepare-android] Verified AndroidManifest.xml notification permissions.');
}

function configureGradleForStableInstall() {
  const variablesPath = path.join(androidDir, 'variables.gradle');
  if (fs.existsSync(variablesPath)) {
    let vars = fs.readFileSync(variablesPath, 'utf8');
    // Keep targetSdkVersion on stable Android 15 (API 35) for broad device compatibility
    vars = vars.replace(/targetSdkVersion\s*=\s*\d+/, 'targetSdkVersion = 35');
    fs.writeFileSync(variablesPath, vars, 'utf8');
  }

  const appGradlePath = path.join(androidDir, 'app', 'build.gradle');
  if (!fs.existsSync(appGradlePath)) return;

  const runNum = Number(process.env.GITHUB_RUN_NUMBER || '0');
  const nextVersionCode = Number.isFinite(runNum) && runNum > 0 ? 10 + runNum : 2;
  const nextVersionName = `1.0.${nextVersionCode}`;

  let gradle = fs.readFileSync(appGradlePath, 'utf8');

  // Set explicit targetSdk 35 (AGP 9 DSL) and incrementing versionCode/versionName
  if (!/targetSdk\b/.test(gradle)) {
    gradle = gradle.replace(
      /minSdkVersion\s+[^\n]+/,
      (match) => `${match}\n        targetSdk = rootProject.ext.targetSdkVersion`
    );
  }

  gradle = gradle
    .replace(/versionCode\s+\d+/, `versionCode ${nextVersionCode}`)
    .replace(/versionName\s+"[^"]+"/, `versionName "${nextVersionName}"`);

  // Ensure release build keeps Capacitor bridge intact and signs with release keystore (v1+v2+v3)
  const signingBlock = `signingConfigs {
        release {
            if (System.getenv("KEYSTORE_PATH")) {
                storeFile file(System.getenv("KEYSTORE_PATH"))
                storePassword System.getenv("KEYSTORE_PASSWORD")
                keyAlias System.getenv("KEY_ALIAS")
                keyPassword System.getenv("KEY_PASSWORD")
                enableV1Signing = true
                enableV2Signing = true
                enableV3Signing = true
            }
        }
    }
    buildTypes {
        release {
            minifyEnabled false
            shrinkResources false
            if (System.getenv("KEYSTORE_PATH")) {
                signingConfig signingConfigs.release
            } else {
                signingConfig signingConfigs.debug
            }
            proguardFiles getDefaultProguardFile('proguard-android-optimize.txt'), 'proguard-rules.pro'
        }
    }`;

  if (!gradle.includes('signingConfigs {')) {
    gradle = gradle.replace(
      /buildTypes\s*\{[\s\S]*?\n\s*\}\s*\n\}/,
      `${signingBlock}\n}`
    );
  }

  fs.writeFileSync(appGradlePath, gradle, 'utf8');
  console.log(
    `[prepare-android] Configured targetSdk=35, versionCode=${nextVersionCode}, release signing (v1+v2).`
  );
}

function ensureNotificationIcon() {
  if (!fs.existsSync(androidDir)) return;
  const drawableDir = path.join(androidResDir, 'drawable');
  fs.mkdirSync(drawableDir, { recursive: true });
  const iconPath = path.join(drawableDir, 'ic_stat_vakit_dua.xml');
  fs.writeFileSync(iconPath, NOTIFICATION_ICON_XML, 'utf8');
  console.log('[prepare-android] Wrote monochrome notification icon ic_stat_vakit_dua.xml.');
}

function installLauncherIconsAndSplash() {
  if (!fs.existsSync(androidDir)) return;

  const sourceIconsDir = path.join(projectRoot, 'resources', 'android-icons');
  if (!fs.existsSync(sourceIconsDir)) {
    throw new Error(
      '[prepare-android] resources/android-icons directory is missing!'
    );
  }

  const densities = ['mdpi', 'hdpi', 'xhdpi', 'xxhdpi', 'xxxhdpi'];
  let copiedCount = 0;

  for (const density of densities) {
    const srcDensityDir = path.join(sourceIconsDir, `mipmap-${density}`);
    const dstDensityDir = path.join(androidResDir, `mipmap-${density}`);
    if (!fs.existsSync(srcDensityDir)) continue;

    fs.mkdirSync(dstDensityDir, { recursive: true });

    for (const webpName of [
      'ic_launcher.webp',
      'ic_launcher_round.webp',
      'ic_launcher_foreground.webp',
    ]) {
      const webpFile = path.join(dstDensityDir, webpName);
      if (fs.existsSync(webpFile)) {
        fs.unlinkSync(webpFile);
      }
    }

    for (const fileName of [
      'ic_launcher.png',
      'ic_launcher_round.png',
      'ic_launcher_foreground.png',
    ]) {
      const srcFile = path.join(srcDensityDir, fileName);
      const dstFile = path.join(dstDensityDir, fileName);
      if (fs.existsSync(srcFile)) {
        fs.copyFileSync(srcFile, dstFile);
        copiedCount += 1;
      }
    }
  }

  const anyDpiV26Dir = path.join(androidResDir, 'mipmap-anydpi-v26');
  fs.mkdirSync(anyDpiV26Dir, { recursive: true });
  fs.writeFileSync(
    path.join(anyDpiV26Dir, 'ic_launcher.xml'),
    ADAPTIVE_ICON_V26_XML,
    'utf8'
  );
  fs.writeFileSync(
    path.join(anyDpiV26Dir, 'ic_launcher_round.xml'),
    ADAPTIVE_ICON_V26_XML,
    'utf8'
  );

  const anyDpiV33Dir = path.join(androidResDir, 'mipmap-anydpi-v33');
  fs.mkdirSync(anyDpiV33Dir, { recursive: true });
  fs.writeFileSync(
    path.join(anyDpiV33Dir, 'ic_launcher.xml'),
    ADAPTIVE_ICON_V33_XML,
    'utf8'
  );
  fs.writeFileSync(
    path.join(anyDpiV33Dir, 'ic_launcher_round.xml'),
    ADAPTIVE_ICON_V33_XML,
    'utf8'
  );

  const valuesDir = path.join(androidResDir, 'values');
  fs.mkdirSync(valuesDir, { recursive: true });
  fs.writeFileSync(
    path.join(valuesDir, 'ic_launcher_background.xml'),
    LAUNCHER_BACKGROUND_XML,
    'utf8'
  );

  for (const obsoletePath of [
    path.join(androidResDir, 'drawable-v24', 'ic_launcher_foreground.xml'),
    path.join(androidResDir, 'drawable', 'ic_launcher_background.xml'),
  ]) {
    if (fs.existsSync(obsoletePath)) {
      fs.unlinkSync(obsoletePath);
    }
  }

  const splashPortSrc = path.join(sourceIconsDir, 'splash.png');
  const splashLandSrc = path.join(sourceIconsDir, 'splash-land.png');
  let splashCount = 0;

  if (fs.existsSync(splashPortSrc)) {
    const defaultSplash = path.join(androidResDir, 'drawable', 'splash.png');
    fs.mkdirSync(path.dirname(defaultSplash), { recursive: true });
    fs.copyFileSync(splashPortSrc, defaultSplash);
    splashCount += 1;

    for (const density of densities) {
      const portDir = path.join(androidResDir, `drawable-port-${density}`);
      if (fs.existsSync(portDir)) {
        fs.copyFileSync(splashPortSrc, path.join(portDir, 'splash.png'));
        splashCount += 1;
      }
    }
  }

  if (fs.existsSync(splashLandSrc)) {
    for (const density of densities) {
      const landDir = path.join(androidResDir, `drawable-land-${density}`);
      if (fs.existsSync(landDir)) {
        fs.copyFileSync(splashLandSrc, path.join(landDir, 'splash.png'));
        splashCount += 1;
      }
    }
  }

  console.log(
    `[prepare-android] Installed ${copiedCount} Android launcher icons, adaptive XMLs (v26+v33), and ${splashCount} splash screens.`
  );
}

ensureAndroidManifestPermissions();
configureGradleForStableInstall();
ensureNotificationIcon();
installLauncherIconsAndSplash();
