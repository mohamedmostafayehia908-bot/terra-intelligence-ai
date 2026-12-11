// Localization helper utilities for dates, default location names, and backend API error messages.

const API_MESSAGE_MAP: Record<string, Record<string, string>> = {
  'Email already registered': {
    en: 'Email already registered',
    ar: 'البريد الإلكتروني مسجل بالفعل',
    fr: 'Adresse e-mail déjà enregistrée',
    es: 'El correo electrónico ya está registrado',
    de: 'E-Mail-Adresse ist bereits registriert',
    tr: 'E-posta adresi zaten kayıtlı',
    pt: 'E-mail já cadastrado',
    zh: '该邮箱已被注册',
    ru: 'Этот адрес электронной почты уже зарегистрирован',
  },
  'Username already taken': {
    en: 'Username already taken',
    ar: 'اسم المستخدم مستخدم بالفعل',
    fr: 'Nom d’utilisateur déjà utilisé',
    es: 'El nombre de usuario ya está en uso',
    de: 'Benutzername ist bereits vergeben',
    tr: 'Kullanıcı adı zaten alınmış',
    pt: 'Nome de usuário já em uso',
    zh: '该用户名已被占用',
    ru: 'Это имя пользователя уже занято',
  },
  'Invalid email/username or password': {
    en: 'Invalid email/username or password',
    ar: 'البريد الإلكتروني أو اسم المستخدم أو كلمة المرور غير صحيحة',
    fr: 'E-mail/nom d’utilisateur ou mot de passe invalide',
    es: 'Correo/usuario o contraseña no válidos',
    de: 'Ungültige(r) E-Mail/Benutzername oder Passwort',
    tr: 'Geçersiz e-posta/kullanıcı adı veya şifre',
    pt: 'E-mail/usuário ou senha inválidos',
    zh: '邮箱/用户名或密码无效',
    ru: 'Неверный адрес электронной почты, имя пользователя или пароль',
  },
  'Invalid refresh token': {
    en: 'Invalid refresh token',
    ar: 'رمز التحديث غير صالح',
    fr: 'Jeton de rafraîchissement invalide',
    es: 'Token de actualización no válido',
    de: 'Ungültiges Aktualisierungstoken',
    tr: 'Geçersiz yenileme belirteci',
    pt: 'Token de atualização inválido',
    zh: '无效的刷新令牌',
    ru: 'Недействительный токен обновления',
  },
  'User account inactive or not found': {
    en: 'User account inactive or not found',
    ar: 'حساب المستخدم غير نشط أو غير موجود',
    fr: 'Compte utilisateur inactif ou introuvable',
    es: 'Cuenta de usuario inactiva o no encontrada',
    de: 'Benutzerkonto inaktiv oder nicht gefunden',
    tr: 'Kullanıcı hesabı etkin değil veya bulunamadı',
    pt: 'Conta de usuário inativa ou não encontrada',
    zh: '用户账户未激活或不存在',
    ru: 'Учётная запись неактивна или не найдена',
  },
  'Invalid or expired reset token': {
    en: 'Invalid or expired reset token',
    ar: 'رمز إعادة التعيين غير صالح أو منتهي الصلاحية',
    fr: 'Jeton de réinitialisation invalide ou expiré',
    es: 'Token de restablecimiento no válido o caducado',
    de: 'Ungültiges oder abgelaufenes Zurücksetzungstoken',
    tr: 'Geçersiz veya süresi dolmuş sıfırlama belirteci',
    pt: 'Token de redefinição inválido ou expirado',
    zh: '重置令牌无效或已过期',
    ru: 'Недействительный или просроченный токен сброса',
  },
  'Malformed reset token': {
    en: 'Malformed reset token',
    ar: 'رمز إعادة التعيين غير سليم',
    fr: 'Jeton de réinitialisation mal formé',
    es: 'Token de restablecimiento mal formado',
    de: 'Fehlerhaftes Zurücksetzungstoken',
    tr: 'Hatalı biçimlendirilmiş sıfırlama belirteci',
    pt: 'Token de redefinição malformado',
    zh: '重置令牌格式错误',
    ru: 'Некорректный формат токена сброса',
  },
  'User account not found': {
    en: 'User account not found',
    ar: 'حساب المستخدم غير موجود',
    fr: 'Compte utilisateur introuvable',
    es: 'Cuenta de usuario no encontrada',
    de: 'Benutzerkonto nicht gefunden',
    tr: 'Kullanıcı hesabı bulunamadı',
    pt: 'Conta de usuário não encontrada',
    zh: '未找到用户账户',
    ru: 'Учётная запись пользователя не найдена',
  },
  'Invalid or expired verification token': {
    en: 'Invalid or expired verification token',
    ar: 'رمز التحقق غير صالح أو منتهي الصلاحية',
    fr: 'Jeton de vérification invalide ou expiré',
    es: 'Token de verificación no válido o caducado',
    de: 'Ungültiges oder abgelaufenes Bestätigungstoken',
    tr: 'Geçersiz veya süresi dolmuş doğrulama belirteci',
    pt: 'Token de verificação inválido ou expirado',
    zh: '验证令牌无效或已过期',
    ru: 'Недействительный или просроченный токен подтверждения',
  },
  'Malformed verification token': {
    en: 'Malformed verification token',
    ar: 'رمز التحقق غير سليم',
    fr: 'Jeton de vérification mal formé',
    es: 'Token de verificación mal formado',
    de: 'Fehlerhaftes Bestätigungstoken',
    tr: 'Hatalı biçimlendirilmiş doğrulama belirteci',
    pt: 'Token de verificação malformado',
    zh: '验证令牌格式错误',
    ru: 'Некорректный формат токена подтверждения',
  },
  'User not found': {
    en: 'User not found',
    ar: 'المستخدم غير موجود',
    fr: 'Utilisateur introuvable',
    es: 'Usuario no encontrado',
    de: 'Benutzer nicht gefunden',
    tr: 'Kullanıcı bulunamadı',
    pt: 'Usuário não encontrado',
    zh: '未找到用户',
    ru: 'Пользователь не найден',
  },
  'Message cannot be empty': {
    en: 'Message cannot be empty',
    ar: 'لا يمكن أن تكون الرسالة فارغة',
    fr: 'Le message ne peut pas être vide',
    es: 'El mensaje no puede estar vacío',
    de: 'Die Nachricht darf nicht leer sein',
    tr: 'Mesaj boş olamaz',
    pt: 'A mensagem não pode estar vazia',
    zh: '消息不能为空',
    ru: 'Сообщение не может быть пустым',
  },
  'Message exceeds maximum 8000 character limit': {
    en: 'Message exceeds maximum 8000 character limit',
    ar: 'تتجاوز الرسالة الحد الأقصى البالغ 8000 حرف',
    fr: 'Le message dépasse la limite maximale de 8000 caractères',
    es: 'El mensaje supera el límite máximo de 8000 caracteres',
    de: 'Die Nachricht überschreitet das Limit von 8000 Zeichen',
    tr: 'Mesaj maksimum 8000 karakter sınırını aşıyor',
    pt: 'A mensagem excede o limite máximo de 8000 caracteres',
    zh: '消息超过 8000 个字符的最大限制',
    ru: 'Сообщение превышает максимальный лимит в 8000 символов',
  },
  'Conversation not found': {
    en: 'Conversation not found',
    ar: 'المحادثة غير موجودة',
    fr: 'Conversation introuvable',
    es: 'Conversación no encontrada',
    de: 'Unterhaltung nicht gefunden',
    tr: 'Sohbet bulunamadı',
    pt: 'Conversa não encontrada',
    zh: '未找到对话',
    ru: 'Диалог не найден',
  },
};

const DEFAULT_DEMO_SITE_LABELS: Record<string, string> = {
  en: 'Cairo, Egypt (Default Demo Site)',
  ar: 'القاهرة، مصر (موقع تجريبي افتراضي)',
  fr: 'Le Caire, Égypte (Site démo par défaut)',
  es: 'El Cairo, Egipto (Sitio de demostración)',
  de: 'Kairo, Ägypten (Standard-Demostandort)',
  tr: 'Kahire, Mısır (Varsayılan Demo Alanı)',
  pt: 'Cairo, Egito (Local de Demonstração Padrão)',
  zh: '埃及开罗（默认演示站点）',
  ru: 'Каир, Египет (демо-площадка по умолчанию)',
};

export function getLocalizedLocationName(
  displayName: string | undefined | null,
  language: string,
  fallback: string = ''
): string {
  if (!displayName) return fallback;
  if (displayName === 'Cairo, Egypt (Default Demo Site)') {
    return DEFAULT_DEMO_SITE_LABELS[language] || DEFAULT_DEMO_SITE_LABELS.en;
  }
  return displayName;
}

export function getLocalizedMonth(monthIndex: number, language: string): string {
  try {
    const localeMap: Record<string, string> = {
      en: 'en-US',
      ar: 'ar-EG',
      fr: 'fr-FR',
      es: 'es-ES',
      de: 'de-DE',
      tr: 'tr-TR',
      pt: 'pt-PT',
      zh: 'zh-CN',
      ru: 'ru-RU',
    };
    return new Intl.DateTimeFormat(localeMap[language] || 'en-US', {
      month: 'short',
    }).format(new Date(2024, monthIndex, 1));
  } catch {
    const fallback = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];
    return fallback[monthIndex] || '';
  }
}

export function translateApiError(
  err: any,
  fallback: string,
  language: string
): string {
  const detail = err?.response?.data?.detail;
  if (typeof detail === 'string' && detail.trim()) {
    const mapped = API_MESSAGE_MAP[detail.trim()];
    if (mapped) {
      return mapped[language] || mapped.en;
    }
    // If the language is English, we can return the detail; otherwise prefer the localized fallback
    // so raw English backend errors never leak into non-English UIs.
    return language === 'en' ? detail : fallback;
  }
  return fallback;
}
