# Apna Bazaar — موبائل سے Android APK بنانے کا طریقہ

اس project میں Capacitor پہلے سے configure ہے۔ Android کا native folder GitHub Actions build کے دوران خود بنے گا، اس لیے موبائل پر Android Studio install کرنے کی ضرورت نہیں۔ اس طریقے سے فی الحال **debug APK** ملے گی، Play Store کے لیے signed release APK/AAB نہیں۔

## حصہ 1: ZIP کو GitHub پر اپ لوڈ کریں
1. `apna-bazaar-capacitor-android.zip` فون میں download اور extract کریں۔
2. GitHub پر account بنائیں یا sign in کریں: https://github.com
3. `New repository` دبائیں، نام `apna-bazaar` رکھیں، `Private` منتخب کر سکتے ہیں، پھر `Create repository` کریں۔
4. repository میں `Add file` → `Upload files` کھولیں۔ Extract کیے ہوئے `apna-bazaar` فولڈر کے اندر کی تمام فائلیں اور `.github` فولڈر upload کریں۔ ZIP خود upload نہ کریں؛ اندر کا source upload کریں۔
5. نیچے `Commit changes` دبائیں۔ پہلی بار `main` branch پر commit کرنے سے workflow خود چل سکتا ہے۔

## حصہ 2: APK بنائیں
1. GitHub repository میں `Actions` tab کھولیں۔
2. بائیں طرف `Build Apna Bazaar Android APK` منتخب کریں۔
3. اگر خود نہ چلے تو `Run workflow` → `Run workflow` دبائیں۔
4. Build مکمل ہونے تک انتظار کریں۔ کامیابی پر سبز tick نظر آئے گا۔
5. اسی workflow run کو کھولیں، نیچے `Artifacts` میں `apna-bazaar-debug-apk` دبائیں۔
6. ZIP artifact download کریں، فون میں extract کریں، پھر `app-debug.apk` کھول کر install کریں۔ اگر Android پوچھے تو اپنے browser/files app کے لیے `Install unknown apps` کی اجازت دیں۔

## حصہ 3: اگر build میں error آئے
- `Actions` میں failed run کھول کر سرخ error کا screenshot یا آخری 30–50 lines بھیج دیں۔
- GitHub repository میں تمام source files اور hidden `.github` folder موجود ہونا ضروری ہے۔
- Debug APK testing کے لیے ہے۔ اسے عوامی تقسیم یا Play Store پر ڈالنے سے پہلے signed release build، privacy policy، Firebase configuration اور حقیقی فون پر OTP testing ضروری ہے۔

## Firebase Phone OTP کی اہم تنبیہ
اس app کا موجودہ login Firebase Web Phone Auth/reCAPTCHA استعمال کرتا ہے۔ Android WebView میں حقیقی SMS OTP کو حقیقی فون پر test کرنا ضروری ہے؛ اگر reCAPTCHA یا OTP flow ناکام ہو تو native Firebase Phone Auth integration درکار ہو سکتی ہے۔ اس build workflow کا کامیاب ہونا اس بات کی ضمانت نہیں کہ Firebase OTP پہلے ہی production میں verify ہو چکا ہے۔

## عام APK path
`android/app/build/outputs/apk/debug/app-debug.apk`
