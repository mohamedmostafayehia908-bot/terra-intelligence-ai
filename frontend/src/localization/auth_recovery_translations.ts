export interface AuthRecoveryStrings {
  forgot: {
    title: string;
    subtitle: string;
    processedTitle: string;
    devHint: string;
    proceedBtn: string;
    backToSignIn: string;
    emailLabel: string;
    sendingBtn: string;
    sendBtn: string;
    dispatchedToast: string;
  };
  reset: {
    title: string;
    subtitle: string;
    successTitle: string;
    successDesc: string;
    proceedSignIn: string;
    tokenLabel: string;
    newPasswordLabel: string;
    confirmPasswordLabel: string;
    savingBtn: string;
    updateBtn: string;
    updatedToast: string;
    minLenErr: string;
    mismatchErr: string;
    reqMinLen: string;
    reqOneNum: string;
    reqMatch: string;
  };
  verify: {
    title: string;
    subtitle: string;
    successTitle: string;
    successDesc: string;
    proceedDashboard: string;
    tokenLabel: string;
    verifyingBtn: string;
    confirmBtn: string;
    resendBtn: string;
    returnSignIn: string;
    verifiedToast: string;
    newLinkToast: string;
  };
}

export const AUTH_RECOVERY_TRANSLATIONS: Record<string, AuthRecoveryStrings> = {
  en: {
    forgot: {
      title: 'Reset Your Password',
      subtitle: 'Enter your registered email address and we will provide a secure recovery link.',
      processedTitle: 'Reset Request Processed',
      devHint: 'Development Environment: You can proceed directly with the generated reset token:',
      proceedBtn: 'Proceed to Reset Password',
      backToSignIn: 'Back to Sign In',
      emailLabel: 'Registered Email Address',
      sendingBtn: 'Sending Link...',
      sendBtn: 'Send Reset Link',
      dispatchedToast: 'Instructions dispatched to your email address',
    },
    reset: {
      title: 'Set New Password',
      subtitle: 'Choose a strong password to protect your analytical projects and models.',
      successTitle: 'Password Successfully Reset',
      successDesc: 'You can now sign in using your new credentials.',
      proceedSignIn: 'Proceed to Sign In',
      tokenLabel: 'Reset Token',
      newPasswordLabel: 'New Password',
      confirmPasswordLabel: 'Confirm New Password',
      savingBtn: 'Saving Password...',
      updateBtn: 'Update Password',
      updatedToast: 'Password updated successfully!',
      minLenErr: 'Password must be at least 8 characters long',
      mismatchErr: 'Passwords do not match',
      reqMinLen: 'At least 8 characters',
      reqOneNum: 'Contains at least one number',
      reqMatch: 'Passwords match',
    },
    verify: {
      title: 'Verify Email Address',
      subtitle: 'Confirm your identity to enable full access to AI planning and satellite layers.',
      successTitle: 'Account Successfully Verified',
      successDesc: 'Your email has been confirmed. All scientific datasets and export tools are now unlocked.',
      proceedDashboard: 'Proceed to Dashboard',
      tokenLabel: 'Verification Token',
      verifyingBtn: 'Verifying...',
      confirmBtn: 'Confirm Verification',
      resendBtn: 'Generate New Verification Link',
      returnSignIn: 'Return to Sign In',
      verifiedToast: 'Email address verified successfully!',
      newLinkToast: 'New verification link generated!',
    },
  },
  ar: {
    forgot: {
      title: 'استعادة كلمة المرور',
      subtitle: 'أدخل بريدك الإلكتروني المسجل وسنرسل لك رابطًا آمنًا لإعادة تعيين كلمة المرور.',
      processedTitle: 'تم تجهيز رابط الاستعادة',
      devHint: 'بيئة التطوير: يمكنك المتابعة مباشرة باستخدام رمز الاستعادة المُنشأ:',
      proceedBtn: 'إعادة تعيين كلمة المرور الآن',
      backToSignIn: 'العودة لتسجيل الدخول',
      emailLabel: 'البريد الإلكتروني المسجل',
      sendingBtn: 'جارٍ الإرسال...',
      sendBtn: 'إرسال رابط الاستعادة',
      dispatchedToast: 'تم إرسال التعليمات إلى بريدك الإلكتروني',
    },
    reset: {
      title: 'إنشاء كلمة مرور جديدة',
      subtitle: 'يرجى اختيار كلمة مرور قوية لحماية حسابك ومشاريعك التحليلية.',
      successTitle: 'تم تحديث كلمة المرور بنجاح',
      successDesc: 'يمكنك الآن تسجيل الدخول باستخدام بيانات الاعتماد الجديدة.',
      proceedSignIn: 'الانتقال لتسجيل الدخول',
      tokenLabel: 'رمز الاستعادة (Token)',
      newPasswordLabel: 'كلمة المرور الجديدة',
      confirmPasswordLabel: 'تأكيد كلمة المرور الجديدة',
      savingBtn: 'جارٍ الحفظ...',
      updateBtn: 'تحديث كلمة المرور',
      updatedToast: 'تم تحديث كلمة المرور بنجاح!',
      minLenErr: 'يجب ألا تقل كلمة المرور عن 8 أحرف',
      mismatchErr: 'كلمات المرور غير متطابقة',
      reqMinLen: '8 أحرف على الأقل',
      reqOneNum: 'يتضمن رقمًا واحدًا على الأقل',
      reqMatch: 'كلمات المرور متطابقة',
    },
    verify: {
      title: 'تأكيد البريد الإلكتروني',
      subtitle: 'أكد هويتك لتفعيل الوصول الكامل للتخطيط الذكي وطبقات الأقمار الصناعية.',
      successTitle: 'تم التحقق من الحساب بنجاح',
      successDesc: 'تم تأكيد بريدك الإلكتروني. جميع البيانات العلمية وأدوات التصدير متاحة الآن.',
      proceedDashboard: 'الانتقال إلى لوحة التحكم',
      tokenLabel: 'رمز التحقق (Token)',
      verifyingBtn: 'جارٍ التحقق...',
      confirmBtn: 'تأكيد الحساب',
      resendBtn: 'إنشاء رابط تحقق جديد',
      returnSignIn: 'العودة لتسجيل الدخول',
      verifiedToast: 'تم تأكيد البريد الإلكتروني بنجاح!',
      newLinkToast: 'تم إنشاء رابط تحقق جديد!',
    },
  },
  fr: {
    forgot: {
      title: 'Réinitialiser votre mot de passe',
      subtitle: 'Saisissez votre adresse e-mail enregistrée pour recevoir un lien de récupération sécurisé.',
      processedTitle: 'Demande de réinitialisation traitée',
      devHint: 'Environnement de développement : vous pouvez continuer directement avec le jeton généré :',
      proceedBtn: 'Réinitialiser le mot de passe',
      backToSignIn: 'Retour à la connexion',
      emailLabel: 'Adresse e-mail enregistrée',
      sendingBtn: 'Envoi du lien...',
      sendBtn: 'Envoyer le lien de réinitialisation',
      dispatchedToast: 'Instructions envoyées à votre adresse e-mail',
    },
    reset: {
      title: 'Définir un nouveau mot de passe',
      subtitle: 'Choisissez un mot de passe fort pour protéger vos projets et modèles analytiques.',
      successTitle: 'Mot de passe réinitialisé avec succès',
      successDesc: 'Vous pouvez maintenant vous connecter avec vos nouveaux identifiants.',
      proceedSignIn: 'Aller à la connexion',
      tokenLabel: 'Jeton de réinitialisation',
      newPasswordLabel: 'Nouveau mot de passe',
      confirmPasswordLabel: 'Confirmer le nouveau mot de passe',
      savingBtn: 'Enregistrement...',
      updateBtn: 'Mettre à jour le mot de passe',
      updatedToast: 'Mot de passe mis à jour avec succès !',
      minLenErr: 'Le mot de passe doit contenir au moins 8 caractères',
      mismatchErr: 'Les mots de passe ne correspondent pas',
      reqMinLen: 'Au moins 8 caractères',
      reqOneNum: 'Contient au moins un chiffre',
      reqMatch: 'Les mots de passe correspondent',
    },
    verify: {
      title: 'Vérifier l’adresse e-mail',
      subtitle: 'Confirmez votre identité pour accéder pleinement à la planification IA et aux couches satellites.',
      successTitle: 'Compte vérifié avec succès',
      successDesc: 'Votre e-mail a été confirmé. Tous les jeux de données et outils d’exportation sont débloqués.',
      proceedDashboard: 'Accéder au tableau de bord',
      tokenLabel: 'Jeton de vérification',
      verifyingBtn: 'Vérification...',
      confirmBtn: 'Confirmer la vérification',
      resendBtn: 'Générer un nouveau lien de vérification',
      returnSignIn: 'Retour à la connexion',
      verifiedToast: 'Adresse e-mail vérifiée avec succès !',
      newLinkToast: 'Nouveau lien de vérification généré !',
    },
  },
  es: {
    forgot: {
      title: 'Restablecer contraseña',
      subtitle: 'Ingresa tu correo electrónico registrado y te enviaremos un enlace seguro de recuperación.',
      processedTitle: 'Solicitud procesada',
      devHint: 'Entorno de desarrollo: puedes continuar directamente con el token generado:',
      proceedBtn: 'Ir a restablecer contraseña',
      backToSignIn: 'Volver a iniciar sesión',
      emailLabel: 'Correo electrónico registrado',
      sendingBtn: 'Enviando enlace...',
      sendBtn: 'Enviar enlace de restablecimiento',
      dispatchedToast: 'Instrucciones enviadas a tu correo electrónico',
    },
    reset: {
      title: 'Establecer nueva contraseña',
      subtitle: 'Elige una contraseña segura para proteger tus proyectos y modelos analíticos.',
      successTitle: 'Contraseña restablecida con éxito',
      successDesc: 'Ya puedes iniciar sesión con tus nuevas credenciales.',
      proceedSignIn: 'Ir a iniciar sesión',
      tokenLabel: 'Token de restablecimiento',
      newPasswordLabel: 'Nueva contraseña',
      confirmPasswordLabel: 'Confirmar nueva contraseña',
      savingBtn: 'Guardando...',
      updateBtn: 'Actualizar contraseña',
      updatedToast: '¡Contraseña actualizada con éxito!',
      minLenErr: 'La contraseña debe tener al menos 8 caracteres',
      mismatchErr: 'Las contraseñas no coinciden',
      reqMinLen: 'Al menos 8 caracteres',
      reqOneNum: 'Contiene al menos un número',
      reqMatch: 'Las contraseñas coinciden',
    },
    verify: {
      title: 'Verificar correo electrónico',
      subtitle: 'Confirma tu identidad para habilitar el acceso completo a la planificación IA y capas satelitales.',
      successTitle: 'Cuenta verificada con éxito',
      successDesc: 'Tu correo ha sido confirmado. Todos los datos científicos y herramientas de exportación están disponibles.',
      proceedDashboard: 'Ir al panel de control',
      tokenLabel: 'Token de verificación',
      verifyingBtn: 'Verificando...',
      confirmBtn: 'Confirmar verificación',
      resendBtn: 'Generar nuevo enlace de verificación',
      returnSignIn: 'Volver a iniciar sesión',
      verifiedToast: '¡Correo electrónico verificado con éxito!',
      newLinkToast: '¡Nuevo enlace de verificación generado!',
    },
  },
  de: {
    forgot: {
      title: 'Passwort zurücksetzen',
      subtitle: 'Geben Sie Ihre registrierte E-Mail-Adresse ein, um einen sicheren Wiederherstellungslink zu erhalten.',
      processedTitle: 'Anfrage bearbeitet',
      devHint: 'Entwicklungsumgebung: Sie können direkt mit dem generierten Token fortfahren:',
      proceedBtn: 'Jetzt Passwort zurücksetzen',
      backToSignIn: 'Zurück zur Anmeldung',
      emailLabel: 'Registrierte E-Mail-Adresse',
      sendingBtn: 'Link wird gesendet...',
      sendBtn: 'Reset-Link senden',
      dispatchedToast: 'Anweisungen wurden an Ihre E-Mail-Adresse gesendet',
    },
    reset: {
      title: 'Neues Passwort festlegen',
      subtitle: 'Wählen Sie ein starkes Passwort zum Schutz Ihrer Analyseprojekte und Modelle.',
      successTitle: 'Passwort erfolgreich zurückgesetzt',
      successDesc: 'Sie können sich jetzt mit Ihren neuen Zugangsdaten anmelden.',
      proceedSignIn: 'Zur Anmeldung',
      tokenLabel: 'Reset-Token',
      newPasswordLabel: 'Neues Passwort',
      confirmPasswordLabel: 'Neues Passwort bestätigen',
      savingBtn: 'Wird gespeichert...',
      updateBtn: 'Passwort aktualisieren',
      updatedToast: 'Passwort erfolgreich aktualisiert!',
      minLenErr: 'Das Passwort muss mindestens 8 Zeichen lang sein',
      mismatchErr: 'Passwörter stimmen nicht überein',
      reqMinLen: 'Mindestens 8 Zeichen',
      reqOneNum: 'Enthält mindestens eine Zahl',
      reqMatch: 'Passwörter stimmen überein',
    },
    verify: {
      title: 'E-Mail-Adresse bestätigen',
      subtitle: 'Bestätigen Sie Ihre Identität für vollen Zugriff auf KI-Planung und Satellitendaten.',
      successTitle: 'Konto erfolgreich bestätigt',
      successDesc: 'Ihre E-Mail wurde bestätigt. Alle wissenschaftlichen Datensätze und Exportfunktionen sind freigeschaltet.',
      proceedDashboard: 'Zum Dashboard',
      tokenLabel: 'Bestätigungs-Token',
      verifyingBtn: 'Wird überprüft...',
      confirmBtn: 'Bestätigung abschließen',
      resendBtn: 'Neuen Bestätigungslink erstellen',
      returnSignIn: 'Zurück zur Anmeldung',
      verifiedToast: 'E-Mail-Adresse erfolgreich bestätigt!',
      newLinkToast: 'Neuer Bestätigungslink erstellt!',
    },
  },
  tr: {
    forgot: {
      title: 'Şifrenizi Sıfırlayın',
      subtitle: 'Kayıtlı e-posta adresinizi girin, size güvenli bir kurtarma bağlantısı sağlayalım.',
      processedTitle: 'Sıfırlama Talebi İşlendi',
      devHint: 'Geliştirme Ortamı: Oluşturulan sıfırlama belirteci ile doğrudan devam edebilirsiniz:',
      proceedBtn: 'Şifre Sıfırlamaya Devam Et',
      backToSignIn: 'Girişe Dön',
      emailLabel: 'Kayıtlı E-posta Adresi',
      sendingBtn: 'Bağlantı Gönderiliyor...',
      sendBtn: 'Sıfırlama Bağlantısı Gönder',
      dispatchedToast: 'Talimatlar e-posta adresinize gönderildi',
    },
    reset: {
      title: 'Yeni Şifre Belirle',
      subtitle: 'Analitik projelerinizi ve modellerinizi korumak için güçlü bir şifre seçin.',
      successTitle: 'Şifre Başarıyla Sıfırlandı',
      successDesc: 'Artık yeni kimlik bilgilerinizle giriş yapabilirsiniz.',
      proceedSignIn: 'Giriş Yapmaya Devam Et',
      tokenLabel: 'Sıfırlama Belirteci',
      newPasswordLabel: 'Yeni Şifre',
      confirmPasswordLabel: 'Yeni Şifreyi Onayla',
      savingBtn: 'Şifre Kaydediliyor...',
      updateBtn: 'Şifreyi Güncelle',
      updatedToast: 'Şifre başarıyla güncellendi!',
      minLenErr: 'Şifre en az 8 karakter olmalıdır',
      mismatchErr: 'Şifreler eşleşmiyor',
      reqMinLen: 'En az 8 karakter',
      reqOneNum: 'En az bir rakam içerir',
      reqMatch: 'Şifreler eşleşiyor',
    },
    verify: {
      title: 'E-posta Adresini Doğrula',
      subtitle: 'Yapay zeka planlama ve uydu katmanlarına tam erişim için kimliğinizi doğrulayın.',
      successTitle: 'Hesap Başarıyla Doğrulandı',
      successDesc: 'E-postanız onaylandı. Tüm bilimsel veri setleri ve dışa aktarma araçları artık açık.',
      proceedDashboard: 'Kontrol Paneline Git',
      tokenLabel: 'Doğrulama Belirteci',
      verifyingBtn: 'Doğrulanıyor...',
      confirmBtn: 'Doğrulamayı Onayla',
      resendBtn: 'Yeni Doğrulama Bağlantısı Oluştur',
      returnSignIn: 'Girişe Dön',
      verifiedToast: 'E-posta adresi başarıyla doğrulandı!',
      newLinkToast: 'Yeni doğrulama bağlantısı oluşturuldu!',
    },
  },
  pt: {
    forgot: {
      title: 'Redefinir sua senha',
      subtitle: 'Digite seu e-mail cadastrado e forneceremos um link seguro de recuperação.',
      processedTitle: 'Solicitação processada',
      devHint: 'Ambiente de desenvolvimento: você pode prosseguir diretamente com o token gerado:',
      proceedBtn: 'Prosseguir para redefinir senha',
      backToSignIn: 'Voltar para o login',
      emailLabel: 'E-mail cadastrado',
      sendingBtn: 'Enviando link...',
      sendBtn: 'Enviar link de redefinição',
      dispatchedToast: 'Instruções enviadas para o seu e-mail',
    },
    reset: {
      title: 'Definir nova senha',
      subtitle: 'Escolha uma senha forte para proteger seus projetos e modelos analíticos.',
      successTitle: 'Senha redefinida com sucesso',
      successDesc: 'Agora você pode entrar usando suas novas credenciais.',
      proceedSignIn: 'Ir para o login',
      tokenLabel: 'Token de redefinição',
      newPasswordLabel: 'Nova senha',
      confirmPasswordLabel: 'Confirmar nova senha',
      savingBtn: 'Salvando senha...',
      updateBtn: 'Atualizar senha',
      updatedToast: 'Senha atualizada com sucesso!',
      minLenErr: 'A senha deve ter pelo menos 8 caracteres',
      mismatchErr: 'As senhas não coincidem',
      reqMinLen: 'Pelo menos 8 caracteres',
      reqOneNum: 'Contém pelo menos um número',
      reqMatch: 'As senhas coincidem',
    },
    verify: {
      title: 'Verificar endereço de e-mail',
      subtitle: 'Confirme sua identidade para habilitar acesso total ao planejamento por IA e camadas de satélite.',
      successTitle: 'Conta verificada com sucesso',
      successDesc: 'Seu e-mail foi confirmado. Todos os conjuntos de dados científicos e ferramentas de exportação estão liberados.',
      proceedDashboard: 'Ir para o painel',
      tokenLabel: 'Token de verificação',
      verifyingBtn: 'Verificando...',
      confirmBtn: 'Confirmar verificação',
      resendBtn: 'Gerar novo link de verificação',
      returnSignIn: 'Voltar para o login',
      verifiedToast: 'E-mail verificado com sucesso!',
      newLinkToast: 'Novo link de verificação gerado!',
    },
  },
  zh: {
    forgot: {
      title: '重置密码',
      subtitle: '请输入您注册的电子邮箱，我们将为您提供安全的密码恢复链接。',
      processedTitle: '重置请求已处理',
      devHint: '开发环境：您可以直接使用生成的重置令牌继续操作：',
      proceedBtn: '立即重置密码',
      backToSignIn: '返回登录',
      emailLabel: '注册电子邮箱',
      sendingBtn: '正在发送链接...',
      sendBtn: '发送重置链接',
      dispatchedToast: '重置说明已发送至您的邮箱',
    },
    reset: {
      title: '设置新密码',
      subtitle: '请选择一个高强度密码，以保护您的分析项目和模型数据。',
      successTitle: '密码重置成功',
      successDesc: '您现在可以使用新凭据登录系统。',
      proceedSignIn: '前往登录',
      tokenLabel: '重置令牌',
      newPasswordLabel: '新密码',
      confirmPasswordLabel: '确认新密码',
      savingBtn: '正在保存密码...',
      updateBtn: '更新密码',
      updatedToast: '密码更新成功！',
      minLenErr: '密码长度至少为 8 个字符',
      mismatchErr: '两次输入的密码不一致',
      reqMinLen: '至少 8 个字符',
      reqOneNum: '至少包含一个数字',
      reqMatch: '两次密码一致',
    },
    verify: {
      title: '验证电子邮箱',
      subtitle: '确认您的身份以启用 AI 规划与卫星图层的完整访问权限。',
      successTitle: '账户验证成功',
      successDesc: '您的邮箱已确认，所有科学数据集与导出工具现已解锁。',
      proceedDashboard: '前往仪表盘',
      tokenLabel: '验证令牌',
      verifyingBtn: '正在验证...',
      confirmBtn: '确认验证',
      resendBtn: '生成新的验证链接',
      returnSignIn: '返回登录',
      verifiedToast: '电子邮箱验证成功！',
      newLinkToast: '已生成新的验证链接！',
    },
  },
  ru: {
      "forgot": {
          "title": "Сброс пароля",
          "subtitle": "Введите зарегистрированный адрес электронной почты, и мы отправим вам безопасную ссылку для восстановления.",
          "processedTitle": "Запрос на сброс обработан",
          "devHint": "Среда разработки: вы можете продолжить работу с сгенерированным токеном сброса:",
          "proceedBtn": "Перейти к сбросу пароля",
          "backToSignIn": "Вернуться к входу",
          "emailLabel": "Зарегистрированный адрес электронной почты",
          "sendingBtn": "Отправка ссылки...",
          "sendBtn": "Отправить ссылку для сброса",
          "dispatchedToast": "Инструкции отправлены на ваш адрес электронной почты"
      },
      "reset": {
          "title": "Установка нового пароля",
          "subtitle": "Выберите надежный пароль для защиты ваших аналитических проектов и моделей.",
          "successTitle": "Пароль успешно сброшен",
          "successDesc": "Теперь вы можете войти, используя новые учетные данные.",
          "proceedSignIn": "Перейти ко входу",
          "tokenLabel": "Токен сброса",
          "newPasswordLabel": "Новый пароль",
          "confirmPasswordLabel": "Подтвердите новый пароль",
          "savingBtn": "Сохранение пароля...",
          "updateBtn": "Обновить пароль",
          "updatedToast": "Пароль успешно обновлен!",
          "minLenErr": "Пароль должен содержать не менее 8 символов",
          "mismatchErr": "Пароли не совпадают",
          "reqMinLen": "Не менее 8 символов",
          "reqOneNum": "Содержит хотя бы одну цифру",
          "reqMatch": "Пароли совпадают"
      },
      "verify": {
          "title": "Подтвердите адрес электронной почты",
          "subtitle": "Подтвердите свою личность, чтобы получить полный доступ к ИИ-планированию и спутниковым слоям.",
          "successTitle": "Учетная запись успешно подтверждена",
          "successDesc": "Ваш адрес электронной почты подтвержден. Все научные наборы данных и инструменты экспорта разблокированы.",
          "proceedDashboard": "Перейти к панели управления",
          "tokenLabel": "Токен подтверждения",
          "verifyingBtn": "Проверка...",
          "confirmBtn": "Подтвердить",
          "resendBtn": "Сгенерировать новую ссылку подтверждения",
          "returnSignIn": "Вернуться к входу",
          "verifiedToast": "Адрес электронной почты успешно подтвержден!",
          "newLinkToast": "Новая ссылка подтверждения сгенерирована!"
      }
  },
};

export function getAuthRecoveryTranslation(language: string = 'en'): AuthRecoveryStrings {
  return AUTH_RECOVERY_TRANSLATIONS[language] || AUTH_RECOVERY_TRANSLATIONS.en;
}
