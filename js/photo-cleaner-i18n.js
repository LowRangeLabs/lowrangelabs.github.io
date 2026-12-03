const PHOTO_CLEANER_I18N = {
  "ro": {
    "pc.eyebrow": "EXIF & Metadata Cleaner",
    "pc.title": "Photo Location & Data Remover",
    "pc.subtitle": "Distribuie fotografiile. Alege ce detalii păstrezi. Elimină locația și alte metadate ascunse, direct pe dispozitiv. Creează copii curate, fără să modifici originalele.",
    "pc.platforms": "În curând pentru iOS și Android",
    "pc.eyebrow2": "Verifică. Alege. Distribuie.",
    "pc.point1.title": "Alege ce păstrezi",
    "pc.point1.text": "Verifică informațiile atașate fotografiilor. Elimină metadatele EXIF, GPS, IPTC și XMP, cu control selectiv asupra a 13 câmpuri.",
    "pc.point2.title": "Până la 20 de fotografii",
    "pc.point2.text": "Procesează până la 20 de fotografii simultan. Aplicația creează copii curate și lasă originalele nemodificate.",
    "pc.point3.title": "Totul rămâne pe dispozitiv",
    "pc.point3.text": "Funcționează offline, fără cont, reclame sau analytics. Fotografiile nu sunt încărcate pe serverele noastre și nu există un backend de procesare.",
    "pc.specs.title": "Formate și compatibilitate",
    "pc.specs.platforms.title": "Pe telefonul tău",
    "pc.specs.platforms.text": "Android 10+ și iOS 17+. Interfața aplicației este în engleză.",
    "pc.specs.formats.title": "Fișiere acceptate",
    "pc.specs.formats.text": "JPEG, PNG, WebP și HEIC/HEIF compatibile cu dispozitivul. Maximum 24 MP și 48 MiB per fotografie.",
    "pc.specs.export.title": "Export cu confirmare",
    "pc.specs.export.text": "Fișierele JPEG și PNG eligibile sunt exportate fără recomprimare. Celelalte necesită conversie în PNG sRGB, doar după confirmarea ta.",
    "pc.cta.title": "O singură achiziție. Toate funcțiile.",
    "pc.cta.text": "Plătești o singură dată, la descărcare. Toate funcțiile sunt incluse.",
    "pc.footer.terms": "Termeni și condiții",
    "pc.footer.privacy": "Politica de confidențialitate",
    "pc.footer.contact": "Contact"
  },
  "en": {
    "pc.eyebrow": "EXIF & Metadata Cleaner",
    "pc.title": "Photo Location & Data Remover",
    "pc.subtitle": "Share your photos. Choose which details stay. Remove location and other hidden metadata, right on your device. Create clean copies without changing your originals.",
    "pc.platforms": "Coming soon for iOS and Android",
    "pc.eyebrow2": "Review. Choose. Share.",
    "pc.point1.title": "Choose what stays",
    "pc.point1.text": "Inspect the information attached to your photos. Remove EXIF, GPS, IPTC and XMP metadata, with selective control over 13 fields.",
    "pc.point2.title": "Up to 20 photos at once",
    "pc.point2.text": "Process up to 20 photos in a batch. The app creates clean copies and leaves your originals unchanged.",
    "pc.point3.title": "On your device",
    "pc.point3.text": "Works offline, without an account, ads or analytics. Photos are not uploaded to our servers and there is no processing backend.",
    "pc.specs.title": "Formats and compatibility",
    "pc.specs.platforms.title": "On your phone",
    "pc.specs.platforms.text": "Android 10+ and iOS 17+. The app interface is in English.",
    "pc.specs.formats.title": "Supported files",
    "pc.specs.formats.text": "JPEG, PNG, WebP and device-compatible HEIC/HEIF. Up to 24 MP and 48 MiB per photo.",
    "pc.specs.export.title": "Confirm before converting",
    "pc.specs.export.text": "Eligible JPEG and PNG files export without recompression. Other files require conversion to sRGB PNG, only after your confirmation.",
    "pc.cta.title": "One purchase. Every feature.",
    "pc.cta.text": "Pay once when you download. All features are included.",
    "pc.footer.terms": "Terms and Conditions",
    "pc.footer.privacy": "Privacy Policy",
    "pc.footer.contact": "Contact"
  }
};

// Register before the shared DOMContentLoaded handler applies the saved language.
for (const lang of ["ro", "en"]) {
  Object.assign(LRL_I18N[lang], PHOTO_CLEANER_I18N[lang], {
    "meta.title": "Photo Location & Data Remover — LowRange Labs"
  });
}
