import fs from 'node:fs';
import path from 'node:path';

const projectRoot = process.cwd();
const manifestPath = path.join(
  projectRoot,
  'android',
  'app',
  'src',
  'main',
  'AndroidManifest.xml'
);

const drawableDir = path.join(
  projectRoot,
  'android',
  'app',
  'src',
  'main',
  'res',
  'drawable'
);

const REQUIRED_PERMISSIONS = [
  'android.permission.POST_NOTIFICATIONS',
  'android.permission.SCHEDULE_EXACT_ALARM',
  'android.permission.USE_EXACT_ALARM',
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
        android:pathData="M12,2.5L14.4,7.6L20,8.2L15.8,12L17,17.5L12,14.7L7,17.5L8.2,12L4,8.2L9.6,7.6L12,2.5Z" />
</vector>
`;

function ensureAndroidManifestPermissions() {
  if (!fs.existsSync(manifestPath)) {
    console.log(
      '[prepare-android] android/app/src/main/AndroidManifest.xml not found. Run "npx cap add android" first.'
    );
    return;
  }

  let manifest = fs.readFileSync(manifestPath, 'utf8');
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
    fs.writeFileSync(manifestPath, manifest, 'utf8');
    console.log(
      `[prepare-android] Added ${missingPermissions.length} background notification permission(s) to AndroidManifest.xml.`
    );
  } else {
    console.log(
      '[prepare-android] All required notification permissions already present in AndroidManifest.xml.'
    );
  }
}

function ensureNotificationIcon() {
  if (!fs.existsSync(path.join(projectRoot, 'android'))) {
    return;
  }
  fs.mkdirSync(drawableDir, { recursive: true });
  const iconPath = path.join(drawableDir, 'ic_stat_vakit_dua.xml');
  fs.writeFileSync(iconPath, NOTIFICATION_ICON_XML, 'utf8');
  console.log('[prepare-android] Wrote monochrome notification icon ic_stat_vakit_dua.xml.');
}

ensureAndroidManifestPermissions();
ensureNotificationIcon();
