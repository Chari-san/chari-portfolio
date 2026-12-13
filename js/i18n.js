/* ==========================================================================
   Internationalization Dictionary — EN (default) / JP / FR
   Authentic Modeling Industry Terminology (Tokyo / Paris / International)
   ========================================================================== */

export const DICTIONARY = {
  en: {
    metaTitle: 'Chari — Model Portfolio',
    skipToContent: 'Skip to main content',
    nav: {
      book: 'Book',
      digitals: 'Digitals',
      measurements: 'Specs',
      compCard: 'Comp Card',
      about: 'Profile',
      contact: 'Booking'
    },
    hero: {
      eyebrow: 'Model Portfolio',
      ctaBook: 'View Book',
      ctaCompCard: 'Comp Card PDF',
      ctaContact: 'Book / Inquire',
      heightLabel: 'Height',
      baseLabel: 'Based in',
      scrollHint: 'Scroll'
    },
    stats: {
      sectionEyebrow: 'Model Specifications · JP & EU Standards',
      sectionTitle: 'Measurements',
      unitJpEu: 'JP / EU (CM)',
      unitUsUk: 'US / UK (IN)',
      height: 'Height',
      chest: 'Chest',
      waist: 'Waist',
      hips: 'Hips',
      inseam: 'Inseam',
      suit: 'Suit / Jacket',
      top: 'Tops',
      pants: 'Bottoms',
      shoes: 'Shoes',
      hair: 'Hair',
      eyes: 'Eyes'
    },
    book: {
      eyebrow: 'Curated Selection',
      title: 'Book',
      subtitle: 'Editorial, tailoring, streetwear, and portraits — curated range for modeling agencies, brands, and casting directors.',
      filters: {
        all: 'All',
        editorial: 'Editorial',
        tailoring: 'Tailoring',
        streetwear: 'Streetwear',
        portraits: 'Portraits'
      },
      photoCount: (n) => `${n} image${n > 1 ? 's' : ''}`,
      openLightbox: 'View full size'
    },
    digitals: {
      eyebrow: 'Agency Standard · Unretouched',
      title: 'Digitals & Polaroids',
      subtitle: 'Natural daylight captures against a neutral background presenting true proportions, posture, and silhouette.',
      updatedLabel: 'Updated:',
      viewNote: 'Select any frame to inspect full screen.'
    },
    compCard: {
      eyebrow: 'Composite Card · Agency Format',
      title: 'Comp Card',
      subtitle: 'Ready-to-print or save-as-PDF composite card formatted with JP & EU specs for agencies, castings, and go-sees.',
      printBtn: 'Download / Print PDF',
      frontLabel: 'Front',
      backLabel: 'Back',
      bookingLabel: 'Booking & Representation'
    },
    about: {
      eyebrow: 'Profile & Mobility',
      title: 'About',
      languagesLabel: 'Languages',
      specialtiesLabel: 'Categories',
      mobilityLabel: 'Availability',
      representationLabel: 'Status'
    },
    contact: {
      eyebrow: 'Agencies · Brands · Direct',
      title: 'Booking & Inquiries',
      subtitle: 'For agency representation, castings, editorial shoots, or direct client bookings, prepare an inquiry below or reach out directly via email.',
      directEmailLabel: 'Direct Email',
      copyEmailBtn: 'Copy email',
      emailCopied: 'Email copied',
      openMailBtn: 'Compose email',
      socialLabel: 'Social',
      form: {
        inquiryType: 'Inquiry Type',
        typeOptions: [
          { value: 'agency', label: 'Agency / Representation' },
          { value: 'brand', label: 'Brand / Campaign / Editorial' },
          { value: 'private', label: 'Creative Project / Photographer / Direct' },
          { value: 'casting', label: 'Casting / Runway' }
        ],
        name: 'Name / Agency / Brand',
        namePlaceholder: 'e.g. Agency Name / Casting Director / Your Name',
        email: 'Work Email',
        emailPlaceholder: 'booking@agency.com',
        dates: 'Estimated Dates & Location (optional)',
        datesPlaceholder: 'e.g. January 2027 · Tokyo, Japan',
        message: 'Project Details',
        messagePlaceholder: 'Share shoot type, usage, location, and timeline…',
        submit: 'Prepare Inquiry',
        privacyNote: 'Secure static site: no personal data is stored on this server or shared with third parties.',
        fallbackTitle: 'Inquiry ready to send',
        fallbackBody: 'Your email client will open with the pre-filled inquiry. You can also copy the formatted message below.',
        copySummaryBtn: 'Copy message',
        summaryCopied: 'Message copied'
      }
    },
    lightbox: {
      close: 'Close',
      prev: 'Previous image',
      next: 'Next image'
    },
    footer: {
      rights: 'All rights reserved.',
      privacy: 'Optimized web imagery stripped of EXIF/GPS metadata.',
      backToTop: 'Back to top'
    }
  },

  jp: {
    metaTitle: 'Chari — モデルポートフォリオ',
    skipToContent: 'メインコンテンツへ移動',
    nav: {
      book: 'ブック',
      digitals: 'デジタル',
      measurements: 'サイズ',
      compCard: 'コンポジット',
      about: 'プロフィール',
      contact: 'お問い合わせ'
    },
    hero: {
      eyebrow: 'Model Portfolio',
      ctaBook: 'ブックを見る',
      ctaCompCard: 'コンポジットPDF',
      ctaContact: 'ブッキング相談',
      heightLabel: '身長',
      baseLabel: '活動拠点',
      scrollHint: 'スクロール'
    },
    stats: {
      sectionEyebrow: 'Model Specifications · 日本 / 欧州規格',
      sectionTitle: 'サイズ・スリーサイズ',
      unitJpEu: 'JP / EU (CM)',
      unitUsUk: 'US / UK (IN)',
      height: '身長',
      chest: 'チェスト',
      waist: 'ウエスト',
      hips: 'ヒップ',
      inseam: '股下',
      suit: 'スーツ / ジャケット',
      top: 'トップス',
      pants: 'ボトムス',
      shoes: 'シューズ',
      hair: 'ヘア',
      eyes: '瞳'
    },
    book: {
      eyebrow: 'Curated Selection',
      title: 'ブック / ポートフォリオ',
      subtitle: 'エディトリアル、テーラリング、ストリートウェア、ポートレート。モデル事務所・ブランド・キャスティング向けの厳選作品集。',
      filters: {
        all: 'すべて',
        editorial: 'エディトリアル',
        tailoring: 'テーラリング',
        streetwear: 'ストリート',
        portraits: 'ポートレート'
      },
      photoCount: (n) => `${n} 枚`,
      openLightbox: '写真を拡大表示'
    },
    digitals: {
      eyebrow: 'エージェンシー向け・無加工',
      title: 'デジタル / ポラロイド',
      subtitle: '自然光・ニュートラル背景で撮影した、プロポーションと姿勢を正確に確認できるデジタル写真です。',
      updatedLabel: '撮影時期：',
      viewNote: '写真をクリックすると全画面で確認できます。'
    },
    compCard: {
      eyebrow: 'Composite Card · エージェンシー仕様',
      title: 'コンポジットカード',
      subtitle: '日本・欧州サイズ併記のA4印刷・PDF保存対応コンポジットカード。キャスティングや事務所応募にそのまま使えます。',
      printBtn: 'PDF保存 / 印刷',
      frontLabel: '表面',
      backLabel: '裏面',
      bookingLabel: 'ブッキング・所属窓口'
    },
    about: {
      eyebrow: 'Profile & Mobility',
      title: 'プロフィール',
      languagesLabel: '対応言語',
      specialtiesLabel: '得意分野',
      mobilityLabel: '稼働・出張',
      representationLabel: 'ステータス'
    },
    contact: {
      eyebrow: '事務所・ブランド・個人クライアント',
      title: 'ブッキング・お問い合わせ',
      subtitle: '事務所所属のご相談、キャスティング、エディトリアル、個人・ブランド案件は下記フォームまたはメールよりご連絡ください。',
      directEmailLabel: 'ダイレクトメール',
      copyEmailBtn: 'メールをコピー',
      emailCopied: 'コピーしました',
      openMailBtn: 'メールを作成',
      socialLabel: 'SNS',
      form: {
        inquiryType: 'お問い合わせ種別',
        typeOptions: [
          { value: 'agency', label: 'モデル事務所・所属のご相談' },
          { value: 'brand', label: 'ブランド・広告・エディトリアル' },
          { value: 'private', label: '撮影コラボ・フォトグラファー・個人案件' },
          { value: 'casting', label: 'キャスティング・ランウェイ' }
        ],
        name: 'お名前 / 会社・事務所名',
        namePlaceholder: '例：〇〇モデルエージェンシー / ご担当者様名',
        email: 'メールアドレス',
        emailPlaceholder: 'booking@agency.com',
        dates: '撮影予定日・場所（任意）',
        datesPlaceholder: '例：2027年1月・東京',
        message: '案件の詳細',
        messagePlaceholder: '撮影内容、使用媒体、場所、スケジュール等をご記入ください…',
        submit: 'お問い合わせを作成',
        privacyNote: '安全な静的サイトです。入力情報はサーバーに保存されず、第三者へ提供されることはありません。',
        fallbackTitle: 'お問い合わせ内容を作成しました',
        fallbackBody: 'メールアプリが自動で開きます。必要に応じて以下の内容をコピーして送信してください。',
        copySummaryBtn: '本文をコピー',
        summaryCopied: 'コピーしました'
      }
    },
    lightbox: {
      close: '閉じる',
      prev: '前の写真',
      next: '次の写真'
    },
    footer: {
      rights: 'All rights reserved.',
      privacy: 'すべての画像はEXIF/GPSメタデータを削除済みです。',
      backToTop: 'トップへ戻る'
    }
  },

  fr: {
    metaTitle: 'Chari — Portfolio Mannequin',
    skipToContent: 'Aller au contenu principal',
    nav: {
      book: 'Book',
      digitals: 'Digitals',
      measurements: 'Mensurations',
      compCard: 'Comp Card',
      about: 'Profil',
      contact: 'Booking'
    },
    hero: {
      eyebrow: 'Portfolio Mannequin',
      ctaBook: 'Découvrir le Book',
      ctaCompCard: 'Comp Card PDF',
      ctaContact: 'Demande de booking',
      heightLabel: 'Taille',
      baseLabel: 'Base',
      scrollHint: 'Explorer'
    },
    stats: {
      sectionEyebrow: 'Fiche Technique · Normes JP & EU',
      sectionTitle: 'Mensurations',
      unitJpEu: 'JP / EU (CM)',
      unitUsUk: 'US / UK (IN)',
      height: 'Taille',
      chest: 'Poitrine',
      waist: 'Tour de taille',
      hips: 'Hanches',
      inseam: 'Entrejambe',
      suit: 'Veste / Costume',
      top: 'Haut',
      pants: 'Pantalon',
      shoes: 'Pointure',
      hair: 'Cheveux',
      eyes: 'Yeux'
    },
    book: {
      eyebrow: 'Sélection Curatée',
      title: 'Book',
      subtitle: 'Éditorial, tailoring, streetwear et portraits — sélection représentative pour agences, marques et directeurs de casting.',
      filters: {
        all: 'Tout voir',
        editorial: 'Éditorial',
        tailoring: 'Tailoring',
        streetwear: 'Streetwear',
        portraits: 'Portraits'
      },
      photoCount: (n) => `${n} visuel${n > 1 ? 's' : ''}`,
      openLightbox: 'Agrandir la photo'
    },
    digitals: {
      eyebrow: 'Spécial Agences · Sans Retouche',
      title: 'Digitals & Polaroïds',
      subtitle: 'Clichés naturels en lumière du jour sur fond neutre permettant d\'évaluer les proportions, la posture et la silhouette réelle.',
      updatedLabel: 'Mis à jour :',
      viewNote: 'Cliquez sur un cliché pour l\'examiner en plein écran.'
    },
    compCard: {
      eyebrow: 'Sedcard · Format Agence',
      title: 'Comp Card',
      subtitle: 'Carte composite aux normes JP & EU prête à être enregistrée en PDF ou imprimée pour vos castings et dossiers d\'agence.',
      printBtn: 'Télécharger / Imprimer (PDF)',
      frontLabel: 'Recto',
      backLabel: 'Verso',
      bookingLabel: 'Booking & Représentation'
    },
    about: {
      eyebrow: 'Profil & Mobilité',
      title: 'À propos',
      languagesLabel: 'Langues parlées',
      specialtiesLabel: 'Domaines',
      mobilityLabel: 'Disponibilités',
      representationLabel: 'Statut'
    },
    contact: {
      eyebrow: 'Agences · Marques · Particuliers',
      title: 'Booking & Contact',
      subtitle: 'Pour une demande de représentation, un casting, un éditorial ou une collaboration créative, préparez un message ci-dessous ou écrivez directement par e-mail.',
      directEmailLabel: 'E-mail direct',
      copyEmailBtn: 'Copier l\'e-mail',
      emailCopied: 'Adresse copiée',
      openMailBtn: 'Écrire un e-mail',
      socialLabel: 'Réseaux',
      form: {
        inquiryType: 'Type de demande',
        typeOptions: [
          { value: 'agency', label: 'Agence / Représentation' },
          { value: 'brand', label: 'Marque / Campagne / Éditorial' },
          { value: 'private', label: 'Projet créatif / Photographe / Particulier' },
          { value: 'casting', label: 'Casting / Défilé' }
        ],
        name: 'Nom / Organisation',
        namePlaceholder: 'Ex. Agence / Direction de casting / Prénom Nom',
        email: 'E-mail professionnel',
        emailPlaceholder: 'booking@agence.com',
        dates: 'Dates & lieu estimés (optionnel)',
        datesPlaceholder: 'Ex. Janvier 2027 · Tokyo, Japon',
        message: 'Détails du projet',
        messagePlaceholder: 'Précisez le type de shooting, le format, le lieu et le calendrier souhaité…',
        submit: 'Préparer la demande',
        privacyNote: 'Site statique sécurisé : aucune donnée n\'est stockée sur ce serveur ni partagée avec des tiers.',
        fallbackTitle: 'Demande prête à envoyer',
        fallbackBody: 'Votre client e-mail va s\'ouvrir avec le message pré-rempli. Vous pouvez aussi copier le résumé ci-dessous.',
        copySummaryBtn: 'Copier le message',
        summaryCopied: 'Message copié'
      }
    },
    lightbox: {
      close: 'Fermer',
      prev: 'Photo précédente',
      next: 'Photo suivante'
    },
    footer: {
      rights: 'Tous droits réservés.',
      privacy: 'Images optimisées sans métadonnées EXIF/GPS.',
      backToTop: 'Retour en haut'
    }
  }
};
