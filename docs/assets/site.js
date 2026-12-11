/* LatchCast 사이트 설정. kit.js보다 먼저 불러옴 */
window.SITE = {
  id: 'latchcast',
  name: 'LatchCast',
  defaultLang: 'en',
  langs: [['en', 'English'], ['ko', '한국어'], ['ja', '日本語'], ['zh-Hans', '简体中文'], ['zh-Hant', '繁體中文'], ['es', 'Español'], ['de', 'Deutsch'], ['fr', 'Français']],
  logo: { light: 'assets/img/icon.webp' },
  nav: [
    { k: 'support', href: 'support.html', label: { 'en': 'Support', 'ko': '지원', 'ja': 'サポート', 'zh-Hans': '支持', 'zh-Hant': '支援', 'es': 'Soporte', 'de': 'Support', 'fr': 'Assistance' } },
    { k: 'privacy', href: 'privacy.html', label: { 'en': 'Privacy', 'ko': '개인정보 처리방침', 'ja': 'プライバシー', 'zh-Hans': '隐私', 'zh-Hant': '隱私權', 'es': 'Privacidad', 'de': 'Datenschutz', 'fr': 'Confidentialité' } }
  ],
  cta: { href: 'https://apps.apple.com/us/app/latchcast/id6781878576', label: { 'en': 'App Store', 'ko': 'App Store', 'ja': 'App Store', 'zh-Hans': 'App Store', 'zh-Hant': 'App Store', 'es': 'App Store', 'de': 'App Store', 'fr': 'App Store' } },
  titles: {
    home: { 'en': 'LatchCast', 'ko': 'LatchCast', 'ja': 'LatchCast', 'zh-Hans': 'LatchCast', 'zh-Hant': 'LatchCast', 'es': 'LatchCast', 'de': 'LatchCast', 'fr': 'LatchCast' },
    support: { 'en': 'LatchCast Support', 'ko': 'LatchCast 지원', 'ja': 'LatchCast サポート', 'zh-Hans': 'LatchCast 支持', 'zh-Hant': 'LatchCast 支援', 'es': 'LatchCast Soporte', 'de': 'LatchCast Support', 'fr': 'LatchCast Assistance' },
    privacy: { 'en': 'LatchCast Privacy Policy', 'ko': 'LatchCast 개인정보 처리방침', 'ja': 'LatchCast プライバシーポリシー', 'zh-Hans': 'LatchCast 隐私政策', 'zh-Hant': 'LatchCast 隱私權政策', 'es': 'LatchCast Política de privacidad', 'de': 'LatchCast Datenschutzerklärung', 'fr': 'LatchCast Politique de confidentialité' }
  },
  descriptions: {
    home: { 'en': 'Record a selected app window and related audio to a local video file.', 'ko': '선택한 앱 창과 관련 오디오를 로컬 동영상 파일로 녹화합니다.', 'ja': '選択したアプリのウインドウと関連する音声をローカルの動画ファイルに録画します。', 'zh-Hans': '将所选 App 窗口及相关音频录制为本地视频文件。', 'zh-Hant': '將所選 App 視窗及相關音訊錄製為本機影片檔案。', 'es': 'Graba la ventana de una app seleccionada y el audio relacionado en un archivo de vídeo local.', 'de': 'Zeichnet ein ausgewähltes App-Fenster und zugehöriges Audio in einer lokalen Videodatei auf.', 'fr': 'Enregistre la fenêtre d’une app sélectionnée et le son associé dans un fichier vidéo local.' }
  },
  foot: {
    links: [
      { href: 'index.html', label: { 'en': 'Home', 'ko': '홈', 'ja': 'ホーム', 'zh-Hans': '首页', 'zh-Hant': '首頁', 'es': 'Inicio', 'de': 'Start', 'fr': 'Accueil' } },
      { href: 'support.html', label: { 'en': 'Support', 'ko': '지원', 'ja': 'サポート', 'zh-Hans': '支持', 'zh-Hant': '支援', 'es': 'Soporte', 'de': 'Support', 'fr': 'Assistance' } },
      { href: 'privacy.html', label: { 'en': 'Privacy Policy', 'ko': '개인정보 처리방침', 'ja': 'プライバシーポリシー', 'zh-Hans': '隐私政策', 'zh-Hant': '隱私權政策', 'es': 'Política de privacidad', 'de': 'Datenschutzerklärung', 'fr': 'Politique de confidentialité' } },
      { href: 'https://github.com/Facta-Leopard/LatchCast/issues', label: { 'en': 'Contact (GitHub Issues)', 'ko': '문의 (GitHub Issues)', 'ja': 'お問い合わせ（GitHub Issues）', 'zh-Hans': '联系（GitHub Issues）', 'zh-Hant': '聯絡（GitHub Issues）', 'es': 'Contacto (GitHub Issues)', 'de': 'Kontakt (GitHub Issues)', 'fr': 'Contact (GitHub Issues)' } },
      { href: 'https://github.com/Facta-Leopard/LatchCast', label: { 'en': 'GitHub', 'ko': 'GitHub', 'ja': 'GitHub', 'zh-Hans': 'GitHub', 'zh-Hant': 'GitHub', 'es': 'GitHub', 'de': 'GitHub', 'fr': 'GitHub' } }
    ],
    notes: [{ 'en': 'Apple, the Apple logo, Mac, macOS, and App Store are trademarks of Apple Inc., registered in the U.S. and other countries.', 'ko': 'Apple, Apple 로고, Mac, macOS, App Store는 미국 및 기타 국가에 등록된 Apple Inc.의 상표입니다.', 'ja': 'Apple、Apple のロゴ、Mac、macOS、App Store は、米国およびその他の国で登録された Apple Inc. の商標です。', 'zh-Hans': 'Apple、Apple 标志、Mac、macOS 和 App Store 是 Apple Inc. 在美国及其他国家和地区注册的商标。', 'zh-Hant': 'Apple、Apple 標誌、Mac、macOS 與 App Store 是 Apple Inc. 在美國及其他國家和地區註冊的商標。', 'es': 'Apple, el logotipo de Apple, Mac, macOS y App Store son marcas comerciales de Apple Inc., registradas en EE. UU. y otros países.', 'de': 'Apple, das Apple Logo, Mac, macOS und App Store sind Marken der Apple Inc., die in den USA und weiteren Ländern eingetragen sind.', 'fr': 'Apple, le logo Apple, Mac, macOS et App Store sont des marques d’Apple Inc., déposées aux États-Unis et dans d’autres pays.' }],
    copy: '© 2026 LatchCast. All rights reserved. Maintained by Facta-Leopard.'
  }
};
