/* 困りごとから相談へ・そよぎ 文言テーブル(そよぎアプリ・キット v1・ことばは国に合わせて足していく=SPEC_V1 第9節)
   ・window.KOMARI_I18N = { ja, en, fr, de, es, nl, ko, zh }
   ・キー構造は ja と en で完全一致(_check.js が ja を正として構造・配列要素数を機械照合)
   ・画面の操作文言はここ(screen.<画面id>.*)。中身(まとまり・窓口・名前・出典・知っておきたいこと)は data.js
   ・{n} などのプレースホルダは app.js/screens が実値に差し替える(訳文でも記号のまま残す)
   ・set.lang は言語切替ラベルなので 'ことば / Language' 固定
   ・ひらがな: 本人が読む操作文言はひらがな主体(分かち書き)。相手に見せる文(伝える言葉のカード)は漢字
   ・🔴 SPEC_V1 第2節の使わない語を書かない(_check.js と _smoke_app.js が弾く) */
(function(){
'use strict';

/* ============ ja(正) ============ */
var ja = {
  app: { name:'困りごとから相談へ・そよぎ', short:'困りごとから相談へ', tagline:'困りごとを言葉にして、相談の一歩へ。' },
  nav: { home:'えらぶ', names:'名前の てびき', madoguchi:'相談先', learn:'知って おきたい こと', set:'せってい' },
  langName: { ja:'日本語', en:'英語', fr:'フランス語', de:'ドイツ語', dech:'ドイツ語（スイス）', es:'スペイン語（スペイン）', esmx:'スペイン語（メキシコ）', escl:'スペイン語（チリ）', esar:'スペイン語（アルゼンチン）', esuy:'スペイン語（ウルグアイ）', esco:'スペイン語（コロンビア）', nl:'オランダ語', ko:'韓国語', zh:'中国語', zhhk:'中国語（香港）', it:'イタリア語', sv:'スウェーデン語', pt:'ポルトガル語（ブラジル）', ptpt:'ポルトガル語（ポルトガル）', ar:'アラビア語', hi:'ヒンディー語', th:'タイ語', pl:'ポーランド語', fil:'フィリピノ語', tr:'トルコ語', idn:'インドネシア語' },   // 「〇〇で 見せる」のことばの名前
  common: {
    ok:'OK', cancel:'やめる', save:'ほぞんする', del:'けす', back:'もどる', close:'とじる',
    yes:'はい', no:'いいえ', add:'ついか', edit:'なおす', next:'つぎ', prev:'まえ', done:'できた',
    saved:'ほぞんしました ✓', saveFail:'ほぞんできませんでした', storageFull:'いっぱいで ほぞんできません',
    deleted:'けしました', delConfirm:'ほんとうに けしますか?', empty:'まだ なにも ありません',
    optional:'ぜんぶ 書かなくても だいじょうぶです。', today:'きょう',
    photo: {
      camera:'カメラで とる', roll:'しゃしんから えらぶ',
      cropTitle:'しゃしんを 切りとる', cropHint:'ゆびで うごかすか、やじるしで あわせて、スライダーで 大きさを かえます。',
      zoom:'大きさ', panUp:'うえへ', panDown:'したへ', panLeft:'ひだりへ', panRight:'みぎへ',
      make:'これで きめる', fail:'しゃしんを よみこめませんでした'
    }
  },
  set: {
    hNormal:'ふだんの せってい',
    hBackup:'きしゅへんこう(バックアップ)',
    fs:'もじの大きさ', fsSizes:['ふつう','大きい','とても大きい'],
    lang:'ことば / Language',
    theme:'いろ', themes:['みどり','みずいろ','しろ','くろ'],
    bgm:'BGM', bgms:['なし','みどりの音','あおの音'],
    sound:'タップ音', on:'ON', off:'OFF',
    country:'国', countryPick:'えらんで ください',
    bkHint:'あたらしい スマホに うつるときは、「かきだす」で ファイルを ほぞんして、あたらしい スマホで「よみこむ」を おしてください。ファイルに 入るのは、国・ことば・文字の 大きさなどの せっていだけです。こたえや 書いた ことは 入りません。',
    bkExport:'かきだす', bkImport:'よみこむ',
    exported:'かきだしました ✓', imported:'よみこみました ✓', importFail:'よみこめませんでした',
    note:'こたえや 書いた ことは ほぞん しません(アプリを 閉じるか、ホームに もどると 消えます)。ほぞん するのは せってい だけです。どこにも 送りません。',
    privacy:'プライバシーポリシー',
    credit:'アプリ開発：介護と支援の相談どころ そよぎ'
  },
  /* はじめての つかいかた(app.js openGuide・初回に必ず出す・SPEC_V1 4-1)。heads と bodies は同じ数。閉じるのは最後の「わかった」だけ */
  guide: {
    title:'つかいかた', step:'{n} / {m}', start:'わかった', again:'もういちど 見る',
    /* 国(1ページ目・国が2つ以上のときだけ・SPEC_V1 第9節) */
    countryNote:'えらんだ 国の 相談先と、その 国の 公的な ページの 情報を 出します。あとから せっていで かえられます。',
    countryNeed:'さきに 国を えらんで ください',
    urgent:'いま つらいとき',
    heads:[
      'この アプリで できること',
      'これは 診断では ありません',
      'こたえは のこりません',
      'つらくて 消えたい 気持ちが あるとき'
    ],
    bodies:[
      '困りごとを ことばに して、相談先と、相談の ときに 確かめることが ある 名前を 見る アプリです。\nホームで 困りごとに 近い ものを 1つ えらぶと、問いが 1つずつ 出ます。',
      'ここに 出る 名前で「診断された」とは 言えません。\n病名が なくても、困りごとは そのまま 相談できます。',
      'こたえは どこにも 送りません。この 端末にも 残しません(アプリを 閉じるか、ホームに もどると 消えます)。\n残るのは、ことばや 文字の 大きさ などの せっていだけです。',
      'ホームの いちばん 上の ボタンから、24時間の 窓口を 見られます。'
    ]
  },
  screen: {
    /* 画面共通の部品(screens/ui.js) */
    ui: {
      src:'{org}『{title}』{url}(確認日 {date})',
      edited:'を加工して作成(そよぎ)',
      editedTr:'を加工して作成(そよぎ訳)',  // 出典と ちがう ことばで 読むとき
      ref:'を参考に作成(そよぎ)',
      quoted:'から引用(そよぎ訳)',      // 出典と ちがう ことばで 読むとき(アメリカの ページを 日本語で など)
      quotedSame:'から引用',            // 出典と 同じ ことばで 読むとき(国の srcLang と同じ)
      upd:'(ページの更新 {upd})',      // ページの最終更新日(フランスの出典・SPEC_V1 11-2)
      updNone:'(ページに更新日の記載なし)',
      copy:'コピー', copied:'コピーしました', copyFail:'コピー できませんでした',
      close:'とじる',
      call:'電話を かける {tel}',
      text:'テキストを おくる {tel}',
      checked:'確認日 {date}。番号や時間は変わることがあります。',
      checkedOld:'確認日から 3か月 以上 たって います。番号は 公式ページで 確かめてください。',
      soon:'じゅんびちゅう',
      crisisBtn:'つらくて 消えたい 気持ちが ある',
      crisisHead:'いま つらいときは',
      countryHead:'{country}の 窓口'
    },
    home: {
      title:'えらぶ',
      lead:'いま 困って いる ことに 近い ものを 1つ えらんで ください。',
      other:'どれにも あてはまらない 困りごとも、そのまま 相談して かまいません。',
      /* data.js に まだ無いまとまりのラベル(「じゅんびちゅう」と並べる)。SPEC_V1 4-2 のラベル案 */
      labels:{
        mood:'気分が 落ちこむ・やる気が 出ない',
        anxiety:'不安・緊張が 強い',
        repeat:'確かめや くりかえしが やめにくい',
        after:'つらい できごとの あとが つづく',
        sleep:'眠りの 困りごと',
        eating:'食べることの 困りごと',
        habit:'お酒・ギャンブル・ゲームが やめにくい',
        attention:'注意・段取りの 困りごと',
        social:'人づきあい・こだわり・感覚の 困りごと',
        reading:'読み書き・計算の 困りごと',
        wave:'気分の 波が 大きい'
      }
    },
    flow: {
      step:'{n} / {m}', close:'とじる', back:'もどる', next:'つぎ',
      ownPh:'自分で 書く(1行・書かなくても だいじょうぶ)',
      linePh:'1行で(書かなくても だいじょうぶ)',
      optional:'書かなくても だいじょうぶです。',
      qScenes:'よく ある ことを えらんで ください(いくつでも)',
      qRecent:'さいきん それが あったのは、どんな ときでしたか',
      qRecentNo:'それが なかったのは、どんな ときでしたか',
      qSince:'いつから ですか',
      since:{
        w2:'この 1〜2週間', m1:'1か月 くらい', m6:'半年 くらい', y1:'1年より 前から',
        small:'小さい ころから', school:'学校に かよって いた ころにも あった', unknown:'わからない'
      },
      qSpread:'それが あるのは、どんな 場面ですか',
      spread:{ one:'ひとつの 場面だけ', many:'いくつもの 場面で(家・学校や 仕事・外など)', unknown:'わからない' },
      qDegree:'どれくらい 困って いますか',
      degree:{ bit:'すこし', much:'かなり', very:'とても(暮らしが まわらない)', effort:'がんばって なんとか 保っている' },
      qAsks:'相談先で して ほしい ことは ありますか(いくつでも)',
      qOthers:'まわりの 人から、いつもと ちがう・困っていると 言われた ことが ありますか',
      others:{ yes:'はい', no:'いいえ', unknown:'わからない' },
      gone:'もう いちど、ホームで 困りごとを えらんで ください。',
      toHome:'ホームへ'
    },
    result: {
      r1Head:'わたしの 困りごと',
      card:{
        trouble:'困っていること', recent:'最近あった場面', recentNo:'なかった場面', since:'いつから',
        spread:'場面の広さ', degree:'困り具合', others:'周りから言われたこと', asks:'してほしいこと'
      },
      cardSince:{
        w2:'この1〜2週間', m1:'1か月くらい', m6:'半年くらい', y1:'1年より前から',
        small:'小さい頃から', school:'学校に通っていた頃にもあった', unknown:'わからない'
      },
      cardSpread:{ one:'一つの場面だけ', many:'いくつもの場面で(家・学校や仕事・外など)', unknown:'わからない' },
      cardDegree:{ bit:'少し', much:'かなり', very:'とても(暮らしが回らない)', effort:'頑張って何とか保っている' },
      cardOthers:{ yes:'いつもと違う・困っていると言われたことがある', no:'言われたことはない', unknown:'わからない' },
      empty:'まだ なにも えらんで いません。',
      copy:'コピー', show:'大きく 見せる',
      read:'よみあげる', readStop:'とめる',
      copied:'コピーしました。ほかの アプリに はりつけた あとは けして かまいません',
      noName:'病名が なくても、困りごとは このまま 伝えられます。',
      mainLang:'{lang}で 見せる',             // 国の 主な ことばの カード(自分で 書いた 文は そのまま)
      backLang:'もとの ことばに もどす',
      junbi:'「相談と受診の前に」で 受診の じゅんびを する(困りごとの メモ・年表・昔の 資料)',
      back:'もどる', next:'つぎ', prev:'まえ', home:'ホームへ',
      r2Head:'相談先',
      meyasuHead:'国などの ページに ある 相談の めやす',
      generalHead:'国などの ページより',
      yourAns:'あなたが えらんだ こたえ',
      ansSince:'いつから: {v}', ansDegree:'困りぐあい: {v}', notChosen:'えらんで いません',
      same:'めやすの 文に 近いと 思ったら、相談して みてください。まよう ときも、困っているなら 相談して かまいません。',
      winHead:'相談先の 一覧',
      toNames:'名前の 一覧を 見る',
      r3Head:'相談するときに 確かめることが ある 名前',
      toLearn:'「{h}」を 読む', toLearnNote:'やさしく して ほしい ときの 頼み方の 例も のって います。'
    },
    names: {
      title:'名前の てびき',
      lead:'困りごとの まとまりを えらぶと、相談の ときに 確かめることが ある 名前の 一覧が 見られます。問いに 答えなくても 見られます。',
      back:'まとまりの 一覧へ もどる',
      pre:'相談した先で、医師などが 確かめることがある 名前です。同じ 困りごとでも、原因は いろいろです。この 一覧で『診断された』とは 言えません。相談しても、名前が つかない ことも あります。',
      howLead:'名前(診断名)の つけかたに ついて、国立精神・神経医療研究センターの ページには こう 書かれて います。',
      notHere:'ここに ない 名前の ことも あります。',
      noDoubt:'この一覧を、まわりの人を 疑う 材料に しないでください。'
    },
    madoguchi: {
      title:'相談先',
      nowHead:'いま つらいとき(24時間)',
      textHead:'電話が 難しい 人は 文字で',
      dayHead:'昼間に 相談する'
    },
    learn: {
      title:'知って おきたい こと',
      step:'{n} / {m}', prev:'まえ', next:'つぎ',
      srcHead:'出典', allSrcHead:'出典の 一覧'
    }
  }
};

/* ============ en ============ */
var en = {
  app: { name:'From Worries to Help - SOYOGI', short:'From Worries to Help', tagline:'Put your worries into words, and take a step closer to help.' },
  nav: { home:'Choose', names:'Names guide', madoguchi:'Where to ask', learn:'Good to know', set:'Settings' },
  langName: { ja:'Japanese', en:'English', fr:'French', de:'German', dech:'German (Switzerland)', es:'Spanish (Spain)', esmx:'Spanish (Mexico)', escl:'Spanish (Chile)', esar:'Spanish (Argentina)', esuy:'Spanish (Uruguay)', esco:'Spanish (Colombia)', nl:'Dutch', ko:'Korean', zh:'Chinese', zhhk:'Chinese (Hong Kong)', it:'Italian', sv:'Swedish', pt:'Portuguese (Brazil)', ptpt:'Portuguese (Portugal)', ar:'Arabic', hi:'Hindi', th:'Thai', pl:'Polish', fil:'Filipino', tr:'Turkish', idn:'Indonesian' },   // language names for "Show in ..."
  common: {
    ok:'OK', cancel:'Cancel', save:'Save', del:'Delete', back:'Back', close:'Close',
    yes:'Yes', no:'No', add:'Add', edit:'Edit', next:'Next', prev:'Previous', done:'Done',
    saved:'Saved ✓', saveFail:'Could not save', storageFull:'Storage is full, could not save',
    deleted:'Deleted', delConfirm:'Really delete this?', empty:'Nothing here yet',
    optional:'You do not have to fill in everything.', today:'Today',
    photo: {
      camera:'Take a photo', roll:'Choose from photos',
      cropTitle:'Crop the photo', cropHint:'Drag with a finger or use the arrows, then change the size with the slider.',
      zoom:'Size', panUp:'Up', panDown:'Down', panLeft:'Left', panRight:'Right',
      make:'Use this', fail:'Could not load the photo'
    }
  },
  set: {
    hNormal:'Everyday settings',
    hBackup:'Changing phones (backup)',
    fs:'Text size', fsSizes:['Normal','Large','Very large'],
    lang:'ことば / Language',
    theme:'Theme', themes:['Green','Light blue','White','Black'],
    bgm:'Music', bgms:['None','Green tone','Blue tone'],
    sound:'Tap sound', on:'ON', off:'OFF',
    country:'Country or region', countryPick:'Please choose',
    bkHint:'When you move to a new phone, tap "Export" to save a file, then tap "Import" on the new phone. The file only holds your settings, such as country, language and text size. Your answers and anything you wrote are not in it.',
    bkExport:'Export', bkImport:'Import',
    exported:'Exported ✓', imported:'Imported ✓', importFail:'Could not import',
    note:'Your answers and what you write are not saved (they disappear when you close the app or go back to Home). Only the settings are saved. Nothing is sent anywhere.',
    privacy:'Privacy policy',
    credit:'Developed by SOYOGI, a care and support consultation service'
  },
  guide: {
    title:'How to use', step:'{n} / {m}', start:'Got it', again:'Show again',
    countryNote:'The app shows help lines, and information from public pages, for the country or region you choose. You can change it later in Settings.',
    countryNeed:'Please choose a country or region first',
    urgent:'I am struggling right now',
    heads:[
      'What this app does',
      'This is not a diagnosis',
      'Your answers are not kept',
      'If you feel so bad you want to disappear'
    ],
    bodies:[
      'Put your worries into words, and see where you can ask for help and the names a professional may check when you ask.\nOn Home, choose the one closest to your worry. Questions then come one at a time.',
      'Seeing a name here does not mean you have been "diagnosed".\nEven without the name of an illness, you can ask for help with your worries just as they are.',
      'Your answers are not sent anywhere, and they are not kept on this device either (they disappear when you close the app or go back to Home).\nOnly settings such as language and text size are kept.',
      'From the button at the very top of Home, you can see help lines that are open 24 hours.'
    ]
  },
  screen: {
    ui: {
      src:'{org} "{title}" {url} (checked {date})',
      edited:', adapted by SOYOGI',
      editedTr:', adapted and translated by SOYOGI',   // reading in a language other than the source's
      ref:', written by SOYOGI in its own words based on this page',
      quoted:', quoted in a translation by SOYOGI',   // reading in a language other than the source's
      quotedSame:', quoted',                           // reading in the source's own language (the country's srcLang)
      upd:' (page updated {upd})',                     // the page's last update date (French sources)
      updNone:' (no update date on the page)',
      copy:'Copy', copied:'Copied', copyFail:'Could not copy',
      close:'Close',
      call:'Call {tel}',
      text:'Text {tel}',
      checked:'Checked on {date}. Numbers and hours may change.',
      checkedOld:'It has been over 3 months since this was checked. Please check the number on the official page.',
      soon:'Coming soon',
      crisisBtn:'I feel so bad I want to disappear',
      crisisHead:'If you are struggling right now',
      countryHead:'Help lines: {country}'   // "in the United States" needs "the", so no preposition
    },
    home: {
      title:'Choose',
      lead:'Choose the one closest to what is troubling you now.',
      other:'Even if your worry does not fit any of these, you can ask for help with it as it is.',
      labels:{
        mood:'Low mood, no energy',
        anxiety:'Strong worry or tension',
        repeat:'Hard to stop checking or repeating',
        after:'Still affected after a hard experience',
        sleep:'Trouble with sleep',
        eating:'Trouble with eating',
        habit:'Hard to stop drinking, gambling or gaming',
        attention:'Trouble with attention or planning',
        social:'Trouble with social life, routines or senses',
        reading:'Trouble with reading, writing or numbers',
        wave:'Big ups and downs in mood'
      }
    },
    flow: {
      step:'{n} / {m}', close:'Close', back:'Back', next:'Next',
      ownPh:'Write your own (one line, optional)',
      linePh:'One line (optional)',
      optional:'You do not have to write anything.',
      qScenes:'Choose what often happens (as many as you like)',
      qRecent:'When did it happen recently?',
      qRecentNo:'When did it not happen?',
      qSince:'Since when?',
      since:{
        w2:'The last 1 to 2 weeks', m1:'About a month', m6:'About half a year', y1:'More than a year',
        small:'Since I was little', school:'It was there when I was in school, too', unknown:'I am not sure'
      },
      qSpread:'Where does it happen?',
      spread:{ one:'Only in one kind of place', many:'In many places (home, school or work, outside)', unknown:'I am not sure' },
      qDegree:'How much does it bother you?',
      degree:{ bit:'A little', much:'Quite a lot', very:'Very much (daily life is not working)', effort:'I am barely holding on with a lot of effort' },
      qAsks:'Is there anything you would like the people you consult to do? (as many as you like)',
      qOthers:'Have people around you said you seem different from usual, or seem to be struggling?',
      others:{ yes:'Yes', no:'No', unknown:'I am not sure' },
      gone:'Please choose your worry on Home again.',
      toHome:'Go to Home'
    },
    result: {
      r1Head:'My worries',
      card:{
        trouble:'What I am struggling with', recent:'A recent time it happened', recentNo:'A time it did not happen', since:'Since when',
        spread:'Where it happens', degree:'How much it affects me', others:'What people around me have said', asks:'What I would like'
      },
      cardSince:{
        w2:'The last 1 to 2 weeks', m1:'About a month', m6:'About half a year', y1:'More than a year',
        small:'Since I was little', school:'It was also there when I was in school', unknown:'Not sure'
      },
      cardSpread:{ one:'Only in one kind of situation', many:'In many situations (home, school or work, outside)', unknown:'Not sure' },
      cardDegree:{ bit:'A little', much:'Quite a lot', very:'Very much (daily life is not working)', effort:'Barely holding on with a lot of effort' },
      cardOthers:{ yes:'People have said I seem different from usual or seem to be struggling', no:'No one has said so', unknown:'Not sure' },
      empty:'Nothing chosen yet.',
      copy:'Copy', show:'Show it large',
      read:'Read aloud', readStop:'Stop',
      copied:'Copied. After you paste it into another app, you can delete it.',
      noName:'Even without the name of an illness, you can share your worries just like this.',
      mainLang:'Show in {lang}',               // the card in the country's main language (what you typed stays as is)
      backLang:'Back to my language',
      junbi:'Prepare for a visit with "Before the Visit" (notes on your worries, a timeline, old records)',
      back:'Back', next:'Next', prev:'Previous', home:'Go to Home',
      r2Head:'Where to ask',
      meyasuHead:'A guideline for asking for help, from a public institution\'s page',
      generalHead:'From public institutions\' pages',
      yourAns:'The answers you chose',
      ansSince:'Since when: {v}', ansDegree:'How much it bothers you: {v}', notChosen:'Not chosen',
      same:'If you feel it is close to the guideline, please consider asking for help. Even if you are unsure, you can ask if you are struggling.',
      winHead:'Places to ask',
      toNames:'See the list of names',
      r3Head:'Names that may be checked when you ask for help',
      toLearn:'Read: “{h}”', toLearnNote:'It also has examples of how to ask someone to be kind to you.'
    },
    names: {
      title:'Names guide',
      lead:'Choose a group of worries to see the list of names that may be checked when you ask for help. You can see it without answering any questions.',
      back:'Back to the groups',
      pre:'These are names that a doctor or other professional may check where you ask for help. The same worry can have many different causes. This list does not mean you have been "diagnosed". Even after you ask for help, you may not be given any name.',
      howLead:'About how names (diagnoses) are given, a page of the National Center of Neurology and Psychiatry says:',
      notHere:'It may also be a name that is not on this list.',
      noDoubt:'Please do not use this list to doubt the people around you.'
    },
    madoguchi: {
      title:'Where to ask',
      nowHead:'When you are struggling right now (24 hours)',
      textHead:'If calling is hard, use text',
      dayHead:'Ask during the day'
    },
    learn: {
      title:'Good to know',
      step:'{n} / {m}', prev:'Previous', next:'Next',
      srcHead:'Sources', allSrcHead:'All sources'
    }
  }
};

/* ============ fr(2026-10-17 多国籍版・フランスの国と合わせて足す。アプリの正式名は英語名のまま=ヒロさんが決めた名前) ============ */
var fr = {
  app: { name:'From Worries to Help - SOYOGI', short:'From Worries to Help', tagline:'Mettre vos soucis en mots, et faire un pas vers l’aide.' },
  nav: { home:'Choisir', names:'Guide des noms', madoguchi:'Où demander', learn:'Bon à savoir', set:'Réglages' },
  langName: { ja:'japonais', en:'anglais', fr:'français', de:'allemand', dech:'allemand (Suisse)', es:'espagnol (Espagne)', esmx:'espagnol (Mexique)', escl:'espagnol (Chili)', esar:'espagnol (Argentine)', esuy:'espagnol (Uruguay)', esco:'espagnol (Colombie)', nl:'néerlandais', ko:'coréen', zh:'chinois', zhhk:'chinois (Hong Kong)', it:'italien', sv:'suédois', pt:'portugais (Brésil)', ptpt:'portugais (Portugal)', ar:'arabe', hi:'hindi', th:'thaï', pl:'polonais', fil:'filipino', tr:'turc', idn:'indonésien' },   // « Afficher en ... »
  common: {
    ok:'OK', cancel:'Annuler', save:'Enregistrer', del:'Supprimer', back:'Retour', close:'Fermer',
    yes:'Oui', no:'Non', add:'Ajouter', edit:'Modifier', next:'Suivant', prev:'Précédent', done:'Terminé',
    saved:'Enregistré ✓', saveFail:'Impossible d’enregistrer', storageFull:'Mémoire pleine, impossible d’enregistrer',
    deleted:'Supprimé', delConfirm:'Voulez-vous vraiment supprimer ?', empty:'Rien pour l’instant',
    optional:'Inutile de tout remplir.', today:'Aujourd’hui',
    photo: {
      camera:'Prendre une photo', roll:'Choisir une photo',
      cropTitle:'Recadrer la photo', cropHint:'Déplacez avec le doigt ou les flèches, puis changez la taille avec le curseur.',
      zoom:'Taille', panUp:'Haut', panDown:'Bas', panLeft:'Gauche', panRight:'Droite',
      make:'Utiliser', fail:'Impossible de charger la photo'
    }
  },
  set: {
    hNormal:'Réglages courants',
    hBackup:'Changer de téléphone (sauvegarde)',
    fs:'Taille du texte', fsSizes:['Normale','Grande','Très grande'],
    lang:'ことば / Language',
    theme:'Couleur', themes:['Vert','Bleu clair','Blanc','Noir'],
    bgm:'Musique', bgms:['Aucune','Ton vert','Ton bleu'],
    sound:'Son au toucher', on:'Activé', off:'Désactivé',
    country:'Pays', countryPick:'Choisissez',
    bkHint:'Quand vous changez de téléphone, touchez « Exporter » pour enregistrer un fichier, puis « Importer » sur le nouveau téléphone. Le fichier ne contient que vos réglages, comme le pays, la langue et la taille du texte. Vos réponses et ce que vous avez écrit n’y sont pas.',
    bkExport:'Exporter', bkImport:'Importer',
    exported:'Exporté ✓', imported:'Importé ✓', importFail:'Impossible d’importer',
    note:'Vos réponses et ce que vous écrivez ne sont pas enregistrés (ils disparaissent quand vous fermez l’appli ou revenez à l’accueil). Seuls les réglages sont enregistrés. Rien n’est envoyé.',
    privacy:'Politique de confidentialité',
    credit:'Développée par SOYOGI, un lieu de conseil pour les soins et l’accompagnement'
  },
  guide: {
    title:'Mode d’emploi', step:'{n} / {m}', start:'J’ai compris', again:'Revoir',
    countryNote:'L’appli affiche les lignes d’aide et des informations issues de pages publiques du pays choisi. Vous pourrez le changer plus tard dans les réglages.',
    countryNeed:'Choisissez d’abord un pays',
    urgent:'Je vais mal en ce moment',
    heads:[
      'Ce que fait cette appli',
      'Ce n’est pas un diagnostic',
      'Vos réponses ne sont pas gardées',
      'Si vous allez si mal que vous voulez disparaître'
    ],
    bodies:[
      'Mettez vos soucis en mots, et voyez où demander de l’aide ainsi que les noms que des professionnels peuvent vérifier quand vous consultez.\nSur l’accueil, choisissez ce qui ressemble le plus à votre souci. Les questions viennent ensuite une par une.',
      'Voir un nom ici ne veut pas dire que vous avez reçu un « diagnostic ».\nMême sans nom de maladie, vous pouvez demander de l’aide pour vos soucis tels qu’ils sont.',
      'Vos réponses ne sont envoyées nulle part, et elles ne sont pas gardées sur cet appareil (elles disparaissent quand vous fermez l’appli ou revenez à l’accueil).\nSeuls les réglages, comme la langue et la taille du texte, sont gardés.',
      'Avec le bouton tout en haut de l’accueil, vous pouvez voir des lignes d’aide ouvertes 24 h sur 24.'
    ]
  },
  screen: {
    ui: {
      src:'{org} « {title} » {url} (consulté le {date})',
      edited:', adapté par SOYOGI',
      editedTr:', adapté et traduit par SOYOGI',
      ref:', rédigé par SOYOGI avec ses propres mots à partir de cette page',
      quoted:', cité dans une traduction de SOYOGI',
      quotedSame:', cité',
      upd:' (mise à jour de la page : {upd})',
      updNone:' (date de mise à jour non indiquée)',
      copy:'Copier', copied:'Copié', copyFail:'Impossible de copier',
      close:'Fermer',
      call:'Appeler le {tel}',
      text:'Envoyer un SMS au {tel}',
      checked:'Vérifié le {date}. Les numéros et les horaires peuvent changer.',
      checkedOld:'Cela fait plus de 3 mois depuis cette date. Vérifiez le numéro sur la page officielle.',
      soon:'Bientôt',
      crisisBtn:'Je vais si mal que je veux disparaître',
      crisisHead:'Si vous allez mal en ce moment',
      countryHead:'Lignes d’aide : {country}'
    },
    home: {
      title:'Choisir',
      lead:'Choisissez ce qui ressemble le plus à ce qui vous préoccupe en ce moment.',
      other:'Même si votre souci ne ressemble à aucun de ces choix, vous pouvez demander de l’aide tel quel.',
      labels:{
        mood:'Moral bas, plus d’énergie',
        anxiety:'Inquiétude ou tension fortes',
        repeat:'Difficile d’arrêter de vérifier ou de répéter',
        after:'Un événement difficile pèse encore',
        sleep:'Soucis de sommeil',
        eating:'Soucis avec l’alimentation',
        habit:'Difficile d’arrêter l’alcool, les jeux d’argent ou les jeux vidéo',
        attention:'Soucis d’attention ou d’organisation',
        social:'Soucis de relations, d’habitudes ou de sensations',
        reading:'Soucis de lecture, d’écriture ou de calcul',
        wave:'Grandes variations d’humeur'
      }
    },
    flow: {
      step:'{n} / {m}', close:'Fermer', back:'Retour', next:'Suivant',
      ownPh:'Écrire vous-même (une ligne, facultatif)',
      linePh:'Une ligne (facultatif)',
      optional:'Vous pouvez ne rien écrire.',
      qScenes:'Choisissez ce qui arrive souvent (autant que vous voulez)',
      qRecent:'Quand est-ce arrivé récemment ?',
      qRecentNo:'Quand est-ce que ce n’est pas arrivé ?',
      qSince:'Depuis quand ?',
      since:{
        w2:'Ces 1 à 2 dernières semaines', m1:'Environ un mois', m6:'Environ six mois', y1:'Plus d’un an',
        small:'Depuis mes premières années', school:'C’était déjà là pendant ma scolarité', unknown:'Je ne sais pas'
      },
      qSpread:'Où cela arrive-t-il ?',
      spread:{ one:'Dans une seule sorte de situation', many:'Dans plusieurs situations (maison, école ou travail, dehors)', unknown:'Je ne sais pas' },
      qDegree:'À quel point cela vous gêne-t-il ?',
      degree:{ bit:'Un peu', much:'Beaucoup', very:'Énormément (la vie quotidienne ne suit plus)', effort:'Je tiens à peine, avec beaucoup d’efforts' },
      qAsks:'Y a-t-il quelque chose que vous aimeriez que les personnes consultées fassent ? (autant que vous voulez)',
      qOthers:'Des proches vous ont-ils dit que vous ne sembliez pas comme d’habitude, ou en difficulté ?',
      others:{ yes:'Oui', no:'Non', unknown:'Je ne sais pas' },
      gone:'Choisissez à nouveau votre souci sur l’accueil.',
      toHome:'Aller à l’accueil'
    },
    result: {
      r1Head:'Mes difficultés',
      card:{
        trouble:'Ce qui me pose problème', recent:'Une fois récente où c’est arrivé', recentNo:'Une fois où ce n’est pas arrivé', since:'Depuis quand',
        spread:'Où cela arrive', degree:'À quel point cela me gêne', others:'Ce que mes proches ont dit', asks:'Ce que je souhaiterais'
      },
      cardSince:{
        w2:'Ces 1 à 2 dernières semaines', m1:'Environ un mois', m6:'Environ six mois', y1:'Plus d’un an',
        small:'Depuis mes premières années', school:'C’était déjà là pendant ma scolarité', unknown:'Je ne sais pas'
      },
      cardSpread:{ one:'Dans une seule sorte de situation', many:'Dans plusieurs situations (maison, école ou travail, dehors)', unknown:'Je ne sais pas' },
      cardDegree:{ bit:'Un peu', much:'Beaucoup', very:'Énormément (la vie quotidienne ne suit plus)', effort:'Je tiens à peine, avec beaucoup d’efforts' },
      cardOthers:{ yes:'Des proches m’ont dit que je ne semblais pas comme d’habitude ou que j’étais en difficulté', no:'Personne ne me l’a dit', unknown:'Je ne sais pas' },
      empty:'Rien de choisi pour l’instant.',
      copy:'Copier', show:'Afficher en grand',
      read:'Lire à voix haute', readStop:'Arrêter',
      copied:'Copié. Après l’avoir collé dans une autre appli, vous pouvez l’effacer.',
      noName:'Même sans nom de maladie, vous pouvez partager vos soucis tels quels.',
      mainLang:'Afficher en {lang}',
      backLang:'Revenir à ma langue',
      junbi:'Préparer une consultation avec « Avant la consultation » (notes sur vos soucis, chronologie, anciens documents)',
      back:'Retour', next:'Suivant', prev:'Précédent', home:'Aller à l’accueil',
      r2Head:'Où demander',
      meyasuHead:'Un repère pour demander de l’aide, tiré d’une page publique',
      generalHead:'Extrait de pages publiques',
      yourAns:'Les réponses que vous avez choisies',
      ansSince:'Depuis quand : {v}', ansDegree:'À quel point cela vous gêne : {v}', notChosen:'Non choisi',
      same:'Si cela vous semble proche du repère, pensez à demander de l’aide. Même si vous hésitez, vous pouvez demander de l’aide si vous êtes en difficulté.',
      winHead:'Où demander de l’aide',
      toNames:'Voir la liste des noms',
      r3Head:'Noms qui peuvent être vérifiés quand vous demandez de l’aide',
      toLearn:'Lire : « {h} »', toLearnNote:'On y trouve aussi des exemples pour demander qu’on soit doux avec vous.'
    },
    names: {
      title:'Guide des noms',
      lead:'Choisissez un groupe de soucis pour voir la liste des noms qui peuvent être vérifiés quand vous demandez de l’aide. Vous pouvez la voir sans répondre aux questions.',
      back:'Retour aux groupes',
      pre:'Ce sont des noms qu’un médecin ou un autre professionnel peut vérifier quand vous demandez de l’aide. Un même souci peut avoir des causes très différentes. Cette liste ne veut pas dire que vous avez reçu un « diagnostic ». Même après avoir demandé de l’aide, il arrive qu’aucun nom ne soit donné.',
      howLead:'Sur la façon dont les noms (diagnostics) sont donnés, une page du Centre national de neurologie et de psychiatrie du Japon indique :',
      notHere:'Il peut aussi s’agir d’un nom qui n’est pas dans cette liste.',
      noDoubt:'N’utilisez pas cette liste pour mettre en doute les personnes autour de vous.'
    },
    madoguchi: {
      title:'Où demander',
      nowHead:'Si vous allez mal en ce moment (24 h/24)',
      textHead:'Si téléphoner est difficile : par message',
      dayHead:'Demander en journée'
    },
    learn: {
      title:'Bon à savoir',
      step:'{n} / {m}', prev:'Précédent', next:'Suivant',
      srcHead:'Sources', allSrcHead:'Toutes les sources'
    }
  }
};

/* ============ de(2026-10-21 多国籍版・ドイツの国と合わせて足す。アプリの正式名は英語名のまま。ていねいな Sie・引用符は „ “) ============ */
var SHY = String.fromCharCode(173);
var de = {
  app: { name:'From Worries to Help - SOYOGI', short:'From Worries to Help', tagline:'Sorgen in Worte fassen und einen Schritt zur Hilfe gehen.' },
  /* 下のナビは 375px で1つ 75px ほど。長い語は SHY(やわらかいハイフン・折れたときだけ「-」が出る)で折る(hyphens:auto はドイツ語の辞書が無い端末で効かない) */
  nav: { home:'Auswählen', names:'Namens' + SHY + 'übersicht', madoguchi:'Anlauf' + SHY + 'stellen', learn:'Gut zu wissen', set:'Einstel' + SHY + 'lungen' },
  langName: { ja:'Japanisch', en:'Englisch', fr:'Französisch', de:'Deutsch', dech:'Deutsch (Schweiz)', es:'Spanisch (Spanien)', esmx:'Spanisch (Mexiko)', escl:'Spanisch (Chile)', esar:'Spanisch (Argentinien)', esuy:'Spanisch (Uruguay)', esco:'Spanisch (Kolumbien)', nl:'Niederländisch', ko:'Koreanisch', zh:'Chinesisch', zhhk:'Chinesisch (Hongkong)', it:'Italienisch', sv:'Schwedisch', pt:'Portugiesisch (Brasilien)', ptpt:'Portugiesisch (Portugal)', ar:'Arabisch', hi:'Hindi', th:'Thailändisch', pl:'Polnisch', fil:'Filipino', tr:'Türkisch', idn:'Indonesisch' },   // „Auf ... anzeigen“
  common: {
    ok:'OK', cancel:'Abbrechen', save:'Speichern', del:'Löschen', back:'Zurück', close:'Schließen',
    yes:'Ja', no:'Nein', add:'Hinzufügen', edit:'Ändern', next:'Weiter', prev:'Vorherige', done:'Fertig',
    saved:'Gespeichert ✓', saveFail:'Speichern nicht möglich', storageFull:'Der Speicher ist voll, Speichern nicht möglich',
    deleted:'Gelöscht', delConfirm:'Wirklich löschen?', empty:'Noch nichts vorhanden',
    optional:'Sie müssen nicht alles ausfüllen.', today:'Heute',
    photo: {
      camera:'Foto aufnehmen', roll:'Foto auswählen',
      cropTitle:'Foto zuschneiden', cropHint:'Mit dem Finger oder den Pfeilen verschieben und die Größe mit dem Schieberegler ändern.',
      zoom:'Größe', panUp:'Nach oben', panDown:'Nach unten', panLeft:'Nach links', panRight:'Nach rechts',
      make:'Übernehmen', fail:'Das Foto konnte nicht geladen werden'
    }
  },
  set: {
    hNormal:'Grundeinstellungen',
    hBackup:'Smartphone wechseln (Sicherung)',
    fs:'Textgröße', fsSizes:['Normal','Groß','Sehr groß'],
    lang:'ことば / Language',
    theme:'Farbe', themes:['Grün','Hellblau','Weiß','Schwarz'],
    bgm:'Musik', bgms:['Keine','Grüner Klang','Blauer Klang'],
    sound:'Tippton', on:'AN', off:'AUS',
    country:'Land', countryPick:'Bitte auswählen',
    bkHint:'Wenn Sie ein neues Smartphone nutzen, tippen Sie auf „Exportieren“, um eine Datei zu speichern, und dann auf dem neuen Smartphone auf „Importieren“. Die Datei enthält nur Ihre Einstellungen, zum Beispiel Land, Sprache und Schriftgröße. Ihre Antworten und Texte sind nicht darin.',
    bkExport:'Exportieren', bkImport:'Importieren',
    exported:'Exportiert ✓', imported:'Importiert ✓', importFail:'Importieren nicht möglich',
    note:'Ihre Antworten und das, was Sie schreiben, werden nicht gespeichert (sie verschwinden, wenn Sie die App schließen oder zur Startseite zurückgehen). Gespeichert werden nur die Einstellungen. Es wird nichts verschickt.',
    privacy:'Datenschutzerklärung',
    credit:'Entwickelt von SOYOGI, einem Beratungsangebot für Pflege und Unterstützung'
  },
  guide: {
    title:'Anleitung', step:'{n} / {m}', start:'Verstanden', again:'Noch einmal ansehen',
    countryNote:'Die App zeigt Anlaufstellen und Informationen von öffentlichen Seiten des gewählten Landes. Sie können das Land später in den Einstellungen ändern.',
    countryNeed:'Bitte wählen Sie zuerst ein Land',
    urgent:'Mir geht es gerade schlecht',
    heads:[
      'Was diese App kann',
      'Das ist keine Diagnose',
      'Ihre Antworten werden nicht aufbewahrt',
      'Wenn es Ihnen so schlecht geht, dass Sie verschwinden möchten'
    ],
    bodies:[
      'Fassen Sie Ihre Sorgen in Worte und sehen Sie, wo Sie um Rat fragen können und welche Namen Fachleute prüfen können, wenn Sie sich beraten lassen.\nWählen Sie auf der Startseite das, was Ihrer Sorge am nächsten kommt. Danach kommen die Fragen einzeln.',
      'Wenn hier ein Name erscheint, heißt das nicht, dass Sie eine „Diagnose“ bekommen haben.\nAuch ohne den Namen einer Krankheit können Sie mit Ihren Sorgen, so wie sie sind, um Rat fragen.',
      'Ihre Antworten werden nirgendwohin geschickt und auch auf diesem Gerät nicht aufbewahrt (sie verschwinden, wenn Sie die App schließen oder zur Startseite zurückgehen).\nAufbewahrt werden nur Einstellungen wie Sprache und Textgröße.',
      'Über die Schaltfläche ganz oben auf der Startseite sehen Sie Anlaufstellen, die rund um die Uhr erreichbar sind.'
    ]
  },
  screen: {
    ui: {
      src:'{org} „{title}“ {url} (abgerufen am {date})',
      edited:', bearbeitet von SOYOGI',
      editedTr:', bearbeitet und übersetzt von SOYOGI',
      ref:', von SOYOGI in eigenen Worten nach dieser Seite geschrieben',
      quoted:', zitiert in einer Übersetzung von SOYOGI',
      quotedSame:', zitiert',
      upd:' (Stand der Seite: {upd})',
      updNone:' (kein Datum auf der Seite angegeben)',
      copy:'Kopieren', copied:'Kopiert', copyFail:'Kopieren nicht möglich',
      close:'Schließen',
      call:'{tel} anrufen',
      text:'SMS an {tel} senden',
      checked:'Stand: {date}. Nummern und Zeiten können sich ändern.',
      checkedOld:'Dieser Stand ist älter als 3 Monate. Bitte prüfen Sie die Nummer auf der offiziellen Seite.',
      soon:'In Vorbereitung',
      crisisBtn:'Es geht mir so schlecht, dass ich verschwinden möchte',
      crisisHead:'Wenn es Ihnen gerade schlecht geht',
      countryHead:'Anlaufstellen: {country}'
    },
    home: {
      title:'Auswählen',
      lead:'Wählen Sie das, was dem, was Sie gerade belastet, am nächsten kommt.',
      other:'Auch wenn Ihre Sorge zu keinem Punkt passt, können Sie damit, so wie sie ist, um Rat fragen.',
      labels:{
        mood:'Gedrückte Stimmung, keine Energie',
        anxiety:'Starke Sorgen oder Anspannung',
        repeat:'Schwer, mit Kontrollieren oder Wiederholen aufzuhören',
        after:'Ein schweres Erlebnis wirkt noch nach',
        sleep:'Schwierigkeiten mit dem Schlaf',
        eating:'Schwierigkeiten mit dem Essen',
        habit:'Schwer, mit Alkohol, Glücksspiel oder Videospielen aufzuhören',
        attention:'Schwierigkeiten mit Aufmerksamkeit oder Planung',
        social:'Schwierigkeiten mit Kontakten, Gewohnheiten oder Sinneseindrücken',
        reading:'Schwierigkeiten mit Lesen, Schreiben oder Rechnen',
        wave:'Starke Stimmungsschwankungen'
      }
    },
    flow: {
      step:'{n} / {m}', close:'Schließen', back:'Zurück', next:'Weiter',
      ownPh:'Selbst schreiben (eine Zeile, freiwillig)',
      linePh:'Eine Zeile (freiwillig)',
      optional:'Sie müssen nichts schreiben.',
      qScenes:'Wählen Sie, was oft vorkommt (so viel Sie möchten)',
      qRecent:'Wann ist es zuletzt vorgekommen?',
      qRecentNo:'Wann ist es nicht vorgekommen?',
      qSince:'Seit wann?',
      since:{
        w2:'Die letzten 1 bis 2 Wochen', m1:'Etwa einen Monat', m6:'Etwa ein halbes Jahr', y1:'Länger als ein Jahr',
        small:'Seit meinen ersten Lebensjahren', school:'Es war auch schon in meiner Schulzeit da', unknown:'Ich weiß es nicht'
      },
      qSpread:'Wo kommt es vor?',
      spread:{ one:'Nur in einer Art von Situation', many:'In vielen Situationen (zu Hause, Schule oder Arbeit, unterwegs)', unknown:'Ich weiß es nicht' },
      qDegree:'Wie sehr belastet es Sie?',
      degree:{ bit:'Ein wenig', much:'Ziemlich', very:'Sehr (der Alltag funktioniert nicht mehr)', effort:'Ich halte mit großer Mühe gerade noch durch' },
      qAsks:'Was wünschen Sie sich von den Menschen, an die Sie sich wenden? (so viel Sie möchten)',
      qOthers:'Haben Menschen in Ihrem Umfeld gesagt, dass Sie anders als sonst wirken oder es Ihnen schwerzufallen scheint?',
      others:{ yes:'Ja', no:'Nein', unknown:'Ich weiß es nicht' },
      gone:'Bitte wählen Sie Ihre Sorge noch einmal auf der Startseite.',
      toHome:'Zur Startseite'
    },
    result: {
      r1Head:'Meine Schwierigkeiten',
      card:{
        trouble:'Womit ich Schwierigkeiten habe', recent:'Wann es zuletzt vorkam', recentNo:'Wann es nicht vorkam', since:'Seit wann',
        spread:'Wo es vorkommt', degree:'Wie sehr es mich belastet', others:'Was Menschen in meinem Umfeld gesagt haben', asks:'Was ich mir wünsche'
      },
      cardSince:{
        w2:'Die letzten 1 bis 2 Wochen', m1:'Etwa einen Monat', m6:'Etwa ein halbes Jahr', y1:'Länger als ein Jahr',
        small:'Seit meinen ersten Lebensjahren', school:'Es war auch schon in meiner Schulzeit da', unknown:'Weiß ich nicht'
      },
      cardSpread:{ one:'Nur in einer Art von Situation', many:'In vielen Situationen (zu Hause, Schule oder Arbeit, unterwegs)', unknown:'Weiß ich nicht' },
      cardDegree:{ bit:'Ein wenig', much:'Ziemlich', very:'Sehr (der Alltag funktioniert nicht mehr)', effort:'Ich halte mit großer Mühe gerade noch durch' },
      cardOthers:{ yes:'Mir wurde gesagt, dass ich anders als sonst wirke oder es mir schwerzufallen scheint', no:'Das hat mir niemand gesagt', unknown:'Weiß ich nicht' },
      empty:'Noch nichts ausgewählt.',
      copy:'Kopieren', show:'Groß anzeigen',
      read:'Vorlesen', readStop:'Stopp',
      copied:'Kopiert. Nachdem Sie es in eine andere App eingefügt haben, können Sie es löschen.',
      noName:'Auch ohne den Namen einer Krankheit können Sie Ihre Sorgen genau so mitteilen.',
      mainLang:'Auf {lang} anzeigen',
      backLang:'Zurück zu meiner Sprache',
      junbi:'Einen Arztbesuch mit „Vor dem Arztbesuch“ vorbereiten (Notizen zu Ihren Sorgen, ein Zeitstrahl, alte Unterlagen)',
      back:'Zurück', next:'Weiter', prev:'Vorherige', home:'Zur Startseite',
      r2Head:'Anlaufstellen',
      meyasuHead:'Ein Anhaltspunkt, sich Rat zu holen (von einer öffentlichen Seite)',
      generalHead:'Von öffentlichen Seiten',
      yourAns:'Die Antworten, die Sie gewählt haben',
      ansSince:'Seit wann: {v}', ansDegree:'Wie sehr es Sie belastet: {v}', notChosen:'Nicht gewählt',
      same:'Wenn Sie finden, dass es dem Anhaltspunkt nahekommt, holen Sie sich gern Rat. Auch wenn Sie unsicher sind: Wenn es Ihnen schwerfällt, dürfen Sie um Rat fragen.',
      winHead:'Wo Sie um Rat fragen können',
      toNames:'Liste der Namen ansehen',
      r3Head:'Namen, die geprüft werden können, wenn Sie um Rat fragen',
      toLearn:'Lesen: „{h}“', toLearnNote:'Dort finden Sie auch Beispiele, wie Sie darum bitten können, freundlich mit Ihnen umzugehen.'
    },
    names: {
      title:'Namensübersicht',
      lead:'Wählen Sie eine Gruppe von Sorgen, um die Liste der Namen zu sehen, die geprüft werden können, wenn Sie um Rat fragen. Sie können sie ansehen, ohne Fragen zu beantworten.',
      back:'Zurück zu den Gruppen',
      pre:'Das sind Namen, die eine Ärztin, ein Arzt oder andere Fachleute prüfen können, wenn Sie um Rat fragen. Dieselbe Sorge kann ganz verschiedene Ursachen haben. Diese Liste heißt nicht, dass Sie eine „Diagnose“ bekommen haben. Auch wenn Sie um Rat fragen, wird manchmal kein Name vergeben.',
      howLead:'Dazu, wie Namen (Diagnosen) vergeben werden, steht auf einer Seite des japanischen Nationalen Zentrums für Neurologie und Psychiatrie:',
      notHere:'Es kann auch ein Name sein, der nicht auf dieser Liste steht.',
      noDoubt:'Bitte nutzen Sie diese Liste nicht, um an Menschen in Ihrem Umfeld zu zweifeln.'
    },
    madoguchi: {
      title:'Anlaufstellen',
      nowHead:'Wenn es Ihnen gerade schlecht geht (rund um die Uhr)',
      textHead:'Wenn Telefonieren schwerfällt: per Text',
      dayHead:'Tagsüber um Rat fragen'
    },
    learn: {
      title:'Gut zu wissen',
      step:'{n} / {m}', prev:'Vorherige', next:'Weiter',
      srcHead:'Quellen', allSrcHead:'Alle Quellen'
    }
  }
};

/* スイスのドイツ語(2026-11-20)。de を写し、ß を ss に(24 字)・„“ を « » に(8 組)直した表(CH07 表6・SPEC 36-3・ネイティブの点検なし) */
var dech = {
  app: { name:'From Worries to Help - SOYOGI', short:'From Worries to Help', tagline:'Sorgen in Worte fassen und einen Schritt zur Hilfe gehen.' },
  /* 下のナビは 375px で1つ 75px ほど。長い語は SHY(やわらかいハイフン・折れたときだけ「-」が出る)で折る(hyphens:auto はドイツ語の辞書が無い端末で効かない) */
  nav: { home:'Auswählen', names:'Namens' + SHY + 'übersicht', madoguchi:'Anlauf' + SHY + 'stellen', learn:'Gut zu wissen', set:'Einstel' + SHY + 'lungen' },
  langName: { ja:'Japanisch', en:'Englisch', fr:'Französisch', de:'Deutsch', dech:'Deutsch (Schweiz)', es:'Spanisch (Spanien)', esmx:'Spanisch (Mexiko)', escl:'Spanisch (Chile)', esar:'Spanisch (Argentinien)', esuy:'Spanisch (Uruguay)', esco:'Spanisch (Kolumbien)', nl:'Niederländisch', ko:'Koreanisch', zh:'Chinesisch', zhhk:'Chinesisch (Hongkong)', it:'Italienisch', sv:'Schwedisch', pt:'Portugiesisch (Brasilien)', ptpt:'Portugiesisch (Portugal)', ar:'Arabisch', hi:'Hindi', th:'Thailändisch', pl:'Polnisch', fil:'Filipino', tr:'Türkisch', idn:'Indonesisch' },   // «Auf ... anzeigen»
  common: {
    ok:'OK', cancel:'Abbrechen', save:'Speichern', del:'Löschen', back:'Zurück', close:'Schliessen',
    yes:'Ja', no:'Nein', add:'Hinzufügen', edit:'Ändern', next:'Weiter', prev:'Vorherige', done:'Fertig',
    saved:'Gespeichert ✓', saveFail:'Speichern nicht möglich', storageFull:'Der Speicher ist voll, Speichern nicht möglich',
    deleted:'Gelöscht', delConfirm:'Wirklich löschen?', empty:'Noch nichts vorhanden',
    optional:'Sie müssen nicht alles ausfüllen.', today:'Heute',
    photo: {
      camera:'Foto aufnehmen', roll:'Foto auswählen',
      cropTitle:'Foto zuschneiden', cropHint:'Mit dem Finger oder den Pfeilen verschieben und die Grösse mit dem Schieberegler ändern.',
      zoom:'Grösse', panUp:'Nach oben', panDown:'Nach unten', panLeft:'Nach links', panRight:'Nach rechts',
      make:'Übernehmen', fail:'Das Foto konnte nicht geladen werden'
    }
  },
  set: {
    hNormal:'Grundeinstellungen',
    hBackup:'Smartphone wechseln (Sicherung)',
    fs:'Textgrösse', fsSizes:['Normal','Gross','Sehr gross'],
    lang:'ことば / Language',
    theme:'Farbe', themes:['Grün','Hellblau','Weiss','Schwarz'],
    bgm:'Musik', bgms:['Keine','Grüner Klang','Blauer Klang'],
    sound:'Tippton', on:'AN', off:'AUS',
    country:'Land', countryPick:'Bitte auswählen',
    bkHint:'Wenn Sie ein neues Smartphone nutzen, tippen Sie auf «Exportieren», um eine Datei zu speichern, und dann auf dem neuen Smartphone auf «Importieren». Die Datei enthält nur Ihre Einstellungen, zum Beispiel Land, Sprache und Schriftgrösse. Ihre Antworten und Texte sind nicht darin.',
    bkExport:'Exportieren', bkImport:'Importieren',
    exported:'Exportiert ✓', imported:'Importiert ✓', importFail:'Importieren nicht möglich',
    note:'Ihre Antworten und das, was Sie schreiben, werden nicht gespeichert (sie verschwinden, wenn Sie die App schliessen oder zur Startseite zurückgehen). Gespeichert werden nur die Einstellungen. Es wird nichts verschickt.',
    privacy:'Datenschutzerklärung',
    credit:'Entwickelt von SOYOGI, einem Beratungsangebot für Pflege und Unterstützung'
  },
  guide: {
    title:'Anleitung', step:'{n} / {m}', start:'Verstanden', again:'Noch einmal ansehen',
    countryNote:'Die App zeigt Anlaufstellen und Informationen von öffentlichen Seiten des gewählten Landes. Sie können das Land später in den Einstellungen ändern.',
    countryNeed:'Bitte wählen Sie zuerst ein Land',
    urgent:'Mir geht es gerade schlecht',
    heads:[
      'Was diese App kann',
      'Das ist keine Diagnose',
      'Ihre Antworten werden nicht aufbewahrt',
      'Wenn es Ihnen so schlecht geht, dass Sie verschwinden möchten'
    ],
    bodies:[
      'Fassen Sie Ihre Sorgen in Worte und sehen Sie, wo Sie um Rat fragen können und welche Namen Fachleute prüfen können, wenn Sie sich beraten lassen.\nWählen Sie auf der Startseite das, was Ihrer Sorge am nächsten kommt. Danach kommen die Fragen einzeln.',
      'Wenn hier ein Name erscheint, heisst das nicht, dass Sie eine «Diagnose» bekommen haben.\nAuch ohne den Namen einer Krankheit können Sie mit Ihren Sorgen, so wie sie sind, um Rat fragen.',
      'Ihre Antworten werden nirgendwohin geschickt und auch auf diesem Gerät nicht aufbewahrt (sie verschwinden, wenn Sie die App schliessen oder zur Startseite zurückgehen).\nAufbewahrt werden nur Einstellungen wie Sprache und Textgrösse.',
      'Über die Schaltfläche ganz oben auf der Startseite sehen Sie Anlaufstellen, die rund um die Uhr erreichbar sind.'
    ]
  },
  screen: {
    ui: {
      src:'{org} «{title}» {url} (abgerufen am {date})',
      edited:', bearbeitet von SOYOGI',
      editedTr:', bearbeitet und übersetzt von SOYOGI',
      ref:', von SOYOGI in eigenen Worten nach dieser Seite geschrieben',
      quoted:', zitiert in einer Übersetzung von SOYOGI',
      quotedSame:', zitiert',
      upd:' (Stand der Seite: {upd})',
      updNone:' (kein Datum auf der Seite angegeben)',
      copy:'Kopieren', copied:'Kopiert', copyFail:'Kopieren nicht möglich',
      close:'Schliessen',
      call:'{tel} anrufen',
      text:'SMS an {tel} senden',
      checked:'Stand: {date}. Nummern und Zeiten können sich ändern.',
      checkedOld:'Dieser Stand ist älter als 3 Monate. Bitte prüfen Sie die Nummer auf der offiziellen Seite.',
      soon:'In Vorbereitung',
      crisisBtn:'Es geht mir so schlecht, dass ich verschwinden möchte',
      crisisHead:'Wenn es Ihnen gerade schlecht geht',
      countryHead:'Anlaufstellen: {country}'
    },
    home: {
      title:'Auswählen',
      lead:'Wählen Sie das, was dem, was Sie gerade belastet, am nächsten kommt.',
      other:'Auch wenn Ihre Sorge zu keinem Punkt passt, können Sie damit, so wie sie ist, um Rat fragen.',
      labels:{
        mood:'Gedrückte Stimmung, keine Energie',
        anxiety:'Starke Sorgen oder Anspannung',
        repeat:'Schwer, mit Kontrollieren oder Wiederholen aufzuhören',
        after:'Ein schweres Erlebnis wirkt noch nach',
        sleep:'Schwierigkeiten mit dem Schlaf',
        eating:'Schwierigkeiten mit dem Essen',
        habit:'Schwer, mit Alkohol, Glücksspiel oder Videospielen aufzuhören',
        attention:'Schwierigkeiten mit Aufmerksamkeit oder Planung',
        social:'Schwierigkeiten mit Kontakten, Gewohnheiten oder Sinneseindrücken',
        reading:'Schwierigkeiten mit Lesen, Schreiben oder Rechnen',
        wave:'Starke Stimmungsschwankungen'
      }
    },
    flow: {
      step:'{n} / {m}', close:'Schliessen', back:'Zurück', next:'Weiter',
      ownPh:'Selbst schreiben (eine Zeile, freiwillig)',
      linePh:'Eine Zeile (freiwillig)',
      optional:'Sie müssen nichts schreiben.',
      qScenes:'Wählen Sie, was oft vorkommt (so viel Sie möchten)',
      qRecent:'Wann ist es zuletzt vorgekommen?',
      qRecentNo:'Wann ist es nicht vorgekommen?',
      qSince:'Seit wann?',
      since:{
        w2:'Die letzten 1 bis 2 Wochen', m1:'Etwa einen Monat', m6:'Etwa ein halbes Jahr', y1:'Länger als ein Jahr',
        small:'Seit meinen ersten Lebensjahren', school:'Es war auch schon in meiner Schulzeit da', unknown:'Ich weiss es nicht'
      },
      qSpread:'Wo kommt es vor?',
      spread:{ one:'Nur in einer Art von Situation', many:'In vielen Situationen (zu Hause, Schule oder Arbeit, unterwegs)', unknown:'Ich weiss es nicht' },
      qDegree:'Wie sehr belastet es Sie?',
      degree:{ bit:'Ein wenig', much:'Ziemlich', very:'Sehr (der Alltag funktioniert nicht mehr)', effort:'Ich halte mit grosser Mühe gerade noch durch' },
      qAsks:'Was wünschen Sie sich von den Menschen, an die Sie sich wenden? (so viel Sie möchten)',
      qOthers:'Haben Menschen in Ihrem Umfeld gesagt, dass Sie anders als sonst wirken oder es Ihnen schwerzufallen scheint?',
      others:{ yes:'Ja', no:'Nein', unknown:'Ich weiss es nicht' },
      gone:'Bitte wählen Sie Ihre Sorge noch einmal auf der Startseite.',
      toHome:'Zur Startseite'
    },
    result: {
      r1Head:'Meine Schwierigkeiten',
      card:{
        trouble:'Womit ich Schwierigkeiten habe', recent:'Wann es zuletzt vorkam', recentNo:'Wann es nicht vorkam', since:'Seit wann',
        spread:'Wo es vorkommt', degree:'Wie sehr es mich belastet', others:'Was Menschen in meinem Umfeld gesagt haben', asks:'Was ich mir wünsche'
      },
      cardSince:{
        w2:'Die letzten 1 bis 2 Wochen', m1:'Etwa einen Monat', m6:'Etwa ein halbes Jahr', y1:'Länger als ein Jahr',
        small:'Seit meinen ersten Lebensjahren', school:'Es war auch schon in meiner Schulzeit da', unknown:'Weiss ich nicht'
      },
      cardSpread:{ one:'Nur in einer Art von Situation', many:'In vielen Situationen (zu Hause, Schule oder Arbeit, unterwegs)', unknown:'Weiss ich nicht' },
      cardDegree:{ bit:'Ein wenig', much:'Ziemlich', very:'Sehr (der Alltag funktioniert nicht mehr)', effort:'Ich halte mit grosser Mühe gerade noch durch' },
      cardOthers:{ yes:'Mir wurde gesagt, dass ich anders als sonst wirke oder es mir schwerzufallen scheint', no:'Das hat mir niemand gesagt', unknown:'Weiss ich nicht' },
      empty:'Noch nichts ausgewählt.',
      copy:'Kopieren', show:'Gross anzeigen',
      read:'Vorlesen', readStop:'Stopp',
      copied:'Kopiert. Nachdem Sie es in eine andere App eingefügt haben, können Sie es löschen.',
      noName:'Auch ohne den Namen einer Krankheit können Sie Ihre Sorgen genau so mitteilen.',
      mainLang:'Auf {lang} anzeigen',
      backLang:'Zurück zu meiner Sprache',
      junbi:'Einen Arztbesuch mit «Vor dem Arztbesuch» vorbereiten (Notizen zu Ihren Sorgen, ein Zeitstrahl, alte Unterlagen)',
      back:'Zurück', next:'Weiter', prev:'Vorherige', home:'Zur Startseite',
      r2Head:'Anlaufstellen',
      meyasuHead:'Ein Anhaltspunkt, sich Rat zu holen (von einer öffentlichen Seite)',
      generalHead:'Von öffentlichen Seiten',
      yourAns:'Die Antworten, die Sie gewählt haben',
      ansSince:'Seit wann: {v}', ansDegree:'Wie sehr es Sie belastet: {v}', notChosen:'Nicht gewählt',
      same:'Wenn Sie finden, dass es dem Anhaltspunkt nahekommt, holen Sie sich gern Rat. Auch wenn Sie unsicher sind: Wenn es Ihnen schwerfällt, dürfen Sie um Rat fragen.',
      winHead:'Wo Sie um Rat fragen können',
      toNames:'Liste der Namen ansehen',
      r3Head:'Namen, die geprüft werden können, wenn Sie um Rat fragen',
      toLearn:'Lesen: «{h}»', toLearnNote:'Dort finden Sie auch Beispiele, wie Sie darum bitten können, freundlich mit Ihnen umzugehen.'
    },
    names: {
      title:'Namensübersicht',
      lead:'Wählen Sie eine Gruppe von Sorgen, um die Liste der Namen zu sehen, die geprüft werden können, wenn Sie um Rat fragen. Sie können sie ansehen, ohne Fragen zu beantworten.',
      back:'Zurück zu den Gruppen',
      pre:'Das sind Namen, die eine Ärztin, ein Arzt oder andere Fachleute prüfen können, wenn Sie um Rat fragen. Dieselbe Sorge kann ganz verschiedene Ursachen haben. Diese Liste heisst nicht, dass Sie eine «Diagnose» bekommen haben. Auch wenn Sie um Rat fragen, wird manchmal kein Name vergeben.',
      howLead:'Dazu, wie Namen (Diagnosen) vergeben werden, steht auf einer Seite des japanischen Nationalen Zentrums für Neurologie und Psychiatrie:',
      notHere:'Es kann auch ein Name sein, der nicht auf dieser Liste steht.',
      noDoubt:'Bitte nutzen Sie diese Liste nicht, um an Menschen in Ihrem Umfeld zu zweifeln.'
    },
    madoguchi: {
      title:'Anlaufstellen',
      nowHead:'Wenn es Ihnen gerade schlecht geht (rund um die Uhr)',
      textHead:'Wenn Telefonieren schwerfällt: per Text',
      dayHead:'Tagsüber um Rat fragen'
    },
    learn: {
      title:'Gut zu wissen',
      step:'{n} / {m}', prev:'Vorherige', next:'Weiter',
      srcHead:'Quellen', allSrcHead:'Alle Quellen'
    }
  }
};

/* ============ es(2026-10-22 多国籍版・スペインの国と合わせて足す。アプリの正式名は英語名のまま。読み手は tú・引用符は « »(RAE がまず勧める形)・¿ ¡ を付ける) ============ */
var es = {
  app: { name:'From Worries to Help - SOYOGI', short:'From Worries to Help', tagline:'Poner en palabras lo que te preocupa y dar un paso hacia la ayuda.' },
  nav: { home:'Elegir', names:'Guía de nombres', madoguchi:'Dónde consultar', learn:'Conviene saber', set:'Ajustes' },
  langName: { ja:'japonés', en:'inglés', fr:'francés', de:'alemán', dech:'alemán (Suiza)', es:'español (España)', esmx:'español (México)', escl:'español (Chile)', esar:'español (Argentina)', esuy:'español (Uruguay)', esco:'español (Colombia)', nl:'neerlandés', ko:'coreano', zh:'chino', zhhk:'chino (Hong Kong)', it:'italiano', sv:'sueco', pt:'portugués (Brasil)', ptpt:'portugués (Portugal)', ar:'árabe', hi:'hindi', th:'tailandés', pl:'polaco', fil:'filipino', tr:'turco', idn:'indonesio' },   // «Mostrar en ...»
  common: {
    ok:'OK', cancel:'Cancelar', save:'Guardar', del:'Borrar', back:'Atrás', close:'Cerrar',
    yes:'Sí', no:'No', add:'Añadir', edit:'Cambiar', next:'Siguiente', prev:'Anterior', done:'Listo',
    saved:'Guardado ✓', saveFail:'No se ha podido guardar', storageFull:'No queda espacio; no se ha podido guardar',
    deleted:'Borrado', delConfirm:'¿Seguro que quieres borrarlo?', empty:'Todavía no hay nada',
    optional:'No hace falta rellenarlo todo.', today:'Hoy',
    photo: {
      camera:'Hacer una foto', roll:'Elegir una foto',
      cropTitle:'Recortar la foto', cropHint:'Muévela con el dedo o con las flechas y cambia el tamaño con el control deslizante.',
      zoom:'Tamaño', panUp:'Arriba', panDown:'Abajo', panLeft:'Izquierda', panRight:'Derecha',
      make:'Usar esta', fail:'No se ha podido cargar la foto'
    }
  },
  set: {
    hNormal:'Ajustes básicos',
    hBackup:'Cambiar de móvil (copia de seguridad)',
    fs:'Tamaño del texto', fsSizes:['Normal','Grande','Muy grande'],
    lang:'ことば / Language',
    theme:'Color', themes:['Verde','Azul claro','Blanco','Negro'],
    bgm:'Música', bgms:['Ninguna','Sonido verde','Sonido azul'],
    sound:'Sonido al tocar', on:'Activado', off:'Desactivado',
    country:'País', countryPick:'Elige uno',
    bkHint:'Si cambias de móvil, toca «Exportar» para guardar un archivo y, en el móvil nuevo, toca «Importar». El archivo solo guarda tus ajustes, como el país, el idioma y el tamaño del texto. Tus respuestas y lo que escribiste no están en él.',
    bkExport:'Exportar', bkImport:'Importar',
    exported:'Exportado ✓', imported:'Importado ✓', importFail:'No se ha podido importar',
    note:'Tus respuestas y lo que escribas no se guardan (desaparecen al cerrar la app o al volver al inicio). Solo se guardan los ajustes. No se envía nada a ningún sitio.',
    privacy:'Política de privacidad',
    credit:'Desarrollado por SOYOGI, un servicio de consulta sobre cuidados y apoyo'
  },
  guide: {
    title:'Cómo se usa', step:'{n} / {m}', start:'Entendido', again:'Ver otra vez',
    countryNote:'La app muestra lugares de ayuda e información de páginas públicas del país que elijas. Puedes cambiarlo después en Ajustes.',
    countryNeed:'Primero elige un país',
    urgent:'Lo estoy pasando mal ahora',
    heads:[
      'Qué puedes hacer con esta app',
      'Esto no es un diagnóstico',
      'Tus respuestas no se guardan',
      'Si te sientes tan mal que quieres desaparecer'
    ],
    bodies:[
      'Pon en palabras lo que te preocupa y mira dónde puedes pedir ayuda y qué nombres pueden comprobar los profesionales cuando consultes.\nEn el inicio, elige lo que más se parezca a lo que te pasa. Después, las preguntas salen de una en una.',
      'Que aparezca aquí un nombre no quiere decir que tengas un «diagnóstico».\nAunque no tengas el nombre de una enfermedad, puedes pedir ayuda con lo que te preocupa, tal como es.',
      'Tus respuestas no se envían a ningún sitio y tampoco se guardan en este dispositivo (desaparecen al cerrar la app o al volver al inicio).\nSolo se guardan ajustes como el idioma y el tamaño del texto.',
      'Con el botón de arriba del todo en el inicio, puedes ver lugares de ayuda que atienden las 24 horas.'
    ]
  },
  screen: {
    ui: {
      src:'{org} «{title}» {url} (consultado el {date})',
      edited:', adaptado por SOYOGI',
      editedTr:', adaptado y traducido por SOYOGI',
      ref:', escrito por SOYOGI con sus propias palabras a partir de esta página',
      quoted:', citado en una traducción de SOYOGI',
      quotedSame:', citado',
      upd:' (página actualizada el {upd})',
      updNone:' (la página no indica fecha de actualización)',
      copy:'Copiar', copied:'Copiado', copyFail:'No se ha podido copiar',
      close:'Cerrar',
      call:'Llamar al {tel}',
      text:'Enviar un SMS al {tel}',
      checked:'Consultado el {date}. Los números y los horarios pueden cambiar.',
      checkedOld:'Han pasado más de 3 meses desde esa fecha. Comprueba el número en la página oficial.',
      soon:'En preparación',
      crisisBtn:'Me siento tan mal que quiero desaparecer',
      crisisHead:'Si ahora lo estás pasando mal',
      countryHead:'Lugares de ayuda: {country}'
    },
    home: {
      title:'Elegir',
      lead:'Elige lo que más se parezca a lo que te preocupa ahora.',
      other:'Aunque lo que te pasa no encaje en ninguna de estas opciones, puedes pedir ayuda tal como es.',
      labels:{
        mood:'Ánimo bajo, sin energía',
        anxiety:'Mucha preocupación o tensión',
        repeat:'Me cuesta dejar de comprobar o de repetir',
        after:'Una experiencia dura me sigue afectando',
        sleep:'Dificultades con el sueño',
        eating:'Dificultades con la comida',
        habit:'Me cuesta dejar el alcohol, las apuestas o los videojuegos',
        attention:'Dificultades de atención u organización',
        social:'Dificultades con el trato, las rutinas o los sentidos',
        reading:'Dificultades para leer, escribir o calcular',
        wave:'Grandes altibajos de ánimo'
      }
    },
    flow: {
      step:'{n} / {m}', close:'Cerrar', back:'Atrás', next:'Siguiente',
      ownPh:'Escríbelo tú (una línea, si quieres)',
      linePh:'Una línea (si quieres)',
      optional:'No hace falta que escribas nada.',
      qScenes:'Elige lo que te pasa a menudo (todo lo que quieras)',
      qRecent:'¿Cuándo pasó la última vez?',
      qRecentNo:'¿Cuándo no pasó?',
      qSince:'¿Desde cuándo?',
      since:{
        w2:'Las últimas 1 o 2 semanas', m1:'Más o menos un mes', m6:'Más o menos medio año', y1:'Más de un año',
        small:'Desde mis primeros años', school:'Ya estaba cuando iba al colegio', unknown:'No lo sé'
      },
      qSpread:'¿Dónde pasa?',
      spread:{ one:'Solo en un ámbito', many:'En varios ámbitos (en casa, en clase o en el trabajo, fuera)', unknown:'No lo sé' },
      qDegree:'¿Cuánto te afecta?',
      degree:{ bit:'Un poco', much:'Bastante', very:'Mucho (el día a día ya no funciona)', effort:'Aguanto a duras penas, con mucho esfuerzo' },
      qAsks:'¿Hay algo que te gustaría que hicieran las personas a las que consultes? (todo lo que quieras)',
      qOthers:'¿Alguien de tu entorno te ha dicho que te nota diferente o que parece que lo estás pasando mal?',
      others:{ yes:'Sí', no:'No', unknown:'No lo sé' },
      gone:'Vuelve a elegir en el inicio lo que te preocupa.',
      toHome:'Ir al inicio'
    },
    result: {
      r1Head:'Mis dificultades',
      card:{
        trouble:'Con qué tengo dificultades', recent:'La última vez que pasó', recentNo:'Una vez que no pasó', since:'Desde cuándo',
        spread:'Dónde pasa', degree:'Cuánto me afecta', others:'Lo que me han dicho en mi entorno', asks:'Lo que me gustaría'
      },
      cardSince:{
        w2:'Las últimas 1 o 2 semanas', m1:'Más o menos un mes', m6:'Más o menos medio año', y1:'Más de un año',
        small:'Desde mis primeros años', school:'Ya estaba cuando iba al colegio', unknown:'No lo sé'
      },
      cardSpread:{ one:'Solo en un ámbito', many:'En varios ámbitos (en casa, en clase o en el trabajo, fuera)', unknown:'No lo sé' },
      cardDegree:{ bit:'Un poco', much:'Bastante', very:'Mucho (el día a día ya no funciona)', effort:'Aguanto a duras penas, con mucho esfuerzo' },
      cardOthers:{ yes:'Me han dicho que me notan diferente o que parece que lo estoy pasando mal', no:'Nadie me lo ha dicho', unknown:'No lo sé' },
      empty:'Todavía no has elegido nada.',
      copy:'Copiar', show:'Mostrar en grande',
      read:'Leer en voz alta', readStop:'Parar',
      copied:'Copiado. Cuando lo hayas pegado en otra app, puedes borrarlo.',
      noName:'Aunque no tengas el nombre de una enfermedad, puedes contar lo que te pasa tal como está aquí.',
      mainLang:'Mostrar en {lang}',
      backLang:'Volver a mi idioma',
      junbi:'Preparar la visita con «Antes de la consulta» (notas sobre lo que te preocupa, una línea del tiempo, documentos antiguos)',
      back:'Atrás', next:'Siguiente', prev:'Anterior', home:'Ir al inicio',
      r2Head:'Dónde consultar',
      meyasuHead:'Una orientación para pedir ayuda (de una página pública)',
      generalHead:'De páginas públicas',
      yourAns:'Las respuestas que elegiste',
      ansSince:'Desde cuándo: {v}', ansDegree:'Cuánto te afecta: {v}', notChosen:'Sin elegir',
      same:'Si te parece que se acerca a la orientación, plantéate pedir ayuda. Aunque tengas dudas, si lo estás pasando mal, puedes consultar.',
      winHead:'Dónde puedes pedir ayuda',
      toNames:'Ver la lista de nombres',
      r3Head:'Nombres que se pueden comprobar cuando pides ayuda',
      toLearn:'Leer: «{h}»', toLearnNote:'También hay ejemplos de cómo pedir que te traten con amabilidad.'
    },
    names: {
      title:'Guía de nombres',
      lead:'Elige un grupo de preocupaciones para ver la lista de nombres que se pueden comprobar cuando pides ayuda. Puedes verla sin responder a ninguna pregunta.',
      back:'Volver a los grupos',
      pre:'Son nombres que pueden comprobar los profesionales de la salud cuando pides ayuda. Una misma preocupación puede tener causas muy distintas. Esta lista no quiere decir que tengas un «diagnóstico». Aunque pidas ayuda, puede que no te den ningún nombre.',
      howLead:'Sobre cómo se ponen los nombres (diagnósticos), una página del Centro Nacional de Neurología y Psiquiatría de Japón dice:',
      notHere:'También puede ser un nombre que no está en esta lista.',
      noDoubt:'No uses esta lista para dudar de las personas de tu entorno.'
    },
    madoguchi: {
      title:'Dónde consultar',
      nowHead:'Si ahora lo estás pasando mal (24 horas)',
      textHead:'Si llamar te cuesta: por mensaje de texto',
      dayHead:'Consultar durante el día'
    },
    learn: {
      title:'Conviene saber',
      step:'{n} / {m}', prev:'Anterior', next:'Siguiente',
      srcHead:'Fuentes', allSrcHead:'Todas las fuentes'
    }
  }
};

/* ============ esmx(2026-11-13 多国籍版・メキシコの国と合わせて足す。メキシコのスペイン語 es-MX。SPEC_V1 28-2・MX07 表6。
   スペインの es を写し、メキシコの言い方に直した(celular・Configuración・Agregar・la estás pasando mal ほか 38 か所)。読み手は tú・引用符は “ ”。ダッシュなし。ネイティブの点検は受けていない ============ */
var esmx = {
  app: { name:'From Worries to Help - SOYOGI', short:'From Worries to Help', tagline:'Poner en palabras lo que te preocupa y dar un paso hacia la ayuda.' },
  nav: { home:'Elegir', names:'Guía de nombres', madoguchi:'Dónde consultar', learn:'Conviene saber', set:'Configu' + SHY + 'ración' },
  langName: { ja:'japonés', en:'inglés', fr:'francés', de:'alemán', dech:'alemán (Suiza)', es:'español (España)', esmx:'español (México)', escl:'español (Chile)', esar:'español (Argentina)', esuy:'español (Uruguay)', esco:'español (Colombia)', nl:'neerlandés', ko:'coreano', zh:'chino', zhhk:'chino (Hong Kong)', it:'italiano', sv:'sueco', pt:'portugués (Brasil)', ptpt:'portugués (Portugal)', ar:'árabe', hi:'hindi', th:'tailandés', pl:'polaco', fil:'filipino', tr:'turco', idn:'indonesio' },   // “Mostrar en ...”
  common: {
    ok:'OK', cancel:'Cancelar', save:'Guardar', del:'Borrar', back:'Atrás', close:'Cerrar',
    yes:'Sí', no:'No', add:'Agregar', edit:'Cambiar', next:'Siguiente', prev:'Anterior', done:'Listo',
    saved:'Guardado ✓', saveFail:'No se pudo guardar', storageFull:'No queda espacio; no se pudo guardar',
    deleted:'Borrado', delConfirm:'¿Seguro que quieres borrarlo?', empty:'Todavía no hay nada',
    optional:'No hace falta llenarlo todo.', today:'Hoy',
    photo: {
      camera:'Tomar una foto', roll:'Elegir una foto',
      cropTitle:'Recortar la foto', cropHint:'Muévela con el dedo o con las flechas y cambia el tamaño con el control deslizante.',
      zoom:'Tamaño', panUp:'Arriba', panDown:'Abajo', panLeft:'Izquierda', panRight:'Derecha',
      make:'Usar esta', fail:'No se pudo cargar la foto'
    }
  },
  set: {
    hNormal:'Configuración básica',
    hBackup:'Cambiar de celular (respaldo)',
    fs:'Tamaño del texto', fsSizes:['Normal','Grande','Muy grande'],
    lang:'ことば / Language',
    theme:'Color', themes:['Verde','Azul claro','Blanco','Negro'],
    bgm:'Música', bgms:['Ninguna','Sonido verde','Sonido azul'],
    sound:'Sonido al tocar', on:'Activado', off:'Desactivado',
    country:'País', countryPick:'Elige uno',
    bkHint:'Si cambias de celular, toca “Exportar” para guardar un archivo y, en el celular nuevo, toca “Importar”. El archivo solo guarda tu configuración, como el país, el idioma y el tamaño del texto. Tus respuestas y lo que escribiste no están en él.',
    bkExport:'Exportar', bkImport:'Importar',
    exported:'Exportado ✓', imported:'Importado ✓', importFail:'No se pudo importar',
    note:'Tus respuestas y lo que escribas no se guardan (desaparecen al cerrar la app o al volver al inicio). Solo se guarda la configuración. No se envía nada a ningún lado.',
    privacy:'Política de privacidad',
    credit:'Desarrollado por SOYOGI, un servicio de consulta sobre cuidados y apoyo'
  },
  guide: {
    title:'Cómo se usa', step:'{n} / {m}', start:'Entendido', again:'Ver otra vez',
    countryNote:'La app muestra lugares de ayuda e información de páginas públicas del país que elijas. Puedes cambiarlo después en Configuración.',
    countryNeed:'Primero elige un país',
    urgent:'Ahora me siento muy mal',
    heads:[
      'Qué puedes hacer con esta app',
      'Esto no es un diagnóstico',
      'Tus respuestas no se guardan',
      'Si te sientes tan mal que quieres desaparecer'
    ],
    bodies:[
      'Pon en palabras lo que te preocupa y mira dónde puedes pedir ayuda y qué nombres pueden revisar los profesionales cuando consultes.\nEn el inicio, elige lo que más se parezca a lo que te pasa. Después, las preguntas salen de una en una.',
      'Que aparezca aquí un nombre no quiere decir que tengas un “diagnóstico”.\nAunque no tengas el nombre de una enfermedad, puedes pedir ayuda con lo que te preocupa, tal como es.',
      'Tus respuestas no se envían a ningún lado y tampoco se guardan en este dispositivo (desaparecen al cerrar la app o al volver al inicio).\nSolo se guarda la configuración, como el idioma y el tamaño del texto.',
      'Con el botón de arriba del todo en el inicio, puedes ver lugares de ayuda que atienden las 24 horas.'
    ]
  },
  screen: {
    ui: {
      src:'{org} “{title}” {url} (consultado el {date})',
      edited:', adaptado por SOYOGI',
      editedTr:', adaptado y traducido por SOYOGI',
      ref:', escrito por SOYOGI con sus propias palabras a partir de esta página',
      quoted:', citado en una traducción de SOYOGI',
      quotedSame:', citado',
      upd:' (fecha que muestra la página: {upd})',
      updNone:' (la página no muestra una fecha)',
      copy:'Copiar', copied:'Copiado', copyFail:'No se pudo copiar',
      close:'Cerrar',
      call:'Llamar al {tel}',
      text:'Enviar un SMS al {tel}',
      checked:'Consultado el {date}. Los números y los horarios pueden cambiar.',
      checkedOld:'Pasaron más de 3 meses desde esa fecha. Revisa el número en la página oficial.',
      soon:'En preparación',
      crisisBtn:'Me siento tan mal que quiero desaparecer',
      crisisHead:'Si ahora te sientes muy mal',
      countryHead:'Lugares de ayuda: {country}'
    },
    home: {
      title:'Elegir',
      lead:'Elige lo que más se parezca a lo que te preocupa ahora.',
      other:'Aunque lo que te pasa no encaje en ninguna de estas opciones, puedes pedir ayuda tal como es.',
      labels:{
        mood:'Ánimo bajo, sin energía',
        anxiety:'Mucha preocupación o tensión',
        repeat:'Me cuesta dejar de revisar o de repetir',
        after:'Una experiencia dura me sigue afectando',
        sleep:'Dificultades con el sueño',
        eating:'Dificultades con la comida',
        habit:'Me cuesta dejar el alcohol, las apuestas o los videojuegos',
        attention:'Dificultades de atención u organización',
        social:'Dificultades con el trato, las rutinas o los sentidos',
        reading:'Dificultades para leer, escribir o calcular',
        wave:'Grandes altibajos de ánimo'
      }
    },
    flow: {
      step:'{n} / {m}', close:'Cerrar', back:'Atrás', next:'Siguiente',
      ownPh:'Escríbelo tú (una línea, si quieres)',
      linePh:'Una línea (si quieres)',
      optional:'No hace falta que escribas nada.',
      qScenes:'Elige lo que te pasa a menudo (todo lo que quieras)',
      qRecent:'¿Cuándo pasó la última vez?',
      qRecentNo:'¿Cuándo no pasó?',
      qSince:'¿Desde cuándo?',
      since:{
        w2:'Las últimas 1 o 2 semanas', m1:'Más o menos un mes', m6:'Más o menos medio año', y1:'Más de un año',
        small:'Desde mis primeros años', school:'Ya estaba cuando iba a la escuela', unknown:'No lo sé'
      },
      qSpread:'¿Dónde pasa?',
      spread:{ one:'Solo en un ámbito', many:'En varios ámbitos (en casa, en clase o en el trabajo, afuera)', unknown:'No lo sé' },
      qDegree:'¿Cuánto te afecta?',
      degree:{ bit:'Un poco', much:'Bastante', very:'Mucho (el día a día ya no funciona)', effort:'Aguanto a duras penas, con mucho esfuerzo' },
      qAsks:'¿Hay algo que te gustaría que hicieran las personas a las que consultes? (todo lo que quieras)',
      qOthers:'¿Alguien de tu entorno te ha dicho que te nota diferente o que parece que la estás pasando mal?',
      others:{ yes:'Sí', no:'No', unknown:'No lo sé' },
      gone:'Vuelve a elegir en el inicio lo que te preocupa.',
      toHome:'Ir al inicio'
    },
    result: {
      r1Head:'Mis dificultades',
      card:{
        trouble:'Con qué tengo dificultades', recent:'La última vez que pasó', recentNo:'Una vez que no pasó', since:'Desde cuándo',
        spread:'Dónde pasa', degree:'Cuánto me afecta', others:'Lo que me han dicho en mi entorno', asks:'Lo que me gustaría'
      },
      cardSince:{
        w2:'Las últimas 1 o 2 semanas', m1:'Más o menos un mes', m6:'Más o menos medio año', y1:'Más de un año',
        small:'Desde mis primeros años', school:'Ya estaba cuando iba a la escuela', unknown:'No lo sé'
      },
      cardSpread:{ one:'Solo en un ámbito', many:'En varios ámbitos (en casa, en clase o en el trabajo, afuera)', unknown:'No lo sé' },
      cardDegree:{ bit:'Un poco', much:'Bastante', very:'Mucho (el día a día ya no funciona)', effort:'Aguanto a duras penas, con mucho esfuerzo' },
      cardOthers:{ yes:'Me han dicho que me notan diferente o que parece que la estoy pasando mal', no:'Nadie me lo ha dicho', unknown:'No lo sé' },
      empty:'Todavía no has elegido nada.',
      copy:'Copiar', show:'Mostrar en grande',
      read:'Leer en voz alta', readStop:'Parar',
      copied:'Copiado. Cuando lo hayas pegado en otra app, puedes borrarlo.',
      noName:'Aunque no tengas el nombre de una enfermedad, puedes contar lo que te pasa tal como está aquí.',
      mainLang:'Mostrar en {lang}',
      backLang:'Volver a mi idioma',
      junbi:'Preparar la visita con “Antes de la consulta” (notas sobre lo que te preocupa, una línea del tiempo, documentos antiguos)',
      back:'Atrás', next:'Siguiente', prev:'Anterior', home:'Ir al inicio',
      r2Head:'Dónde consultar',
      meyasuHead:'Una orientación para pedir ayuda (de una página pública)',
      generalHead:'De páginas públicas',
      yourAns:'Las respuestas que elegiste',
      ansSince:'Desde cuándo: {v}', ansDegree:'Cuánto te afecta: {v}', notChosen:'Sin elegir',
      same:'Si te parece que se acerca a la orientación, considera pedir ayuda. Aunque tengas dudas, si la estás pasando mal, puedes consultar.',
      winHead:'Dónde puedes pedir ayuda',
      toNames:'Ver la lista de nombres',
      r3Head:'Nombres que se pueden revisar cuando pides ayuda',
      toLearn:'Leer: “{h}”', toLearnNote:'También hay ejemplos de cómo pedir que te traten con amabilidad.'
    },
    names: {
      title:'Guía de nombres',
      lead:'Elige un grupo de preocupaciones para ver la lista de nombres que se pueden revisar cuando pides ayuda. Puedes verla sin responder a ninguna pregunta.',
      back:'Volver a los grupos',
      pre:'Son nombres que pueden revisar los profesionales de la salud cuando pides ayuda. Una misma preocupación puede tener causas muy distintas. Esta lista no quiere decir que tengas un “diagnóstico”. Aunque pidas ayuda, puede que no te den ningún nombre.',
      howLead:'Sobre cómo se ponen los nombres (diagnósticos), una página del Centro Nacional de Neurología y Psiquiatría de Japón dice:',
      notHere:'También puede ser un nombre que no está en esta lista.',
      noDoubt:'No uses esta lista para dudar de las personas de tu entorno.'
    },
    madoguchi: {
      title:'Dónde consultar',
      nowHead:'Si ahora te sientes muy mal (24 horas)',
      textHead:'Si llamar te cuesta: por mensaje de texto',
      dayHead:'Consultar durante el día'
    },
    learn: {
      title:'Conviene saber',
      step:'{n} / {m}', prev:'Anterior', next:'Siguiente',
      srcHead:'Fuentes', allSrcHead:'Todas las fuentes'
    }
  }
};

/* ============ nl(2026-10-28 多国籍版・オランダの国と合わせて足す。アプリの正式名は英語名のまま。読み手は je(心の健康の国・RIVM の一般向けの文と同じ=SPEC_V1 14-1)・引用符は ‘…’(Rijksoverheid の書き方)。
   下のナビの長い語は SHY で折る(ドイツと同じ・375px)。countryNote は国とことばを選ぶ前に「この端末にだけ残す」と知らせる(ACM の「使う前に知らせる」=N01 照合 (7)・SPEC_V1 14-6) ============ */
/* チリのスペイン語(2026-11-18)。メキシコの esmx を写した表(tú・vos は使わない)。チリだけで直す語はここで直す */
var escl = {
  app: { name:'From Worries to Help - SOYOGI', short:'From Worries to Help', tagline:'Poner en palabras lo que te preocupa y dar un paso hacia la ayuda.' },
  nav: { home:'Elegir', names:'Guía de nombres', madoguchi:'Dónde consultar', learn:'Conviene saber', set:'Configu' + SHY + 'ración' },
  langName: { ja:'japonés', en:'inglés', fr:'francés', de:'alemán', dech:'alemán (Suiza)', es:'español (España)', esmx:'español (México)', escl:'español (Chile)', esar:'español (Argentina)', esuy:'español (Uruguay)', esco:'español (Colombia)', nl:'neerlandés', ko:'coreano', zh:'chino', zhhk:'chino (Hong Kong)', it:'italiano', sv:'sueco', pt:'portugués (Brasil)', ptpt:'portugués (Portugal)', ar:'árabe', hi:'hindi', th:'tailandés', pl:'polaco', fil:'filipino', tr:'turco', idn:'indonesio' },   // “Mostrar en ...”
  common: {
    ok:'OK', cancel:'Cancelar', save:'Guardar', del:'Borrar', back:'Atrás', close:'Cerrar',
    yes:'Sí', no:'No', add:'Agregar', edit:'Cambiar', next:'Siguiente', prev:'Anterior', done:'Listo',
    saved:'Guardado ✓', saveFail:'No se pudo guardar', storageFull:'No queda espacio; no se pudo guardar',
    deleted:'Borrado', delConfirm:'¿Seguro que quieres borrarlo?', empty:'Todavía no hay nada',
    optional:'No hace falta llenarlo todo.', today:'Hoy',
    photo: {
      camera:'Tomar una foto', roll:'Elegir una foto',
      cropTitle:'Recortar la foto', cropHint:'Muévela con el dedo o con las flechas y cambia el tamaño con el control deslizante.',
      zoom:'Tamaño', panUp:'Arriba', panDown:'Abajo', panLeft:'Izquierda', panRight:'Derecha',
      make:'Usar esta', fail:'No se pudo cargar la foto'
    }
  },
  set: {
    hNormal:'Configuración básica',
    hBackup:'Cambiar de celular (respaldo)',
    fs:'Tamaño del texto', fsSizes:['Normal','Grande','Muy grande'],
    lang:'ことば / Language',
    theme:'Color', themes:['Verde','Azul claro','Blanco','Negro'],
    bgm:'Música', bgms:['Ninguna','Sonido verde','Sonido azul'],
    sound:'Sonido al tocar', on:'Activado', off:'Desactivado',
    country:'País', countryPick:'Elige uno',
    bkHint:'Si cambias de celular, toca “Exportar” para guardar un archivo y, en el celular nuevo, toca “Importar”. El archivo solo guarda tu configuración, como el país, el idioma y el tamaño del texto. Tus respuestas y lo que escribiste no están en él.',
    bkExport:'Exportar', bkImport:'Importar',
    exported:'Exportado ✓', imported:'Importado ✓', importFail:'No se pudo importar',
    note:'Tus respuestas y lo que escribas no se guardan (desaparecen al cerrar la app o al volver al inicio). Solo se guarda la configuración. No se envía nada a ningún lado.',
    privacy:'Política de privacidad',
    credit:'Desarrollado por SOYOGI, un servicio de consulta sobre cuidados y apoyo'
  },
  guide: {
    title:'Cómo se usa', step:'{n} / {m}', start:'Entendido', again:'Ver otra vez',
    countryNote:'La app muestra lugares de ayuda e información de páginas públicas del país que elijas. Puedes cambiarlo después en Configuración.',
    countryNeed:'Primero elige un país',
    urgent:'Ahora me siento muy mal',
    heads:[
      'Qué puedes hacer con esta app',
      'Esto no es un diagnóstico',
      'Tus respuestas no se guardan',
      'Si te sientes tan mal que quieres desaparecer'
    ],
    bodies:[
      'Pon en palabras lo que te preocupa y mira dónde puedes pedir ayuda y qué nombres pueden revisar los profesionales cuando consultes.\nEn el inicio, elige lo que más se parezca a lo que te pasa. Después, las preguntas salen de una en una.',
      'Que aparezca aquí un nombre no quiere decir que tengas un “diagnóstico”.\nAunque no tengas el nombre de una enfermedad, puedes pedir ayuda con lo que te preocupa, tal como es.',
      'Tus respuestas no se envían a ningún lado y tampoco se guardan en este dispositivo (desaparecen al cerrar la app o al volver al inicio).\nSolo se guarda la configuración, como el idioma y el tamaño del texto.',
      'Con el botón de arriba del todo en el inicio, puedes ver lugares de ayuda que atienden las 24 horas.'
    ]
  },
  screen: {
    ui: {
      src:'{org} “{title}” {url} (consultado el {date})',
      edited:', adaptado por SOYOGI',
      editedTr:', adaptado y traducido por SOYOGI',
      ref:', escrito por SOYOGI con sus propias palabras a partir de esta página',
      quoted:', citado en una traducción de SOYOGI',
      quotedSame:', citado',
      upd:' (fecha que muestra la página: {upd})',
      updNone:' (la página no muestra una fecha)',
      copy:'Copiar', copied:'Copiado', copyFail:'No se pudo copiar',
      close:'Cerrar',
      call:'Llamar al {tel}',
      text:'Enviar un SMS al {tel}',
      checked:'Consultado el {date}. Los números y los horarios pueden cambiar.',
      checkedOld:'Pasaron más de 3 meses desde esa fecha. Revisa el número en la página oficial.',
      soon:'En preparación',
      crisisBtn:'Me siento tan mal que quiero desaparecer',
      crisisHead:'Si ahora te sientes muy mal',
      countryHead:'Lugares de ayuda: {country}'
    },
    home: {
      title:'Elegir',
      lead:'Elige lo que más se parezca a lo que te preocupa ahora.',
      other:'Aunque lo que te pasa no encaje en ninguna de estas opciones, puedes pedir ayuda tal como es.',
      labels:{
        mood:'Ánimo bajo, sin energía',
        anxiety:'Mucha preocupación o tensión',
        repeat:'Me cuesta dejar de revisar o de repetir',
        after:'Una experiencia dura me sigue afectando',
        sleep:'Dificultades con el sueño',
        eating:'Dificultades con la comida',
        habit:'Me cuesta dejar el alcohol, las apuestas o los videojuegos',
        attention:'Dificultades de atención u organización',
        social:'Dificultades con el trato, las rutinas o los sentidos',
        reading:'Dificultades para leer, escribir o calcular',
        wave:'Grandes altibajos de ánimo'
      }
    },
    flow: {
      step:'{n} / {m}', close:'Cerrar', back:'Atrás', next:'Siguiente',
      ownPh:'Escríbelo tú (una línea, si quieres)',
      linePh:'Una línea (si quieres)',
      optional:'No hace falta que escribas nada.',
      qScenes:'Elige lo que te pasa a menudo (todo lo que quieras)',
      qRecent:'¿Cuándo pasó la última vez?',
      qRecentNo:'¿Cuándo no pasó?',
      qSince:'¿Desde cuándo?',
      since:{
        w2:'Las últimas 1 o 2 semanas', m1:'Más o menos un mes', m6:'Más o menos medio año', y1:'Más de un año',
        small:'Desde mis primeros años', school:'Ya estaba cuando iba a la escuela', unknown:'No lo sé'
      },
      qSpread:'¿Dónde pasa?',
      spread:{ one:'Solo en un ámbito', many:'En varios ámbitos (en casa, en clase o en el trabajo, afuera)', unknown:'No lo sé' },
      qDegree:'¿Cuánto te afecta?',
      degree:{ bit:'Un poco', much:'Bastante', very:'Mucho (el día a día ya no funciona)', effort:'Aguanto a duras penas, con mucho esfuerzo' },
      qAsks:'¿Hay algo que te gustaría que hicieran las personas a las que consultes? (todo lo que quieras)',
      qOthers:'¿Alguien de tu entorno te ha dicho que te nota diferente o que parece que la estás pasando mal?',
      others:{ yes:'Sí', no:'No', unknown:'No lo sé' },
      gone:'Vuelve a elegir en el inicio lo que te preocupa.',
      toHome:'Ir al inicio'
    },
    result: {
      r1Head:'Mis dificultades',
      card:{
        trouble:'Con qué tengo dificultades', recent:'La última vez que pasó', recentNo:'Una vez que no pasó', since:'Desde cuándo',
        spread:'Dónde pasa', degree:'Cuánto me afecta', others:'Lo que me han dicho en mi entorno', asks:'Lo que me gustaría'
      },
      cardSince:{
        w2:'Las últimas 1 o 2 semanas', m1:'Más o menos un mes', m6:'Más o menos medio año', y1:'Más de un año',
        small:'Desde mis primeros años', school:'Ya estaba cuando iba a la escuela', unknown:'No lo sé'
      },
      cardSpread:{ one:'Solo en un ámbito', many:'En varios ámbitos (en casa, en clase o en el trabajo, afuera)', unknown:'No lo sé' },
      cardDegree:{ bit:'Un poco', much:'Bastante', very:'Mucho (el día a día ya no funciona)', effort:'Aguanto a duras penas, con mucho esfuerzo' },
      cardOthers:{ yes:'Me han dicho que me notan diferente o que parece que la estoy pasando mal', no:'Nadie me lo ha dicho', unknown:'No lo sé' },
      empty:'Todavía no has elegido nada.',
      copy:'Copiar', show:'Mostrar en grande',
      read:'Leer en voz alta', readStop:'Parar',
      copied:'Copiado. Cuando lo hayas pegado en otra app, puedes borrarlo.',
      noName:'Aunque no tengas el nombre de una enfermedad, puedes contar lo que te pasa tal como está aquí.',
      mainLang:'Mostrar en {lang}',
      backLang:'Volver a mi idioma',
      junbi:'Preparar la visita con “Antes de la consulta” (notas sobre lo que te preocupa, una línea del tiempo, documentos antiguos)',
      back:'Atrás', next:'Siguiente', prev:'Anterior', home:'Ir al inicio',
      r2Head:'Dónde consultar',
      meyasuHead:'Una orientación para pedir ayuda (de una página pública)',
      generalHead:'De páginas públicas',
      yourAns:'Las respuestas que elegiste',
      ansSince:'Desde cuándo: {v}', ansDegree:'Cuánto te afecta: {v}', notChosen:'Sin elegir',
      same:'Si te parece que se acerca a la orientación, considera pedir ayuda. Aunque tengas dudas, si la estás pasando mal, puedes consultar.',
      winHead:'Dónde puedes pedir ayuda',
      toNames:'Ver la lista de nombres',
      r3Head:'Nombres que se pueden revisar cuando pides ayuda',
      toLearn:'Leer: “{h}”', toLearnNote:'También hay ejemplos de cómo pedir que te traten con amabilidad.'
    },
    names: {
      title:'Guía de nombres',
      lead:'Elige un grupo de preocupaciones para ver la lista de nombres que se pueden revisar cuando pides ayuda. Puedes verla sin responder a ninguna pregunta.',
      back:'Volver a los grupos',
      pre:'Son nombres que pueden revisar los profesionales de la salud cuando pides ayuda. Una misma preocupación puede tener causas muy distintas. Esta lista no quiere decir que tengas un “diagnóstico”. Aunque pidas ayuda, puede que no te den ningún nombre.',
      howLead:'Sobre cómo se ponen los nombres (diagnósticos), una página del Centro Nacional de Neurología y Psiquiatría de Japón dice:',
      notHere:'También puede ser un nombre que no está en esta lista.',
      noDoubt:'No uses esta lista para dudar de las personas de tu entorno.'
    },
    madoguchi: {
      title:'Dónde consultar',
      nowHead:'Si ahora te sientes muy mal (24 horas)',
      textHead:'Si llamar te cuesta: por mensaje de texto',
      dayHead:'Consultar durante el día'
    },
    learn: {
      title:'Conviene saber',
      step:'{n} / {m}', prev:'Anterior', next:'Siguiente',
      srcHead:'Fuentes', allSrcHead:'Todas las fuentes'
    }
  }
};

/* ============ nl(2026-10-28 多国籍版・オランダの国と合わせて足す。アプリの正式名は英語名のまま。読み手は je(心の健康の国・RIVM の一般向けの文と同じ=SPEC_V1 14-1)・引用符は ‘…’(Rijksoverheid の書き方)。
   下のナビの長い語は SHY で折る(ドイツと同じ・375px)。countryNote は国とことばを選ぶ前に「この端末にだけ残す」と知らせる(ACM の「使う前に知らせる」=N01 照合 (7)・SPEC_V1 14-6) ============ */
/* アルゼンチンのスペイン語(2026-11-20)。チリの escl を写し、tú を vos に直した表(ARG07 表6・ネイティブの点検なし) */
var esar = {
  app: { name:'From Worries to Help - SOYOGI', short:'From Worries to Help', tagline:'Poner en palabras lo que te preocupa y dar un paso hacia la ayuda.' },
  nav: { home:'Elegir', names:'Guía de nombres', madoguchi:'Dónde consultar', learn:'Conviene saber', set:'Configu' + SHY + 'ración' },
  langName: { ja:'japonés', en:'inglés', fr:'francés', de:'alemán', dech:'alemán (Suiza)', es:'español (España)', esmx:'español (México)', escl:'español (Chile)', esar:'español (Argentina)', esuy:'español (Uruguay)', esco:'español (Colombia)', nl:'neerlandés', ko:'coreano', zh:'chino', zhhk:'chino (Hong Kong)', it:'italiano', sv:'sueco', pt:'portugués (Brasil)', ptpt:'portugués (Portugal)', ar:'árabe', hi:'hindi', th:'tailandés', pl:'polaco', fil:'filipino', tr:'turco', idn:'indonesio' },   // “Mostrar en ...”
  common: {
    ok:'OK', cancel:'Cancelar', save:'Guardar', del:'Borrar', back:'Atrás', close:'Cerrar',
    yes:'Sí', no:'No', add:'Agregar', edit:'Cambiar', next:'Siguiente', prev:'Anterior', done:'Listo',
    saved:'Guardado ✓', saveFail:'No se pudo guardar', storageFull:'No queda espacio; no se pudo guardar',
    deleted:'Borrado', delConfirm:'¿Seguro que querés borrarlo?', empty:'Todavía no hay nada',
    optional:'No hace falta llenarlo todo.', today:'Hoy',
    photo: {
      camera:'Tomar una foto', roll:'Elegir una foto',
      cropTitle:'Recortar la foto', cropHint:'Movela con el dedo o con las flechas y cambiá el tamaño con el control deslizante.',
      zoom:'Tamaño', panUp:'Arriba', panDown:'Abajo', panLeft:'Izquierda', panRight:'Derecha',
      make:'Usar esta', fail:'No se pudo cargar la foto'
    }
  },
  set: {
    hNormal:'Configuración básica',
    hBackup:'Cambiar de celular (respaldo)',
    fs:'Tamaño del texto', fsSizes:['Normal','Grande','Muy grande'],
    lang:'ことば / Language',
    theme:'Color', themes:['Verde','Azul claro','Blanco','Negro'],
    bgm:'Música', bgms:['Ninguna','Sonido verde','Sonido azul'],
    sound:'Sonido al tocar', on:'Activado', off:'Desactivado',
    country:'País', countryPick:'Elegí uno',
    bkHint:'Si cambiás de celular, tocá “Exportar” para guardar un archivo y, en el celular nuevo, tocá “Importar”. El archivo solo guarda tu configuración, como el país, el idioma y el tamaño del texto. Tus respuestas y lo que escribiste no están en él.',
    bkExport:'Exportar', bkImport:'Importar',
    exported:'Exportado ✓', imported:'Importado ✓', importFail:'No se pudo importar',
    note:'Tus respuestas y lo que escribas no se guardan (desaparecen al cerrar la app o al volver al inicio). Solo se guarda la configuración. No se envía nada a ningún lado.',
    privacy:'Política de privacidad',
    credit:'Desarrollado por SOYOGI, un servicio de consulta sobre cuidados y apoyo'
  },
  guide: {
    title:'Cómo se usa', step:'{n} / {m}', start:'Entendido', again:'Ver otra vez',
    countryNote:'La app muestra lugares de ayuda e información de páginas públicas del país que elijas. Podés cambiarlo después en Configuración.',
    countryNeed:'Primero elegí un país',
    urgent:'Ahora me siento muy mal',
    heads:[
      'Qué podés hacer con esta app',
      'Esto no es un diagnóstico',
      'Tus respuestas no se guardan',
      'Si te sentís tan mal que querés desaparecer'
    ],
    bodies:[
      'Poné en palabras lo que te preocupa y mirá dónde podés pedir ayuda y qué nombres pueden revisar los profesionales cuando consultes.\nEn el inicio, elegí lo que más se parezca a lo que te pasa. Después, las preguntas salen de una en una.',
      'Que aparezca acá un nombre no quiere decir que tengas un “diagnóstico”.\nAunque no tengas el nombre de una enfermedad, podés pedir ayuda con lo que te preocupa, tal como es.',
      'Tus respuestas no se envían a ningún lado y tampoco se guardan en este dispositivo (desaparecen al cerrar la app o al volver al inicio).\nSolo se guarda la configuración, como el idioma y el tamaño del texto.',
      'Con el botón de arriba del todo en el inicio, podés ver lugares de ayuda que atienden las 24 horas.'
    ]
  },
  screen: {
    ui: {
      src:'{org} “{title}” {url} (consultado el {date})',
      edited:', adaptado por SOYOGI',
      editedTr:', adaptado y traducido por SOYOGI',
      ref:', escrito por SOYOGI con sus propias palabras a partir de esta página',
      quoted:', citado en una traducción de SOYOGI',
      quotedSame:', citado',
      upd:' (fecha que muestra la página: {upd})',
      updNone:' (la página no muestra una fecha)',
      copy:'Copiar', copied:'Copiado', copyFail:'No se pudo copiar',
      close:'Cerrar',
      call:'Llamar al {tel}',
      text:'Enviar un SMS al {tel}',
      checked:'Consultado el {date}. Los números y los horarios pueden cambiar.',
      checkedOld:'Pasaron más de 3 meses desde esa fecha. Revisá el número en la página oficial.',
      soon:'En preparación',
      crisisBtn:'Me siento tan mal que quiero desaparecer',
      crisisHead:'Si ahora te sentís muy mal',
      countryHead:'Lugares de ayuda: {country}'
    },
    home: {
      title:'Elegir',
      lead:'Elegí lo que más se parezca a lo que te preocupa ahora.',
      other:'Aunque lo que te pasa no encaje en ninguna de estas opciones, podés pedir ayuda tal como es.',
      labels:{
        mood:'Ánimo bajo, sin energía',
        anxiety:'Mucha preocupación o tensión',
        repeat:'Me cuesta dejar de revisar o de repetir',
        after:'Una experiencia dura me sigue afectando',
        sleep:'Dificultades con el sueño',
        eating:'Dificultades con la comida',
        habit:'Me cuesta dejar el alcohol, las apuestas o los videojuegos',
        attention:'Dificultades de atención u organización',
        social:'Dificultades con el trato, las rutinas o los sentidos',
        reading:'Dificultades para leer, escribir o calcular',
        wave:'Grandes altibajos de ánimo'
      }
    },
    flow: {
      step:'{n} / {m}', close:'Cerrar', back:'Atrás', next:'Siguiente',
      ownPh:'Escribilo vos (una línea, si querés)',
      linePh:'Una línea (si querés)',
      optional:'No hace falta que escribas nada.',
      qScenes:'Elegí lo que te pasa a menudo (todo lo que quieras)',
      qRecent:'¿Cuándo pasó la última vez?',
      qRecentNo:'¿Cuándo no pasó?',
      qSince:'¿Desde cuándo?',
      since:{
        w2:'Las últimas 1 o 2 semanas', m1:'Más o menos un mes', m6:'Más o menos medio año', y1:'Más de un año',
        small:'Desde mis primeros años', school:'Ya estaba cuando iba a la escuela', unknown:'No lo sé'
      },
      qSpread:'¿Dónde pasa?',
      spread:{ one:'Solo en un ámbito', many:'En varios ámbitos (en casa, en clase o en el trabajo, afuera)', unknown:'No lo sé' },
      qDegree:'¿Cuánto te afecta?',
      degree:{ bit:'Un poco', much:'Bastante', very:'Mucho (el día a día ya no funciona)', effort:'Aguanto a duras penas, con mucho esfuerzo' },
      qAsks:'¿Hay algo que te gustaría que hicieran las personas a las que consultes? (todo lo que quieras)',
      qOthers:'¿Alguien de tu entorno te dijo que te nota diferente o que parece que la estás pasando mal?',
      others:{ yes:'Sí', no:'No', unknown:'No lo sé' },
      gone:'Volvé a elegir en el inicio lo que te preocupa.',
      toHome:'Ir al inicio'
    },
    result: {
      r1Head:'Mis dificultades',
      card:{
        trouble:'Con qué tengo dificultades', recent:'La última vez que pasó', recentNo:'Una vez que no pasó', since:'Desde cuándo',
        spread:'Dónde pasa', degree:'Cuánto me afecta', others:'Lo que me han dicho en mi entorno', asks:'Lo que me gustaría'
      },
      cardSince:{
        w2:'Las últimas 1 o 2 semanas', m1:'Más o menos un mes', m6:'Más o menos medio año', y1:'Más de un año',
        small:'Desde mis primeros años', school:'Ya estaba cuando iba a la escuela', unknown:'No lo sé'
      },
      cardSpread:{ one:'Solo en un ámbito', many:'En varios ámbitos (en casa, en clase o en el trabajo, afuera)', unknown:'No lo sé' },
      cardDegree:{ bit:'Un poco', much:'Bastante', very:'Mucho (el día a día ya no funciona)', effort:'Aguanto a duras penas, con mucho esfuerzo' },
      cardOthers:{ yes:'Me dijeron que me notan diferente o que parece que la estoy pasando mal', no:'Nadie me lo dijo', unknown:'No lo sé' },
      empty:'Todavía no elegiste nada.',
      copy:'Copiar', show:'Mostrar en grande',
      read:'Leer en voz alta', readStop:'Parar',
      copied:'Copiado. Cuando lo hayas pegado en otra app, podés borrarlo.',
      noName:'Aunque no tengas el nombre de una enfermedad, podés contar lo que te pasa tal como está acá.',
      mainLang:'Mostrar en {lang}',
      backLang:'Volver a mi idioma',
      junbi:'Preparar la visita con “Antes de la consulta” (notas sobre lo que te preocupa, una línea del tiempo, documentos antiguos)',
      back:'Atrás', next:'Siguiente', prev:'Anterior', home:'Ir al inicio',
      r2Head:'Dónde consultar',
      meyasuHead:'Una orientación para pedir ayuda (de una página pública)',
      generalHead:'De páginas públicas',
      yourAns:'Las respuestas que elegiste',
      ansSince:'Desde cuándo: {v}', ansDegree:'Cuánto te afecta: {v}', notChosen:'Sin elegir',
      same:'Si te parece que se acerca a la orientación, considerá pedir ayuda. Aunque tengas dudas, si la estás pasando mal, podés consultar.',
      winHead:'Dónde podés pedir ayuda',
      toNames:'Ver la lista de nombres',
      r3Head:'Nombres que se pueden revisar cuando pedís ayuda',
      toLearn:'Leer: “{h}”', toLearnNote:'También hay ejemplos de cómo pedir que te traten con amabilidad.'
    },
    names: {
      title:'Guía de nombres',
      lead:'Elegí un grupo de preocupaciones para ver la lista de nombres que se pueden revisar cuando pedís ayuda. Podés verla sin responder a ninguna pregunta.',
      back:'Volver a los grupos',
      pre:'Son nombres que pueden revisar los profesionales de la salud cuando pedís ayuda. Una misma preocupación puede tener causas muy distintas. Esta lista no quiere decir que tengas un “diagnóstico”. Aunque pidas ayuda, puede que no te den ningún nombre.',
      howLead:'Sobre cómo se ponen los nombres (diagnósticos), una página del Centro Nacional de Neurología y Psiquiatría de Japón dice:',
      notHere:'También puede ser un nombre que no está en esta lista.',
      noDoubt:'No uses esta lista para dudar de las personas de tu entorno.'
    },
    madoguchi: {
      title:'Dónde consultar',
      nowHead:'Si ahora te sentís muy mal (24 horas)',
      textHead:'Si llamar te cuesta: por mensaje de texto',
      dayHead:'Consultar durante el día'
    },
    learn: {
      title:'Conviene saber',
      step:'{n} / {m}', prev:'Anterior', next:'Siguiente',
      srcHead:'Fuentes', allSrcHead:'Todas las fuentes'
    }
  }
};

/* ウルグアイのスペイン語(2026-11-25)。アルゼンチンの esar を写した表(UY07 表6・vos・直す語 0・ネイティブの点検なし) */
var esuy = {
  app: { name:'From Worries to Help - SOYOGI', short:'From Worries to Help', tagline:'Poner en palabras lo que te preocupa y dar un paso hacia la ayuda.' },
  nav: { home:'Elegir', names:'Guía de nombres', madoguchi:'Dónde consultar', learn:'Conviene saber', set:'Configu' + SHY + 'ración' },
  langName: { ja:'japonés', en:'inglés', fr:'francés', de:'alemán', dech:'alemán (Suiza)', es:'español (España)', esmx:'español (México)', escl:'español (Chile)', esar:'español (Argentina)', esuy:'español (Uruguay)', esco:'español (Colombia)', nl:'neerlandés', ko:'coreano', zh:'chino', zhhk:'chino (Hong Kong)', it:'italiano', sv:'sueco', pt:'portugués (Brasil)', ptpt:'portugués (Portugal)', ar:'árabe', hi:'hindi', th:'tailandés', pl:'polaco', fil:'filipino', tr:'turco', idn:'indonesio' },   // “Mostrar en ...”
  common: {
    ok:'OK', cancel:'Cancelar', save:'Guardar', del:'Borrar', back:'Atrás', close:'Cerrar',
    yes:'Sí', no:'No', add:'Agregar', edit:'Cambiar', next:'Siguiente', prev:'Anterior', done:'Listo',
    saved:'Guardado ✓', saveFail:'No se pudo guardar', storageFull:'No queda espacio; no se pudo guardar',
    deleted:'Borrado', delConfirm:'¿Seguro que querés borrarlo?', empty:'Todavía no hay nada',
    optional:'No hace falta llenarlo todo.', today:'Hoy',
    photo: {
      camera:'Tomar una foto', roll:'Elegir una foto',
      cropTitle:'Recortar la foto', cropHint:'Movela con el dedo o con las flechas y cambiá el tamaño con el control deslizante.',
      zoom:'Tamaño', panUp:'Arriba', panDown:'Abajo', panLeft:'Izquierda', panRight:'Derecha',
      make:'Usar esta', fail:'No se pudo cargar la foto'
    }
  },
  set: {
    hNormal:'Configuración básica',
    hBackup:'Cambiar de celular (respaldo)',
    fs:'Tamaño del texto', fsSizes:['Normal','Grande','Muy grande'],
    lang:'ことば / Language',
    theme:'Color', themes:['Verde','Azul claro','Blanco','Negro'],
    bgm:'Música', bgms:['Ninguna','Sonido verde','Sonido azul'],
    sound:'Sonido al tocar', on:'Activado', off:'Desactivado',
    country:'País', countryPick:'Elegí uno',
    bkHint:'Si cambiás de celular, tocá “Exportar” para guardar un archivo y, en el celular nuevo, tocá “Importar”. El archivo solo guarda tu configuración, como el país, el idioma y el tamaño del texto. Tus respuestas y lo que escribiste no están en él.',
    bkExport:'Exportar', bkImport:'Importar',
    exported:'Exportado ✓', imported:'Importado ✓', importFail:'No se pudo importar',
    note:'Tus respuestas y lo que escribas no se guardan (desaparecen al cerrar la app o al volver al inicio). Solo se guarda la configuración. No se envía nada a ningún lado.',
    privacy:'Política de privacidad',
    credit:'Desarrollado por SOYOGI, un servicio de consulta sobre cuidados y apoyo'
  },
  guide: {
    title:'Cómo se usa', step:'{n} / {m}', start:'Entendido', again:'Ver otra vez',
    countryNote:'La app muestra lugares de ayuda e información de páginas públicas del país que elijas. Podés cambiarlo después en Configuración.',
    countryNeed:'Primero elegí un país',
    urgent:'Ahora me siento muy mal',
    heads:[
      'Qué podés hacer con esta app',
      'Esto no es un diagnóstico',
      'Tus respuestas no se guardan',
      'Si te sentís tan mal que querés desaparecer'
    ],
    bodies:[
      'Poné en palabras lo que te preocupa y mirá dónde podés pedir ayuda y qué nombres pueden revisar los profesionales cuando consultes.\nEn el inicio, elegí lo que más se parezca a lo que te pasa. Después, las preguntas salen de una en una.',
      'Que aparezca acá un nombre no quiere decir que tengas un “diagnóstico”.\nAunque no tengas el nombre de una enfermedad, podés pedir ayuda con lo que te preocupa, tal como es.',
      'Tus respuestas no se envían a ningún lado y tampoco se guardan en este dispositivo (desaparecen al cerrar la app o al volver al inicio).\nSolo se guarda la configuración, como el idioma y el tamaño del texto.',
      'Con el botón de arriba del todo en el inicio, podés ver lugares de ayuda que atienden las 24 horas.'
    ]
  },
  screen: {
    ui: {
      src:'{org} “{title}” {url} (consultado el {date})',
      edited:', adaptado por SOYOGI',
      editedTr:', adaptado y traducido por SOYOGI',
      ref:', escrito por SOYOGI con sus propias palabras a partir de esta página',
      quoted:', citado en una traducción de SOYOGI',
      quotedSame:', citado',
      upd:' (fecha que muestra la página: {upd})',
      updNone:' (la página no muestra una fecha)',
      copy:'Copiar', copied:'Copiado', copyFail:'No se pudo copiar',
      close:'Cerrar',
      call:'Llamar al {tel}',
      text:'Enviar un SMS al {tel}',
      checked:'Consultado el {date}. Los números y los horarios pueden cambiar.',
      checkedOld:'Pasaron más de 3 meses desde esa fecha. Revisá el número en la página oficial.',
      soon:'En preparación',
      crisisBtn:'Me siento tan mal que quiero desaparecer',
      crisisHead:'Si ahora te sentís muy mal',
      countryHead:'Lugares de ayuda: {country}'
    },
    home: {
      title:'Elegir',
      lead:'Elegí lo que más se parezca a lo que te preocupa ahora.',
      other:'Aunque lo que te pasa no encaje en ninguna de estas opciones, podés pedir ayuda tal como es.',
      labels:{
        mood:'Ánimo bajo, sin energía',
        anxiety:'Mucha preocupación o tensión',
        repeat:'Me cuesta dejar de revisar o de repetir',
        after:'Una experiencia dura me sigue afectando',
        sleep:'Dificultades con el sueño',
        eating:'Dificultades con la comida',
        habit:'Me cuesta dejar el alcohol, las apuestas o los videojuegos',
        attention:'Dificultades de atención u organización',
        social:'Dificultades con el trato, las rutinas o los sentidos',
        reading:'Dificultades para leer, escribir o calcular',
        wave:'Grandes altibajos de ánimo'
      }
    },
    flow: {
      step:'{n} / {m}', close:'Cerrar', back:'Atrás', next:'Siguiente',
      ownPh:'Escribilo vos (una línea, si querés)',
      linePh:'Una línea (si querés)',
      optional:'No hace falta que escribas nada.',
      qScenes:'Elegí lo que te pasa a menudo (todo lo que quieras)',
      qRecent:'¿Cuándo pasó la última vez?',
      qRecentNo:'¿Cuándo no pasó?',
      qSince:'¿Desde cuándo?',
      since:{
        w2:'Las últimas 1 o 2 semanas', m1:'Más o menos un mes', m6:'Más o menos medio año', y1:'Más de un año',
        small:'Desde mis primeros años', school:'Ya estaba cuando iba a la escuela', unknown:'No lo sé'
      },
      qSpread:'¿Dónde pasa?',
      spread:{ one:'Solo en un ámbito', many:'En varios ámbitos (en casa, en clase o en el trabajo, afuera)', unknown:'No lo sé' },
      qDegree:'¿Cuánto te afecta?',
      degree:{ bit:'Un poco', much:'Bastante', very:'Mucho (el día a día ya no funciona)', effort:'Aguanto a duras penas, con mucho esfuerzo' },
      qAsks:'¿Hay algo que te gustaría que hicieran las personas a las que consultes? (todo lo que quieras)',
      qOthers:'¿Alguien de tu entorno te dijo que te nota diferente o que parece que la estás pasando mal?',
      others:{ yes:'Sí', no:'No', unknown:'No lo sé' },
      gone:'Volvé a elegir en el inicio lo que te preocupa.',
      toHome:'Ir al inicio'
    },
    result: {
      r1Head:'Mis dificultades',
      card:{
        trouble:'Con qué tengo dificultades', recent:'La última vez que pasó', recentNo:'Una vez que no pasó', since:'Desde cuándo',
        spread:'Dónde pasa', degree:'Cuánto me afecta', others:'Lo que me han dicho en mi entorno', asks:'Lo que me gustaría'
      },
      cardSince:{
        w2:'Las últimas 1 o 2 semanas', m1:'Más o menos un mes', m6:'Más o menos medio año', y1:'Más de un año',
        small:'Desde mis primeros años', school:'Ya estaba cuando iba a la escuela', unknown:'No lo sé'
      },
      cardSpread:{ one:'Solo en un ámbito', many:'En varios ámbitos (en casa, en clase o en el trabajo, afuera)', unknown:'No lo sé' },
      cardDegree:{ bit:'Un poco', much:'Bastante', very:'Mucho (el día a día ya no funciona)', effort:'Aguanto a duras penas, con mucho esfuerzo' },
      cardOthers:{ yes:'Me dijeron que me notan diferente o que parece que la estoy pasando mal', no:'Nadie me lo dijo', unknown:'No lo sé' },
      empty:'Todavía no elegiste nada.',
      copy:'Copiar', show:'Mostrar en grande',
      read:'Leer en voz alta', readStop:'Parar',
      copied:'Copiado. Cuando lo hayas pegado en otra app, podés borrarlo.',
      noName:'Aunque no tengas el nombre de una enfermedad, podés contar lo que te pasa tal como está acá.',
      mainLang:'Mostrar en {lang}',
      backLang:'Volver a mi idioma',
      junbi:'Preparar la visita con “Antes de la consulta” (notas sobre lo que te preocupa, una línea del tiempo, documentos antiguos)',
      back:'Atrás', next:'Siguiente', prev:'Anterior', home:'Ir al inicio',
      r2Head:'Dónde consultar',
      meyasuHead:'Una orientación para pedir ayuda (de una página pública)',
      generalHead:'De páginas públicas',
      yourAns:'Las respuestas que elegiste',
      ansSince:'Desde cuándo: {v}', ansDegree:'Cuánto te afecta: {v}', notChosen:'Sin elegir',
      same:'Si te parece que se acerca a la orientación, considerá pedir ayuda. Aunque tengas dudas, si la estás pasando mal, podés consultar.',
      winHead:'Dónde podés pedir ayuda',
      toNames:'Ver la lista de nombres',
      r3Head:'Nombres que se pueden revisar cuando pedís ayuda',
      toLearn:'Leer: “{h}”', toLearnNote:'También hay ejemplos de cómo pedir que te traten con amabilidad.'
    },
    names: {
      title:'Guía de nombres',
      lead:'Elegí un grupo de preocupaciones para ver la lista de nombres que se pueden revisar cuando pedís ayuda. Podés verla sin responder a ninguna pregunta.',
      back:'Volver a los grupos',
      pre:'Son nombres que pueden revisar los profesionales de la salud cuando pedís ayuda. Una misma preocupación puede tener causas muy distintas. Esta lista no quiere decir que tengas un “diagnóstico”. Aunque pidas ayuda, puede que no te den ningún nombre.',
      howLead:'Sobre cómo se ponen los nombres (diagnósticos), una página del Centro Nacional de Neurología y Psiquiatría de Japón dice:',
      notHere:'También puede ser un nombre que no está en esta lista.',
      noDoubt:'No uses esta lista para dudar de las personas de tu entorno.'
    },
    madoguchi: {
      title:'Dónde consultar',
      nowHead:'Si ahora te sentís muy mal (24 horas)',
      textHead:'Si llamar te cuesta: por mensaje de texto',
      dayHead:'Consultar durante el día'
    },
    learn: {
      title:'Conviene saber',
      step:'{n} / {m}', prev:'Anterior', next:'Siguiente',
      srcHead:'Fuentes', allSrcHead:'Todas las fuentes'
    }
  }
};

/* コロンビアのスペイン語(2026-11-25)。メキシコの esmx を写した表(CO07 表6・tú・直す語 0・ネイティブの点検なし) */
var esco = {
  app: { name:'From Worries to Help - SOYOGI', short:'From Worries to Help', tagline:'Poner en palabras lo que te preocupa y dar un paso hacia la ayuda.' },
  nav: { home:'Elegir', names:'Guía de nombres', madoguchi:'Dónde consultar', learn:'Conviene saber', set:'Configu' + SHY + 'ración' },
  langName: { ja:'japonés', en:'inglés', fr:'francés', de:'alemán', dech:'alemán (Suiza)', es:'español (España)', esmx:'español (México)', escl:'español (Chile)', esar:'español (Argentina)', esuy:'español (Uruguay)', esco:'español (Colombia)', nl:'neerlandés', ko:'coreano', zh:'chino', zhhk:'chino (Hong Kong)', it:'italiano', sv:'sueco', pt:'portugués (Brasil)', ptpt:'portugués (Portugal)', ar:'árabe', hi:'hindi', th:'tailandés', pl:'polaco', fil:'filipino', tr:'turco', idn:'indonesio' },   // “Mostrar en ...”
  common: {
    ok:'OK', cancel:'Cancelar', save:'Guardar', del:'Borrar', back:'Atrás', close:'Cerrar',
    yes:'Sí', no:'No', add:'Agregar', edit:'Cambiar', next:'Siguiente', prev:'Anterior', done:'Listo',
    saved:'Guardado ✓', saveFail:'No se pudo guardar', storageFull:'No queda espacio; no se pudo guardar',
    deleted:'Borrado', delConfirm:'¿Seguro que quieres borrarlo?', empty:'Todavía no hay nada',
    optional:'No hace falta llenarlo todo.', today:'Hoy',
    photo: {
      camera:'Tomar una foto', roll:'Elegir una foto',
      cropTitle:'Recortar la foto', cropHint:'Muévela con el dedo o con las flechas y cambia el tamaño con el control deslizante.',
      zoom:'Tamaño', panUp:'Arriba', panDown:'Abajo', panLeft:'Izquierda', panRight:'Derecha',
      make:'Usar esta', fail:'No se pudo cargar la foto'
    }
  },
  set: {
    hNormal:'Configuración básica',
    hBackup:'Cambiar de celular (respaldo)',
    fs:'Tamaño del texto', fsSizes:['Normal','Grande','Muy grande'],
    lang:'ことば / Language',
    theme:'Color', themes:['Verde','Azul claro','Blanco','Negro'],
    bgm:'Música', bgms:['Ninguna','Sonido verde','Sonido azul'],
    sound:'Sonido al tocar', on:'Activado', off:'Desactivado',
    country:'País', countryPick:'Elige uno',
    bkHint:'Si cambias de celular, toca “Exportar” para guardar un archivo y, en el celular nuevo, toca “Importar”. El archivo solo guarda tu configuración, como el país, el idioma y el tamaño del texto. Tus respuestas y lo que escribiste no están en él.',
    bkExport:'Exportar', bkImport:'Importar',
    exported:'Exportado ✓', imported:'Importado ✓', importFail:'No se pudo importar',
    note:'Tus respuestas y lo que escribas no se guardan (desaparecen al cerrar la app o al volver al inicio). Solo se guarda la configuración. No se envía nada a ningún lado.',
    privacy:'Política de privacidad',
    credit:'Desarrollado por SOYOGI, un servicio de consulta sobre cuidados y apoyo'
  },
  guide: {
    title:'Cómo se usa', step:'{n} / {m}', start:'Entendido', again:'Ver otra vez',
    countryNote:'La app muestra lugares de ayuda e información de páginas públicas del país que elijas. Puedes cambiarlo después en Configuración.',
    countryNeed:'Primero elige un país',
    urgent:'Ahora me siento muy mal',
    heads:[
      'Qué puedes hacer con esta app',
      'Esto no es un diagnóstico',
      'Tus respuestas no se guardan',
      'Si te sientes tan mal que quieres desaparecer'
    ],
    bodies:[
      'Pon en palabras lo que te preocupa y mira dónde puedes pedir ayuda y qué nombres pueden revisar los profesionales cuando consultes.\nEn el inicio, elige lo que más se parezca a lo que te pasa. Después, las preguntas salen de una en una.',
      'Que aparezca aquí un nombre no quiere decir que tengas un “diagnóstico”.\nAunque no tengas el nombre de una enfermedad, puedes pedir ayuda con lo que te preocupa, tal como es.',
      'Tus respuestas no se envían a ningún lado y tampoco se guardan en este dispositivo (desaparecen al cerrar la app o al volver al inicio).\nSolo se guarda la configuración, como el idioma y el tamaño del texto.',
      'Con el botón de arriba del todo en el inicio, puedes ver lugares de ayuda que atienden las 24 horas.'
    ]
  },
  screen: {
    ui: {
      src:'{org} “{title}” {url} (consultado el {date})',
      edited:', adaptado por SOYOGI',
      editedTr:', adaptado y traducido por SOYOGI',
      ref:', escrito por SOYOGI con sus propias palabras a partir de esta página',
      quoted:', citado en una traducción de SOYOGI',
      quotedSame:', citado',
      upd:' (fecha que muestra la página: {upd})',
      updNone:' (la página no muestra una fecha)',
      copy:'Copiar', copied:'Copiado', copyFail:'No se pudo copiar',
      close:'Cerrar',
      call:'Llamar al {tel}',
      text:'Enviar un SMS al {tel}',
      checked:'Consultado el {date}. Los números y los horarios pueden cambiar.',
      checkedOld:'Pasaron más de 3 meses desde esa fecha. Revisa el número en la página oficial.',
      soon:'En preparación',
      crisisBtn:'Me siento tan mal que quiero desaparecer',
      crisisHead:'Si ahora te sientes muy mal',
      countryHead:'Lugares de ayuda: {country}'
    },
    home: {
      title:'Elegir',
      lead:'Elige lo que más se parezca a lo que te preocupa ahora.',
      other:'Aunque lo que te pasa no encaje en ninguna de estas opciones, puedes pedir ayuda tal como es.',
      labels:{
        mood:'Ánimo bajo, sin energía',
        anxiety:'Mucha preocupación o tensión',
        repeat:'Me cuesta dejar de revisar o de repetir',
        after:'Una experiencia dura me sigue afectando',
        sleep:'Dificultades con el sueño',
        eating:'Dificultades con la comida',
        habit:'Me cuesta dejar el alcohol, las apuestas o los videojuegos',
        attention:'Dificultades de atención u organización',
        social:'Dificultades con el trato, las rutinas o los sentidos',
        reading:'Dificultades para leer, escribir o calcular',
        wave:'Grandes altibajos de ánimo'
      }
    },
    flow: {
      step:'{n} / {m}', close:'Cerrar', back:'Atrás', next:'Siguiente',
      ownPh:'Escríbelo tú (una línea, si quieres)',
      linePh:'Una línea (si quieres)',
      optional:'No hace falta que escribas nada.',
      qScenes:'Elige lo que te pasa a menudo (todo lo que quieras)',
      qRecent:'¿Cuándo pasó la última vez?',
      qRecentNo:'¿Cuándo no pasó?',
      qSince:'¿Desde cuándo?',
      since:{
        w2:'Las últimas 1 o 2 semanas', m1:'Más o menos un mes', m6:'Más o menos medio año', y1:'Más de un año',
        small:'Desde mis primeros años', school:'Ya estaba cuando iba a la escuela', unknown:'No lo sé'
      },
      qSpread:'¿Dónde pasa?',
      spread:{ one:'Solo en un ámbito', many:'En varios ámbitos (en casa, en clase o en el trabajo, afuera)', unknown:'No lo sé' },
      qDegree:'¿Cuánto te afecta?',
      degree:{ bit:'Un poco', much:'Bastante', very:'Mucho (el día a día ya no funciona)', effort:'Aguanto a duras penas, con mucho esfuerzo' },
      qAsks:'¿Hay algo que te gustaría que hicieran las personas a las que consultes? (todo lo que quieras)',
      qOthers:'¿Alguien de tu entorno te ha dicho que te nota diferente o que parece que la estás pasando mal?',
      others:{ yes:'Sí', no:'No', unknown:'No lo sé' },
      gone:'Vuelve a elegir en el inicio lo que te preocupa.',
      toHome:'Ir al inicio'
    },
    result: {
      r1Head:'Mis dificultades',
      card:{
        trouble:'Con qué tengo dificultades', recent:'La última vez que pasó', recentNo:'Una vez que no pasó', since:'Desde cuándo',
        spread:'Dónde pasa', degree:'Cuánto me afecta', others:'Lo que me han dicho en mi entorno', asks:'Lo que me gustaría'
      },
      cardSince:{
        w2:'Las últimas 1 o 2 semanas', m1:'Más o menos un mes', m6:'Más o menos medio año', y1:'Más de un año',
        small:'Desde mis primeros años', school:'Ya estaba cuando iba a la escuela', unknown:'No lo sé'
      },
      cardSpread:{ one:'Solo en un ámbito', many:'En varios ámbitos (en casa, en clase o en el trabajo, afuera)', unknown:'No lo sé' },
      cardDegree:{ bit:'Un poco', much:'Bastante', very:'Mucho (el día a día ya no funciona)', effort:'Aguanto a duras penas, con mucho esfuerzo' },
      cardOthers:{ yes:'Me han dicho que me notan diferente o que parece que la estoy pasando mal', no:'Nadie me lo ha dicho', unknown:'No lo sé' },
      empty:'Todavía no has elegido nada.',
      copy:'Copiar', show:'Mostrar en grande',
      read:'Leer en voz alta', readStop:'Parar',
      copied:'Copiado. Cuando lo hayas pegado en otra app, puedes borrarlo.',
      noName:'Aunque no tengas el nombre de una enfermedad, puedes contar lo que te pasa tal como está aquí.',
      mainLang:'Mostrar en {lang}',
      backLang:'Volver a mi idioma',
      junbi:'Preparar la visita con “Antes de la consulta” (notas sobre lo que te preocupa, una línea del tiempo, documentos antiguos)',
      back:'Atrás', next:'Siguiente', prev:'Anterior', home:'Ir al inicio',
      r2Head:'Dónde consultar',
      meyasuHead:'Una orientación para pedir ayuda (de una página pública)',
      generalHead:'De páginas públicas',
      yourAns:'Las respuestas que elegiste',
      ansSince:'Desde cuándo: {v}', ansDegree:'Cuánto te afecta: {v}', notChosen:'Sin elegir',
      same:'Si te parece que se acerca a la orientación, considera pedir ayuda. Aunque tengas dudas, si la estás pasando mal, puedes consultar.',
      winHead:'Dónde puedes pedir ayuda',
      toNames:'Ver la lista de nombres',
      r3Head:'Nombres que se pueden revisar cuando pides ayuda',
      toLearn:'Leer: “{h}”', toLearnNote:'También hay ejemplos de cómo pedir que te traten con amabilidad.'
    },
    names: {
      title:'Guía de nombres',
      lead:'Elige un grupo de preocupaciones para ver la lista de nombres que se pueden revisar cuando pides ayuda. Puedes verla sin responder a ninguna pregunta.',
      back:'Volver a los grupos',
      pre:'Son nombres que pueden revisar los profesionales de la salud cuando pides ayuda. Una misma preocupación puede tener causas muy distintas. Esta lista no quiere decir que tengas un “diagnóstico”. Aunque pidas ayuda, puede que no te den ningún nombre.',
      howLead:'Sobre cómo se ponen los nombres (diagnósticos), una página del Centro Nacional de Neurología y Psiquiatría de Japón dice:',
      notHere:'También puede ser un nombre que no está en esta lista.',
      noDoubt:'No uses esta lista para dudar de las personas de tu entorno.'
    },
    madoguchi: {
      title:'Dónde consultar',
      nowHead:'Si ahora te sientes muy mal (24 horas)',
      textHead:'Si llamar te cuesta: por mensaje de texto',
      dayHead:'Consultar durante el día'
    },
    learn: {
      title:'Conviene saber',
      step:'{n} / {m}', prev:'Anterior', next:'Siguiente',
      srcHead:'Fuentes', allSrcHead:'Todas las fuentes'
    }
  }
};

/* ============ nl(2026-10-28 多国籍版・オランダの国と合わせて足す。アプリの正式名は英語名のまま。読み手は je(心の健康の国・RIVM の一般向けの文と同じ=SPEC_V1 14-1)・引用符は ‘…’(Rijksoverheid の書き方)。
   下のナビの長い語は SHY で折る(ドイツと同じ・375px)。countryNote は国とことばを選ぶ前に「この端末にだけ残す」と知らせる(ACM の「使う前に知らせる」=N01 照合 (7)・SPEC_V1 14-6) ============ */
var nl = {
  app: { name:'From Worries to Help - SOYOGI', short:'From Worries to Help', tagline:'Zet in woorden waar je mee zit, en zet een stap naar hulp.' },
  nav: { home:'Kiezen', names:'Namen' + SHY + 'wijzer', madoguchi:'Hulp vinden', learn:'Goed om te weten', set:'Instel' + SHY + 'lingen' },
  langName: { ja:'Japans', en:'Engels', fr:'Frans', de:'Duits', dech:'Duits (Zwitserland)', es:'Spaans (Spanje)', esmx:'Spaans (Mexico)', escl:'Spaans (Chili)', esar:'Spaans (Argentinië)', esuy:'Spaans (Uruguay)', esco:'Spaans (Colombia)', nl:'Nederlands', ko:'Koreaans', zh:'Chinees', zhhk:'Chinees (Hongkong)', it:'Italiaans', sv:'Zweeds', pt:'Portugees (Brazilië)', ptpt:'Portugees (Portugal)', ar:'Arabisch', hi:'Hindi', th:'Thai', pl:'Pools', fil:'Filipijns', tr:'Turks', idn:'Indonesisch' },   // ‘Tonen in het ...’
  common: {
    ok:'OK', cancel:'Annuleren', save:'Bewaren', del:'Wissen', back:'Terug', close:'Sluiten',
    yes:'Ja', no:'Nee', add:'Toevoegen', edit:'Wijzigen', next:'Volgende', prev:'Vorige', done:'Klaar',
    saved:'Bewaard ✓', saveFail:'Bewaren is niet gelukt', storageFull:'Er is geen ruimte meer; bewaren is niet gelukt',
    deleted:'Gewist', delConfirm:'Weet je zeker dat je dit wilt wissen?', empty:'Nog niets',
    optional:'Je hoeft niet alles in te vullen.', today:'Vandaag',
    photo: {
      camera:'Foto maken', roll:'Foto kiezen',
      cropTitle:'Foto bijsnijden', cropHint:'Verschuif de foto met je vinger of met de pijltjes, en verander de grootte met de schuifregelaar.',
      zoom:'Grootte', panUp:'Omhoog', panDown:'Omlaag', panLeft:'Links', panRight:'Rechts',
      make:'Deze gebruiken', fail:'De foto kon niet worden geladen'
    }
  },
  set: {
    hNormal:'Basisinstellingen',
    hBackup:'Naar een andere telefoon (reservekopie)',
    fs:'Tekstgrootte', fsSizes:['Normaal','Groot','Heel groot'],
    lang:'ことば / Language',
    theme:'Kleur', themes:['Groen','Lichtblauw','Wit','Zwart'],
    bgm:'Muziek', bgms:['Geen','Groen geluid','Blauw geluid'],
    sound:'Geluid bij aanraken', on:'Aan', off:'Uit',
    country:'Land', countryPick:'Kies een land',
    bkHint:'Ga je naar een andere telefoon? Tik op ‘Exporteren’ om een bestand te bewaren, en tik op de nieuwe telefoon op ‘Importeren’. Het bestand bevat alleen je instellingen, zoals land, taal en tekstgrootte. Je antwoorden en wat je hebt geschreven zitten er niet in.',
    bkExport:'Exporteren', bkImport:'Importeren',
    exported:'Geëxporteerd ✓', imported:'Geïmporteerd ✓', importFail:'Importeren is niet gelukt',
    note:'Je antwoorden en wat je schrijft worden niet bewaard (ze verdwijnen als je de app sluit of teruggaat naar het begin). Alleen de instellingen worden bewaard. Er wordt niets verstuurd.',
    privacy:'Privacybeleid',
    credit:'Ontwikkeld door SOYOGI, een plek voor gesprekken over zorg en ondersteuning'
  },
  guide: {
    title:'Zo werkt het', step:'{n} / {m}', start:'Begrepen', again:'Nog een keer bekijken',
    countryNote:'De app laat hulp en informatie zien van pagina’s van overheidsinstanties uit het land dat je kiest. De taal en het land die je kiest, worden alleen op dit apparaat bewaard. Je kunt ze later veranderen bij Instellingen.',
    countryNeed:'Kies eerst een land',
    urgent:'Het is nu heel zwaar',
    heads:[
      'Wat je met deze app kunt doen',
      'Dit is geen diagnose',
      'Je antwoorden worden niet bewaard',
      'Als je je zo slecht voelt dat je er niet meer wilt zijn'
    ],
    bodies:[
      'Zet in woorden waar je mee zit, en bekijk waar je hulp kunt vragen en welke namen een zorgverlener samen met je kan nagaan als je hulp vraagt.\nKies op de beginpagina wat het meest lijkt op wat er met je gebeurt. Daarna komen de vragen één voor één.',
      'Als hier een naam staat, betekent dat niet dat je een ‘diagnose’ hebt.\nOok zonder de naam van een ziekte kun je hulp vragen bij waar je mee zit, zoals het is.',
      'Je antwoorden worden nergens naartoe gestuurd en ook niet op dit apparaat bewaard (ze verdwijnen als je de app sluit of teruggaat naar het begin).\nAlleen instellingen zoals de taal en de tekstgrootte worden bewaard.',
      'Met de knop helemaal bovenaan op de beginpagina zie je hulp die dag en nacht bereikbaar is.'
    ]
  },
  screen: {
    ui: {
      src:'{org}, ‘{title}’ {url} (geraadpleegd op {date})',
      edited:', bewerkt door SOYOGI',
      editedTr:', bewerkt en vertaald door SOYOGI',
      ref:', in eigen woorden geschreven door SOYOGI op basis van deze pagina',
      quoted:', geciteerd in een vertaling van SOYOGI',
      quotedSame:', geciteerd',
      upd:' (pagina bijgewerkt op {upd})',
      updNone:' (op de pagina staat geen datum van bijwerken)',
      copy:'Kopiëren', copied:'Gekopieerd', copyFail:'Kopiëren is niet gelukt',
      close:'Sluiten',
      call:'Bel {tel}',
      text:'Stuur een sms naar {tel}',
      checked:'Geraadpleegd op {date}. Nummers en tijden kunnen veranderen.',
      checkedOld:'Deze datum is meer dan 3 maanden geleden. Controleer het nummer op de officiële pagina.',
      soon:'In voorbereiding',
      crisisBtn:'Ik voel me zo slecht dat ik er niet meer wil zijn',
      crisisHead:'Als het nu heel zwaar is',
      countryHead:'Hulp in {country}'
    },
    home: {
      title:'Kiezen',
      lead:'Kies wat het meest lijkt op waar je nu mee zit.',
      other:'Ook als wat er met je gebeurt hier niet bij staat, kun je hulp vragen, zoals het is.',
      labels:{
        mood:'Somber, geen energie',
        anxiety:'Veel zorgen of spanning',
        repeat:'Moeilijk om te stoppen met controleren of herhalen',
        after:'Een nare gebeurtenis blijft me raken',
        sleep:'Moeite met slapen',
        eating:'Moeite met eten',
        habit:'Moeilijk om te stoppen met alcohol, gokken of gamen',
        attention:'Moeite met aandacht of plannen',
        social:'Moeite met contact, vaste gewoontes of zintuigen',
        reading:'Moeite met lezen, schrijven of rekenen',
        wave:'Grote schommelingen in stemming'
      }
    },
    flow: {
      step:'{n} / {m}', close:'Sluiten', back:'Terug', next:'Volgende',
      ownPh:'Schrijf het zelf (één regel, als je wilt)',
      linePh:'Eén regel (als je wilt)',
      optional:'Je hoeft niets te schrijven.',
      qScenes:'Kies wat vaak gebeurt (zoveel als je wilt)',
      qRecent:'Wanneer gebeurde het de laatste keer?',
      qRecentNo:'Wanneer gebeurde het niet?',
      qSince:'Sinds wanneer?',
      since:{
        w2:'De laatste 1 of 2 weken', m1:'Ongeveer een maand', m6:'Ongeveer een half jaar', y1:'Langer dan een jaar',
        small:'Al zolang ik me kan herinneren', school:'Ook toen ik op school zat', unknown:'Weet ik niet'
      },
      qSpread:'Waar gebeurt het?',
      spread:{ one:'Alleen op één soort plek', many:'Op verschillende plekken (thuis, op school of studie, op het werk, buiten)', unknown:'Weet ik niet' },
      qDegree:'Hoeveel last heb je ervan?',
      degree:{ bit:'Een beetje', much:'Best veel', very:'Heel veel (het dagelijks leven lukt niet meer)', effort:'Ik houd het met heel veel moeite vol' },
      qAsks:'Is er iets wat je graag zou willen van de mensen bij wie je hulp vraagt? (zoveel als je wilt)',
      qOthers:'Heeft iemand om je heen gezegd dat je anders lijkt, of dat het je zwaar lijkt te vallen?',
      others:{ yes:'Ja', no:'Nee', unknown:'Weet ik niet' },
      gone:'Kies op de beginpagina opnieuw waar je mee zit.',
      toHome:'Naar het begin'
    },
    result: {
      r1Head:'Waar ik moeite mee heb',
      card:{
        trouble:'Wat me moeite kost', recent:'De laatste keer dat het gebeurde', recentNo:'Een keer dat het niet gebeurde', since:'Sinds wanneer',
        spread:'Waar het gebeurt', degree:'Hoeveel last ik ervan heb', others:'Wat mensen om me heen hebben gezegd', asks:'Wat ik graag zou willen'
      },
      cardSince:{
        w2:'De laatste 1 of 2 weken', m1:'Ongeveer een maand', m6:'Ongeveer een half jaar', y1:'Langer dan een jaar',
        small:'Al zolang ik me kan herinneren', school:'Ook toen ik op school zat', unknown:'Weet ik niet'
      },
      cardSpread:{ one:'Alleen op één soort plek', many:'Op verschillende plekken (thuis, op school of studie, op het werk, buiten)', unknown:'Weet ik niet' },
      cardDegree:{ bit:'Een beetje', much:'Best veel', very:'Heel veel (het dagelijks leven lukt niet meer)', effort:'Ik houd het met heel veel moeite vol' },
      cardOthers:{ yes:'Mensen om me heen hebben gezegd dat ik anders lijk, of dat het me zwaar lijkt te vallen', no:'Niemand heeft dat gezegd', unknown:'Weet ik niet' },
      empty:'Je hebt nog niets gekozen.',
      copy:'Kopiëren', show:'Groot laten zien',
      read:'Voorlezen', readStop:'Stop',
      copied:'Gekopieerd. Als je het in een andere app hebt geplakt, kun je het hier wissen.',
      noName:'Ook zonder de naam van een ziekte kun je vertellen wat er met je gebeurt, zoals het hier staat.',
      mainLang:'Tonen in het {lang}',
      backLang:'Terug naar mijn taal',
      junbi:'Je bezoek voorbereiden met ‘Voor het gesprek’ (notities over waar je mee zit, een tijdlijn, oude papieren)',
      back:'Terug', next:'Volgende', prev:'Vorige', home:'Naar het begin',
      r2Head:'Hulp vinden',
      meyasuHead:'Wanneer je hulp kunt vragen (tekst van een overheidsinstantie)',
      generalHead:'Van pagina’s van overheidsinstanties',
      yourAns:'De antwoorden die je koos',
      ansSince:'Sinds wanneer: {v}', ansDegree:'Hoeveel last: {v}', notChosen:'Niet gekozen',
      same:'Lijkt de tekst op wat jij meemaakt, dan kun je hulp vragen. En ook als je twijfelt: als iets je moeite kost, mag je erover praten.',
      winHead:'Waar je hulp kunt vragen',
      toNames:'De lijst met namen bekijken',
      r3Head:'Namen die een zorgverlener samen met je kan nagaan',
      toLearn:'Lezen: ‘{h}’', toLearnNote:'Er staan ook voorbeelden in van hoe je kunt vragen om vriendelijk met je om te gaan.'
    },
    names: {
      title:'Namenwijzer',
      lead:'Kies een groep om de lijst met namen te zien die een zorgverlener samen met je kan nagaan als je hulp vraagt. Je kunt de lijst bekijken zonder vragen te beantwoorden.',
      back:'Terug naar de groepen',
      pre:'Dit zijn namen die zorgverleners kunnen nagaan als je hulp vraagt. Achter dezelfde moeite kunnen heel verschillende oorzaken zitten. Deze lijst zegt niet of je een ziekte of stoornis hebt. Ook als je hulp vraagt, krijg je soms geen naam.',
      howLead:'Over hoe namen (diagnoses) worden gegeven, schrijft een pagina van het Japanse National Center of Neurology and Psychiatry:',
      notHere:'Het kan ook een naam zijn die niet in deze lijst staat.',
      noDoubt:'Gebruik deze lijst niet om te twijfelen aan de mensen om je heen.'
    },
    madoguchi: {
      title:'Hulp vinden',
      nowHead:'Als het nu heel zwaar is (dag en nacht)',
      textHead:'Bellen is moeilijk? Kies tekst',
      dayHead:'Overdag hulp vragen'
    },
    learn: {
      title:'Goed om te weten',
      step:'{n} / {m}', prev:'Vorige', next:'Volgende',
      srcHead:'Bronnen', allSrcHead:'Alle bronnen'
    }
  }
};

/* ============ ko(2026-10-28 多国籍版・韓国の国と合わせて足す。アプリの正式名は英語名のまま。アプリの自分の文は全部 해요체(SPEC_V1 15-1・K00 A08)。
   主語は省き「당신」「여러분」は使わない。カードの1人称は「저・제」。引用符は ‘…’。使わない語は _check.js の BAN_KO(K00 第7章 7-2)で見る ============ */
var ko = {
  app: { name:'From Worries to Help - SOYOGI', short:'From Worries to Help', tagline:'어려움을 말로 정리하고, 상담으로 한 걸음 나아가요.' },
  nav: { home:'고르기', names:'이름 안내', madoguchi:'상담 창구', learn:'알아 두기', set:'설정' },
  langName: { ja:'일본어', en:'영어', fr:'프랑스어', de:'독일어', dech:'독일어(스위스)', es:'스페인어(스페인)', esmx:'스페인어(멕시코)', escl:'스페인어(칠레)', esar:'스페인어(아르헨티나)', esuy:'스페인어(우루과이)', esco:'스페인어(콜롬비아)', nl:'네덜란드어', ko:'한국어', zh:'중국어', zhhk:'중국어(홍콩)', it:'이탈리아어', sv:'스웨덴어', pt:'포르투갈어(브라질)', ptpt:'포르투갈어(포르투갈)', ar:'아랍어', hi:'힌디어', th:'태국어', pl:'폴란드어', fil:'필리핀어', tr:'튀르키예어', idn:'인도네시아어' },   // ‘…로 보기’(どれも 어 で終わるので 로)
  common: {
    ok:'확인', cancel:'취소', save:'저장', del:'지우기', back:'뒤로', close:'닫기',
    yes:'예', no:'아니요', add:'추가', edit:'고치기', next:'다음', prev:'이전', done:'완료',
    saved:'저장했어요 ✓', saveFail:'저장하지 못했어요', storageFull:'저장 공간이 모자라서 저장하지 못했어요',
    deleted:'지웠어요', delConfirm:'정말 지울까요?', empty:'아직 없어요',
    optional:'다 쓰지 않아도 괜찮아요.', today:'오늘',
    photo: {
      camera:'사진 찍기', roll:'사진 고르기',
      cropTitle:'사진 자르기', cropHint:'손가락이나 화살표로 사진을 옮기고, 슬라이더로 크기를 바꿀 수 있어요.',
      zoom:'크기', panUp:'위로', panDown:'아래로', panLeft:'왼쪽으로', panRight:'오른쪽으로',
      make:'이걸로 할게요', fail:'사진을 불러오지 못했어요'
    }
  },
  set: {
    hNormal:'기본 설정',
    hBackup:'다른 휴대폰으로 옮기기(백업)',
    fs:'글자 크기', fsSizes:['보통','크게','아주 크게'],
    lang:'ことば / Language',
    theme:'색', themes:['초록','하늘색','흰색','검정'],
    bgm:'음악', bgms:['없음','초록 소리','파란 소리'],
    sound:'누를 때 소리', on:'켜기', off:'끄기',
    country:'나라', countryPick:'나라를 골라 주세요',
    bkHint:'다른 휴대폰으로 옮길 때는 ‘내보내기’를 눌러 파일을 저장하고, 새 휴대폰에서 ‘가져오기’를 눌러 주세요. 파일에는 나라, 언어, 글자 크기 같은 설정만 들어 있어요. 고른 답이나 쓴 내용은 들어 있지 않아요.',
    bkExport:'내보내기', bkImport:'가져오기',
    exported:'내보냈어요 ✓', imported:'가져왔어요 ✓', importFail:'가져오지 못했어요',
    note:'답한 내용과 쓴 글은 저장하지 않아요(앱을 닫거나 처음 화면으로 돌아가면 사라져요). 저장하는 것은 설정뿐이에요. 어디에도 보내지 않아요.',
    privacy:'개인정보 처리방침',
    credit:'개발: 돌봄과 지원의 상담 공간 SOYOGI'
  },
  guide: {
    title:'사용 방법', step:'{n} / {m}', start:'알겠어요', again:'다시 보기',
    countryNote:'이 앱은 고른 나라의 정부와 공공기관 페이지에 있는 상담 창구와 정보를 보여 줘요. 고른 언어와 나라는 이 기기에만 남아요. 나중에 ‘설정’에서 바꿀 수 있어요.',
    countryNeed:'먼저 나라를 골라 주세요',
    urgent:'지금 너무 힘들어요',
    heads:[
      '이 앱으로 할 수 있는 것',
      '이것은 진단이 아니에요',
      '답한 내용은 저장하지 않아요',
      '사라지고 싶을 만큼 힘들 때'
    ],
    bodies:[
      '어려움을 말로 정리하고, 상담할 수 있는 곳과 상담할 때 함께 확인하는 경우가 있는 이름을 볼 수 있어요.\n처음 화면에서 지금 겪는 일과 가장 가까운 것을 골라 주세요. 그다음에 질문이 하나씩 나와요.',
      '여기에 이름이 나와도 ‘진단’을 받았다는 뜻이 아니에요.\n병명이 없어도 지금 겪는 어려움을 있는 그대로 상담할 수 있어요.',
      '답한 내용은 어디에도 보내지 않고, 이 기기에도 저장하지 않아요(앱을 닫거나 처음 화면으로 돌아가면 사라져요).\n언어와 글자 크기 같은 설정만 저장해요.',
      '처음 화면 맨 위의 버튼을 누르면 밤낮없이 연락할 수 있는 곳을 볼 수 있어요.'
    ]
  },
  screen: {
    ui: {
      src:'{org}, ‘{title}’ {url} ({date} 확인)',
      edited:', SOYOGI가 고쳐 씀',
      editedTr:', SOYOGI가 고쳐 쓰고 번역함',
      ref:', 이 페이지를 참고하여 SOYOGI가 작성',
      quoted:', SOYOGI의 번역으로 인용',
      quotedSame:', 원문 그대로 인용',
      upd:' (페이지 업데이트 {upd})',
      updNone:' (페이지에 업데이트 날짜 표시 없음)',
      copy:'복사', copied:'복사했어요', copyFail:'복사하지 못했어요',
      close:'닫기',
      call:'{tel}에 전화하기',
      text:'{tel}에 문자 보내기',
      checked:'{date}에 확인했어요. 번호나 시간은 바뀔 수 있어요.',
      checkedOld:'확인한 지 3개월이 넘었어요. 번호는 각 기관의 페이지에서 꼭 확인해 주세요.',
      soon:'준비 중',
      crisisBtn:'사라지고 싶을 만큼 힘들어요',
      crisisHead:'지금 너무 힘들 때',
      countryHead:'{country}의 상담 창구'
    },
    home: {
      title:'고르기',
      lead:'지금 겪는 어려움과 가장 가까운 것을 골라 주세요.',
      other:'여기에 없는 어려움이라도 있는 그대로 상담할 수 있어요.',
      labels:{
        mood:'기분이 가라앉고 기운이 없어요',
        anxiety:'걱정이나 긴장이 커요',
        repeat:'확인하거나 되풀이하는 것을 멈추기 어려워요',
        after:'힘든 일을 겪은 뒤로 계속 마음에 걸려요',
        sleep:'잠에 어려움이 있어요',
        eating:'먹는 것에 어려움이 있어요',
        habit:'술·도박·게임을 멈추기 어려워요',
        attention:'주의를 기울이거나 계획하기 어려워요',
        social:'사람과의 관계, 늘 같은 방식, 감각에 어려움이 있어요',
        reading:'읽기, 쓰기, 계산이 어려워요',
        wave:'기분의 오르내림이 커요'
      }
    },
    flow: {
      step:'{n} / {m}', close:'닫기', back:'뒤로', next:'다음',
      ownPh:'직접 써 주세요(원하면 한 줄)',
      linePh:'한 줄(원하면)',
      optional:'쓰지 않아도 괜찮아요.',
      qScenes:'자주 있는 일을 골라 주세요(여러 개 골라도 돼요)',
      qRecent:'마지막으로 그런 일이 있었던 때는 언제예요?',
      qRecentNo:'그렇지 않았던 때는 언제예요?',
      qSince:'언제부터예요?',
      since:{
        w2:'최근 1~2주', m1:'한 달쯤', m6:'반년쯤', y1:'1년 넘게',
        small:'어릴 때부터', school:'학교에 다닐 때도 있었어요', unknown:'모르겠어요'
      },
      qSpread:'어디에서 일어나요?',
      spread:{ one:'한 곳에서만', many:'여러 곳에서(집, 학교, 일터, 밖)', unknown:'모르겠어요' },
      qDegree:'얼마나 힘들어요?',
      degree:{ bit:'조금', much:'꽤', very:'아주 많이(일상생활이 어려워요)', effort:'애써서 겨우 버티고 있어요' },
      qAsks:'상담하는 사람에게 바라는 것이 있나요? (여러 개 골라도 돼요)',
      qOthers:'주변 사람에게서 평소와 다르다거나 힘들어 보인다는 말을 들은 적이 있나요?',
      others:{ yes:'예', no:'아니요', unknown:'모르겠어요' },
      gone:'처음 화면에서 다시 골라 주세요.',
      toHome:'처음 화면으로'
    },
    result: {
      r1Head:'제가 힘든 점',
      card:{
        trouble:'힘든 점', recent:'마지막으로 있었던 때', recentNo:'그렇지 않았던 때', since:'언제부터',
        spread:'어디에서', degree:'얼마나 힘든지', others:'주변 사람에게서 들은 말', asks:'바라는 것'
      },
      cardSince:{
        w2:'최근 1~2주', m1:'한 달쯤', m6:'반년쯤', y1:'1년 넘게',
        small:'어릴 때부터', school:'학교에 다닐 때도 있었어요', unknown:'모르겠어요'
      },
      cardSpread:{ one:'한 곳에서만', many:'여러 곳에서(집, 학교, 일터, 밖)', unknown:'모르겠어요' },
      cardDegree:{ bit:'조금', much:'꽤', very:'아주 많이(일상생활이 어려워요)', effort:'애써서 겨우 버티고 있어요' },
      cardOthers:{ yes:'주변 사람에게서 평소와 다르다거나 힘들어 보인다는 말을 들었어요', no:'그런 말을 들은 적은 없어요', unknown:'모르겠어요' },
      empty:'아직 아무것도 고르지 않았어요.',
      copy:'복사', show:'크게 보기',
      read:'소리 내어 읽기', readStop:'멈추기',
      copied:'복사했어요. 다른 앱에 붙여 넣었다면 여기서는 지워도 돼요.',
      noName:'병명이 없어도, 여기에 적힌 그대로 지금 겪는 일을 이야기할 수 있어요.',
      mainLang:'{lang}로 보기',
      backLang:'원래 언어로 돌아가기',
      junbi:'‘상담과 진료 전에’로 준비하기(힘든 점 메모, 지금까지의 흐름, 예전 서류)',
      back:'뒤로', next:'다음', prev:'이전', home:'처음 화면으로',
      r2Head:'상담 창구',
      meyasuHead:'상담해 볼 수 있는 때(정부·공공기관의 글)',
      generalHead:'정부·공공기관 페이지에서',
      yourAns:'고른 답',
      ansSince:'언제부터: {v}', ansDegree:'얼마나 힘든지: {v}', notChosen:'고르지 않음',
      same:'글이 지금 겪는 일과 비슷하면 상담할 수 있어요. 잘 모르겠을 때도, 힘든 일이 있다면 이야기해도 괜찮아요.',
      winHead:'상담할 수 있는 곳',
      toNames:'이름 목록 보기',
      r3Head:'상담할 때 함께 확인하는 경우가 있는 이름',
      toLearn:'읽기: ‘{h}’', toLearnNote:'배려를 부탁하는 말의 예도 있어요.'
    },
    names: {
      title:'이름 안내',
      lead:'묶음을 고르면 상담할 때 함께 확인하는 경우가 있는 이름 목록을 볼 수 있어요. 질문에 답하지 않아도 볼 수 있어요.',
      back:'묶음 고르기로 돌아가기',
      pre:'상담할 때 함께 확인하는 경우가 있는 이름이에요. 같은 어려움이라도 원인은 아주 여러 가지예요. 이 목록은 병이나 장애가 있는지 없는지를 말해 주지 않아요. 상담해도 이름이 붙지 않을 때도 있어요.',
      howLead:'이름(진단명)이 붙는 방법에 대해 일본 국립정신·신경의료연구센터의 페이지는 이렇게 써요:',
      notHere:'여기에 없는 이름도 있어요.',
      noDoubt:'이 목록을 주변 사람을 의심하는 데 쓰지 말아 주세요.'
    },
    madoguchi: {
      title:'상담 창구',
      nowHead:'지금 너무 힘들 때(밤낮없이)',
      textHead:'전화가 어려우면 문자로',
      dayHead:'낮에 상담하기'
    },
    learn: {
      title:'알아 두면 좋은 것',
      step:'{n} / {m}', prev:'이전', next:'다음',
      srcHead:'출처', allSrcHead:'모든 출처'
    }
  }
};

/* ============ zh(2026-10-29 多国籍版・台湾の国と合わせて足す。表示は繁體中文(台湾の書き方)・<html lang> は zh-Hant-TW。アプリの正式名は英語名のまま。
   読み手を呼ぶ語(你・您)はなるべく使わず主語を省く(SPEC_V1 第16節)。カードの1人称は「我」。引用符は「…」・かっこは全角。
   「諮商」は心理師法の業務の語なので、アプリの自分の文では「諮詢」を使う ============ */
var zh = {
  app: { name:'From Worries to Help - SOYOGI', short:'From Worries to Help', tagline:'把困擾說出來，朝諮詢踏出一步。' },
  nav: { home:'選擇', names:'名稱指引', madoguchi:'諮詢窗口', learn:'先了解', set:'設定' },
  langName: { ja:'日文', en:'英文', fr:'法文', de:'德文', dech:'德文（瑞士）', es:'西班牙文（西班牙）', esmx:'西班牙文（墨西哥）', escl:'西班牙文（智利）', esar:'西班牙文（阿根廷）', esuy:'西班牙文（烏拉圭）', esco:'西班牙文（哥倫比亞）', nl:'荷蘭文', ko:'韓文', zh:'中文', zhhk:'中文（香港）', it:'義大利文', sv:'瑞典文', pt:'葡萄牙文（巴西）', ptpt:'葡萄牙文（葡萄牙）', ar:'阿拉伯文', hi:'印地語', th:'泰文', pl:'波蘭文', fil:'菲律賓文', tr:'土耳其文', idn:'印尼文' },   // 「以…顯示」
  common: {
    ok:'確定', cancel:'取消', save:'儲存', del:'刪除', back:'返回', close:'關閉',
    yes:'是', no:'否', add:'新增', edit:'修改', next:'下一步', prev:'上一步', done:'完成',
    saved:'已儲存 ✓', saveFail:'無法儲存', storageFull:'儲存空間不足，無法儲存',
    deleted:'已刪除', delConfirm:'確定要刪除嗎？', empty:'還沒有內容',
    optional:'不用全部填寫也沒關係。', today:'今天',
    photo: {
      camera:'拍照', roll:'從相簿選擇',
      cropTitle:'裁切照片', cropHint:'可以用手指或箭頭移動照片，用滑桿調整大小。',
      zoom:'大小', panUp:'往上', panDown:'往下', panLeft:'往左', panRight:'往右',
      make:'就用這張', fail:'無法讀取照片'
    }
  },
  set: {
    hNormal:'基本設定',
    hBackup:'換手機時（備份）',
    fs:'字體大小', fsSizes:['一般','大','特大'],
    lang:'ことば / Language',
    theme:'顏色', themes:['綠色','水藍色','白色','黑色'],
    bgm:'音樂', bgms:['無','綠色的聲音','藍色的聲音'],
    sound:'按鍵音', on:'開', off:'關',
    country:'國家或地區', countryPick:'請選擇國家或地區',
    bkHint:'換到新手機時，請按「匯出」儲存檔案，再到新手機上按「匯入」。檔案裡只有國家、語言、字體大小等設定，不會有回答，也不會有寫下的內容。',
    bkExport:'匯出', bkImport:'匯入',
    exported:'已匯出 ✓', imported:'已匯入 ✓', importFail:'無法匯入',
    note:'回答的內容和寫下的文字都不會儲存（關閉 App 或回到首頁就會消失）。只會儲存設定，也不會傳送到任何地方。',
    privacy:'隱私權政策',
    credit:'開發：照顧與支持的諮詢空間 SOYOGI'
  },
  guide: {
    title:'使用方式', step:'{n} / {m}', start:'我知道了', again:'再看一次',
    countryNote:'這個 App 會顯示所選國家或地區的政府與公部門網頁上的諮詢窗口和資訊。選擇的語言和國家或地區只會留在這台裝置上，之後可以在「設定」更改。',
    countryNeed:'請先選擇國家或地區',
    urgent:'現在非常難受',
    heads:[
      '這個 App 能做什麼',
      '這不是診斷',
      '回答的內容不會儲存',
      '難過到想消失的時候'
    ],
    bodies:[
      '把困擾整理成文字，看看可以諮詢的地方，以及諮詢時有時會一起確認的名稱。\n請在首頁選出和現在的狀況最接近的一項，接著問題會一題一題出現。',
      '這裡出現的名稱，並不代表已經被「診斷」。\n就算沒有病名，也可以把現在的困擾照實說出來、尋求諮詢。',
      '回答的內容不會傳送到任何地方，也不會儲存在這台裝置上（關閉 App 或回到首頁就會消失）。\n只會儲存語言和字體大小等設定。',
      '按下首頁最上方的按鈕，就能看到不分日夜都能聯絡的地方。'
    ]
  },
  screen: {
    ui: {
      src:'{org}，「{title}」{url}（{date} 確認）',
      edited:'，SOYOGI 改寫',
      editedTr:'，SOYOGI 改寫並翻譯',
      ref:'，SOYOGI 參考這個網頁撰寫',
      quoted:'，以 SOYOGI 的翻譯引用',
      quotedSame:'，照原文引用',
      upd:'（網頁更新：{upd}）',
      updNone:'（網頁上沒有標示更新日期）',
      copy:'複製', copied:'已複製', copyFail:'無法複製',
      close:'關閉',
      call:'撥打 {tel}',
      text:'傳簡訊到 {tel}',
      checked:'{date} 確認。號碼和時間可能會變更。',
      checkedOld:'距離確認日已超過 3 個月。請到各機構的網頁確認號碼。',
      soon:'準備中',
      crisisBtn:'難過到想消失',
      crisisHead:'現在非常難受的時候',
      countryHead:'{country}的諮詢窗口'
    },
    home: {
      title:'選擇',
      lead:'請選出和現在的困擾最接近的一項。',
      other:'就算是這裡沒有的困擾，也可以照實尋求諮詢。',
      labels:{
        mood:'心情低落、提不起勁',
        anxiety:'擔心或緊張的感覺很強',
        repeat:'很難停下確認或重複的行為',
        after:'經歷難受的事之後，一直放在心上',
        sleep:'睡眠有困擾',
        eating:'飲食有困擾',
        habit:'很難停下喝酒、賭博、玩遊戲',
        attention:'很難集中注意力或做計畫',
        social:'在人際關係、固定的做法或感官上有困擾',
        reading:'閱讀、書寫、計算有困難',
        wave:'心情起伏很大'
      }
    },
    flow: {
      step:'{n} / {m}', close:'關閉', back:'返回', next:'下一步',
      ownPh:'自己寫（想寫的話，一行就好）',
      linePh:'一行（想寫的話）',
      optional:'不寫也沒關係。',
      qScenes:'請選出常發生的情況（可以選好幾個）',
      qRecent:'最近一次發生是什麼時候？',
      qRecentNo:'沒有那樣的時候是什麼時候？',
      qSince:'從什麼時候開始？',
      since:{
        w2:'最近一兩週', m1:'大約一個月', m6:'大約半年', y1:'一年以上',
        small:'從小就有', school:'上學的時候也有', unknown:'不知道'
      },
      qSpread:'在哪裡發生？',
      spread:{ one:'只在一個地方', many:'在好幾個地方（家裡、學校、職場、外面）', unknown:'不知道' },
      qDegree:'有多難受？',
      degree:{ bit:'有一點', much:'相當', very:'非常（日常生活有困難）', effort:'很努力才勉強撐著' },
      qAsks:'對諮詢的人有什麼希望嗎？（可以選好幾個）',
      qOthers:'身邊的人有沒有說過「跟平常不一樣」或「看起來很辛苦」？',
      others:{ yes:'有', no:'沒有', unknown:'不知道' },
      gone:'請回到首頁重新選擇。',
      toHome:'回到首頁'
    },
    result: {
      r1Head:'我的困擾',
      card:{
        trouble:'困擾', recent:'最近一次', recentNo:'沒有那樣的時候', since:'從什麼時候開始',
        spread:'在哪裡', degree:'有多難受', others:'身邊的人說過的話', asks:'希望的事'
      },
      cardSince:{
        w2:'最近一兩週', m1:'大約一個月', m6:'大約半年', y1:'一年以上',
        small:'從小就有', school:'上學的時候也有', unknown:'不知道'
      },
      cardSpread:{ one:'只在一個地方', many:'在好幾個地方（家裡、學校、職場、外面）', unknown:'不知道' },
      cardDegree:{ bit:'有一點', much:'相當', very:'非常（日常生活有困難）', effort:'很努力才勉強撐著' },
      cardOthers:{ yes:'身邊的人說過我跟平常不一樣，或看起來很辛苦', no:'沒有人這樣說過', unknown:'不知道' },
      empty:'還沒有選任何項目。',
      copy:'複製', show:'放大顯示',
      read:'朗讀', readStop:'停止',
      copied:'已複製。如果已經貼到其他 App，這裡的內容可以刪掉。',
      noName:'就算沒有病名，也可以照這裡寫的，說出現在遇到的事。',
      mainLang:'以{lang}顯示',
      backLang:'回到原本的語言',
      junbi:'用「諮詢與就醫之前」做準備（整理困擾、到目前為止的經過、以前的文件）',
      back:'返回', next:'下一步', prev:'上一步', home:'回到首頁',
      r2Head:'諮詢窗口',
      meyasuHead:'可以考慮諮詢的時候（政府與公部門的說明）',
      generalHead:'政府與公部門網頁上的說明',
      yourAns:'選擇的回答',
      ansSince:'從什麼時候開始：{v}', ansDegree:'有多難受：{v}', notChosen:'沒有選',
      same:'如果說明和現在遇到的事相近，就可以去諮詢。不太確定的時候，只要有困擾，也可以說出來。',
      winHead:'可以諮詢的地方',
      toNames:'看名稱一覽',
      r3Head:'諮詢時有時會一起確認的名稱',
      toLearn:'閱讀：「{h}」', toLearnNote:'也有請別人配合調整時的說法範例。'
    },
    names: {
      title:'名稱指引',
      lead:'選擇一個類別，就能看到諮詢時有時會一起確認的名稱一覽。不回答問題也能看。',
      back:'回到類別選擇',
      pre:'這些是諮詢時有時會一起確認的名稱。同樣的困擾，原因也有很多種。這份一覽不能說明有沒有疾病或障礙。諮詢之後，也可能不會有任何名稱。',
      howLead:'關於名稱（診斷名稱）是怎麼來的，日本國立精神・神經醫療研究中心的網頁這樣寫：',
      notHere:'也有不在這裡的名稱。',
      noDoubt:'請不要用這份一覽去懷疑身邊的人。'
    },
    madoguchi: {
      title:'諮詢窗口',
      nowHead:'現在非常難受的時候（不分日夜）',
      textHead:'打電話有困難的話，可以用文字',
      dayHead:'白天諮詢'
    },
    learn: {
      title:'先了解的事',
      step:'{n} / {m}', prev:'上一步', next:'下一步',
      srcHead:'出處', allSrcHead:'所有出處'
    }
  }
};

/* 香港の繁體中文(2026-11-18・HK07 表6)。台湾の zh を写し、香港の政府の頁で確かめた語だけ直した表(私隱政策・發出短訊至・甚麼・這裏・字型大小・計劃・應用程式・使用指南・諮詢服務・政府及醫院管理局等機構・備份檔案) */
var zhhk = {
  app: { name:'From Worries to Help - SOYOGI', short:'From Worries to Help', tagline:'把困擾說出來，朝諮詢踏出一步。' },
  nav: { home:'選擇', names:'名稱指引', madoguchi:'諮詢服務', learn:'先了解', set:'設定' },
  langName: { ja:'日文', en:'英文', fr:'法文', de:'德文', dech:'德文（瑞士）', es:'西班牙文（西班牙）', esmx:'西班牙文（墨西哥）', escl:'西班牙文（智利）', esar:'西班牙文（阿根廷）', esuy:'西班牙文（烏拉圭）', esco:'西班牙文（哥倫比亞）', nl:'荷蘭文', ko:'韓文', zh:'中文（臺灣）', zhhk:'中文（香港）', it:'義大利文', sv:'瑞典文', pt:'葡萄牙文（巴西）', ptpt:'葡萄牙文（葡萄牙）', ar:'阿拉伯文', hi:'印地語', th:'泰文', pl:'波蘭文', fil:'菲律賓文', tr:'土耳其文', idn:'印尼文' },   // 「以…顯示」
  common: {
    ok:'確定', cancel:'取消', save:'儲存', del:'刪除', back:'返回', close:'關閉',
    yes:'是', no:'否', add:'新增', edit:'修改', next:'下一步', prev:'上一步', done:'完成',
    saved:'已儲存 ✓', saveFail:'無法儲存', storageFull:'儲存空間不足，無法儲存',
    deleted:'已刪除', delConfirm:'確定要刪除嗎？', empty:'還沒有內容',
    optional:'不用全部填寫也沒關係。', today:'今天',
    photo: {
      camera:'拍照', roll:'從相簿選擇',
      cropTitle:'裁切照片', cropHint:'可以用手指或箭頭移動照片，用滑桿調整大小。',
      zoom:'大小', panUp:'往上', panDown:'往下', panLeft:'往左', panRight:'往右',
      make:'就用這張', fail:'無法讀取照片'
    }
  },
  set: {
    hNormal:'基本設定',
    hBackup:'換手機時（備份）',
    fs:'字型大小', fsSizes:['一般','大','特大'],
    lang:'ことば / Language',
    theme:'顏色', themes:['綠色','水藍色','白色','黑色'],
    bgm:'音樂', bgms:['無','綠色的聲音','藍色的聲音'],
    sound:'按鍵音', on:'開', off:'關',
    country:'國家或地區', countryPick:'請選擇國家或地區',
    bkHint:'換到新手機時，請按「儲存備份檔案」，再到新手機上按「讀取備份檔案」。檔案裡只有國家或地區、語言、字型大小等設定，不會有回答，也不會有寫下的內容。',
    bkExport:'儲存備份檔案', bkImport:'讀取備份檔案',
    exported:'已儲存備份檔案 ✓', imported:'已讀取備份檔案 ✓', importFail:'無法讀取備份檔案',
    note:'回答的內容和寫下的文字都不會儲存（關閉應用程式或回到首頁就會消失）。只會儲存設定，也不會傳送到任何地方。',
    privacy:'私隱政策',
    credit:'開發：照顧與支持的諮詢空間 SOYOGI'
  },
  guide: {
    title:'使用指南', step:'{n} / {m}', start:'我知道了', again:'再看一次',
    countryNote:'這個應用程式會顯示所選國家或地區的政府及醫院管理局等機構網頁上的諮詢服務和資訊。選擇的語言和國家或地區只會留在這台裝置上，之後可以在「設定」更改。',
    countryNeed:'請先選擇國家或地區',
    urgent:'現在非常難受',
    heads:[
      '這個應用程式能做甚麼',
      '這不是診斷',
      '回答的內容不會儲存',
      '難過到想消失的時候'
    ],
    bodies:[
      '把困擾整理成文字，看看可以諮詢的地方，以及諮詢時有時會一起確認的名稱。\n請在首頁選出和現在的狀況最接近的一項，接著問題會一題一題出現。',
      '這裏出現的名稱，並不代表已經被「診斷」。\n就算沒有病名，也可以把現在的困擾照實說出來、尋求諮詢。',
      '回答的內容不會傳送到任何地方，也不會儲存在這台裝置上（關閉應用程式或回到首頁就會消失）。\n只會儲存語言和字型大小等設定。',
      '按下首頁最上方的按鈕，就能看到不分日夜都能聯絡的地方。'
    ]
  },
  screen: {
    ui: {
      src:'{org}，「{title}」{url}（{date} 確認）',
      edited:'，SOYOGI 改寫',
      editedTr:'，SOYOGI 改寫並翻譯',
      ref:'，SOYOGI 參考這個網頁撰寫',
      quoted:'，以 SOYOGI 的翻譯引用',
      quotedSame:'，照原文引用',
      upd:'（網頁更新：{upd}）',
      updNone:'（網頁上沒有標示更新日期）',
      copy:'複製', copied:'已複製', copyFail:'無法複製',
      close:'關閉',
      call:'撥打 {tel}',
      text:'發出短訊至 {tel}',
      checked:'{date} 確認。號碼和時間可能會變更。',
      checkedOld:'距離確認日已超過 3 個月。請到各機構的網頁確認號碼。',
      soon:'準備中',
      crisisBtn:'難過到想消失',
      crisisHead:'現在非常難受的時候',
      countryHead:'{country}的諮詢服務'
    },
    home: {
      title:'選擇',
      lead:'請選出和現在的困擾最接近的一項。',
      other:'就算是這裏沒有的困擾，也可以照實尋求諮詢。',
      labels:{
        mood:'心情低落、提不起勁',
        anxiety:'擔心或緊張的感覺很強',
        repeat:'很難停下確認或重複的行為',
        after:'經歷難受的事之後，一直放在心上',
        sleep:'睡眠有困擾',
        eating:'飲食有困擾',
        habit:'很難停下喝酒、賭博、玩遊戲',
        attention:'很難集中注意力或做計劃',
        social:'在人際關係、固定的做法或感官上有困擾',
        reading:'閱讀、書寫、計算有困難',
        wave:'心情起伏很大'
      }
    },
    flow: {
      step:'{n} / {m}', close:'關閉', back:'返回', next:'下一步',
      ownPh:'自己寫（想寫的話，一行就好）',
      linePh:'一行（想寫的話）',
      optional:'不寫也沒關係。',
      qScenes:'請選出常發生的情況（可以選好幾個）',
      qRecent:'最近一次發生是甚麼時候？',
      qRecentNo:'沒有那樣的時候是甚麼時候？',
      qSince:'從甚麼時候開始？',
      since:{
        w2:'最近一兩週', m1:'大約一個月', m6:'大約半年', y1:'一年以上',
        small:'從小就有', school:'上學的時候也有', unknown:'不知道'
      },
      qSpread:'在哪裏發生？',
      spread:{ one:'只在一個地方', many:'在好幾個地方（家裡、學校、職場、外面）', unknown:'不知道' },
      qDegree:'有多難受？',
      degree:{ bit:'有一點', much:'相當', very:'非常（日常生活有困難）', effort:'很努力才勉強撐著' },
      qAsks:'對諮詢的人有甚麼希望嗎？（可以選好幾個）',
      qOthers:'身邊的人有沒有說過「跟平常不一樣」或「看起來很辛苦」？',
      others:{ yes:'有', no:'沒有', unknown:'不知道' },
      gone:'請回到首頁重新選擇。',
      toHome:'回到首頁'
    },
    result: {
      r1Head:'我的困擾',
      card:{
        trouble:'困擾', recent:'最近一次', recentNo:'沒有那樣的時候', since:'從甚麼時候開始',
        spread:'在哪裏', degree:'有多難受', others:'身邊的人說過的話', asks:'希望的事'
      },
      cardSince:{
        w2:'最近一兩週', m1:'大約一個月', m6:'大約半年', y1:'一年以上',
        small:'從小就有', school:'上學的時候也有', unknown:'不知道'
      },
      cardSpread:{ one:'只在一個地方', many:'在好幾個地方（家裡、學校、職場、外面）', unknown:'不知道' },
      cardDegree:{ bit:'有一點', much:'相當', very:'非常（日常生活有困難）', effort:'很努力才勉強撐著' },
      cardOthers:{ yes:'身邊的人說過我跟平常不一樣，或看起來很辛苦', no:'沒有人這樣說過', unknown:'不知道' },
      empty:'還沒有選任何項目。',
      copy:'複製', show:'放大顯示',
      read:'朗讀', readStop:'停止',
      copied:'已複製。如果已經貼到其他應用程式，這裏的內容可以刪掉。',
      noName:'就算沒有病名，也可以照這裏寫的，說出現在遇到的事。',
      mainLang:'以{lang}顯示',
      backLang:'回到原本的語言',
      junbi:'用「諮詢與就醫之前」做準備（整理困擾、到目前為止的經過、以前的文件）',
      back:'返回', next:'下一步', prev:'上一步', home:'回到首頁',
      r2Head:'諮詢服務',
      meyasuHead:'可以考慮諮詢的時候（政府及醫院管理局等機構的說明）',
      generalHead:'政府及醫院管理局等機構網頁上的說明',
      yourAns:'選擇的回答',
      ansSince:'從甚麼時候開始：{v}', ansDegree:'有多難受：{v}', notChosen:'沒有選',
      same:'如果說明和現在遇到的事相近，就可以去諮詢。不太確定的時候，只要有困擾，也可以說出來。',
      winHead:'可以諮詢的地方',
      toNames:'看名稱一覽',
      r3Head:'諮詢時有時會一起確認的名稱',
      toLearn:'閱讀：「{h}」', toLearnNote:'也有請別人配合調整時的說法範例。'
    },
    names: {
      title:'名稱指引',
      lead:'選擇一個類別，就能看到諮詢時有時會一起確認的名稱一覽。不回答問題也能看。',
      back:'回到類別選擇',
      pre:'這些是諮詢時有時會一起確認的名稱。同樣的困擾，原因也有很多種。這份一覽不能說明有沒有疾病或障礙。諮詢之後，也可能不會有任何名稱。',
      howLead:'關於名稱（診斷名稱）是怎樣來的，日本國立精神・神經醫療研究中心的網頁這樣寫：',
      notHere:'也有不在這裏的名稱。',
      noDoubt:'請不要用這份一覽去懷疑身邊的人。'
    },
    madoguchi: {
      title:'諮詢服務',
      nowHead:'現在非常難受的時候（不分日夜）',
      textHead:'打電話有困難的話，可以用文字',
      dayHead:'白天諮詢'
    },
    learn: {
      title:'先了解的事',
      step:'{n} / {m}', prev:'上一步', next:'下一步',
      srcHead:'出處', allSrcHead:'所有出處'
    }
  }
};

/* フランス語は « と » の内側と、» : ; ? ! の前を改行しない空白にする(約物が行の端に離れて残らないように。data.js は _make_data.js の frTypo で同じことをする) */
var NB = String.fromCharCode(160);
(function nb(o){
  for(var k in o){
    if(typeof o[k] === 'string') o[k] = o[k].replace(/« /g, '«' + NB).replace(/ ([»:;?!])/g, NB + '$1');
    else if(o[k] && typeof o[k] === 'object') nb(o[k]);
  }
})(fr);

/* ============ it(2026-10-29 多国籍版・イタリアの国と合わせて足す。アプリの正式名は英語名のまま。SPEC_V1 17-1:
   アプリ → 本人は tu(INPS・機会均等局の呼びかけ)・カードの文は1人称で男女の形を避ける(名詞と動詞)・引用符は « »・ダッシュなし。
   使わない語は _ban_it.js(normale・diagnosi の肯定の形・test・tipo など)。気もちを聞く 24時間の電話は無いので「24時間」と書かない(SPEC 17-3) ============ */
var it = {
  app: { name:'From Worries to Help - SOYOGI', short:'From Worries to Help', tagline:'Metti in parole quello che ti preoccupa e fai un passo verso l\'aiuto.' },
  nav: { home:'Scegli', names:'Guida ai nomi', madoguchi:'Dove chiedere', learn:'Da sapere', set:'Impo' + SHY + 'stazioni' },
  langName: { ja:'giapponese', en:'inglese', fr:'francese', de:'tedesco', dech:'tedesco (Svizzera)', es:'spagnolo (Spagna)', esmx:'spagnolo (Messico)', escl:'spagnolo (Cile)', esar:'spagnolo (Argentina)', esuy:'spagnolo (Uruguay)', esco:'spagnolo (Colombia)', nl:'olandese', ko:'coreano', zh:'cinese', zhhk:'cinese (Hong Kong)', it:'italiano', sv:'svedese', pt:'portoghese (Brasile)', ptpt:'portoghese (Portogallo)', ar:'arabo', hi:'hindi', th:'thailandese', pl:'polacco', fil:'filippino', tr:'turco', idn:'indonesiano' },   // «Mostra in ...»
  common: {
    ok:'OK', cancel:'Annulla', save:'Salva', del:'Cancella', back:'Indietro', close:'Chiudi',
    yes:'Sì', no:'No', add:'Aggiungi', edit:'Modifica', next:'Avanti', prev:'Precedente', done:'Fatto',
    saved:'Salvato ✓', saveFail:'Non è stato possibile salvare', storageFull:'Non c\'è più spazio: non è stato possibile salvare',
    deleted:'Cancellato', delConfirm:'Vuoi davvero cancellarlo?', empty:'Non c\'è ancora niente',
    optional:'Non serve compilare tutto.', today:'Oggi',
    photo: {
      camera:'Scatta una foto', roll:'Scegli una foto',
      cropTitle:'Ritaglia la foto', cropHint:'Spostala con il dito o con le frecce e cambia la grandezza con il cursore.',
      zoom:'Grandezza', panUp:'Su', panDown:'Giù', panLeft:'Sinistra', panRight:'Destra',
      make:'Usa questa', fail:'Non è stato possibile caricare la foto'
    }
  },
  set: {
    hNormal:'Impostazioni di base',
    hBackup:'Cambiare telefono (copia di sicurezza)',
    fs:'Grandezza del testo', fsSizes:['Standard','Grande','Molto grande'],
    lang:'ことば / Language',
    theme:'Colore', themes:['Verde','Azzurro','Bianco','Nero'],
    bgm:'Musica', bgms:['Nessuna','Suono verde','Suono azzurro'],
    sound:'Suono al tocco', on:'Attivo', off:'Disattivo',
    country:'Paese', countryPick:'Scegline uno',
    bkHint:'Se cambi telefono, tocca «Esporta» per salvare un file e, sul telefono nuovo, tocca «Importa». Il file contiene solo le impostazioni, come paese, lingua e dimensione del testo. Le tue risposte e ciò che hai scritto non ci sono.',
    bkExport:'Esporta', bkImport:'Importa',
    exported:'Esportato ✓', imported:'Importato ✓', importFail:'Non è stato possibile importare',
    note:'Le tue risposte e quello che scrivi non vengono salvati (si cancellano quando chiudi l\'app o torni all\'inizio). Su questo dispositivo restano solo le impostazioni. Non viene inviato nulla da nessuna parte.',
    privacy:'Informativa sulla privacy',
    credit:'Sviluppata da SOYOGI, un punto di ascolto su assistenza e sostegno'
  },
  guide: {
    title:'Come si usa', step:'{n} / {m}', start:'Ho capito', again:'Rivedi',
    countryNote:'L\'app mostra dove chiedere aiuto e informazioni di pagine pubbliche del paese che scegli. La scelta resta solo su questo dispositivo e puoi cambiarla dopo nelle Impostazioni.',
    countryNeed:'Prima scegli un paese',
    urgent:'Adesso sto molto male',
    heads:[
      'Che cosa puoi fare con questa app',
      'Questa non è una diagnosi',
      'Le tue risposte non vengono salvate',
      'Se stai così male che vorresti sparire'
    ],
    bodies:[
      'Metti in parole quello che ti preoccupa e guarda dove puoi chiedere aiuto e quali nomi i professionisti possono verificare quando ne parli.\nNella pagina iniziale scegli quello che somiglia di più a ciò che ti succede. Poi le domande arrivano una alla volta.',
      'Se qui compare un nome, questo non è una diagnosi.\nAnche senza una diagnosi puoi chiedere aiuto per le tue difficoltà, così come sono.',
      'Le tue risposte non vengono inviate da nessuna parte e non vengono salvate su questo dispositivo (si cancellano quando chiudi l\'app o torni all\'inizio).\nSi salvano solo impostazioni come la lingua e la grandezza del testo.',
      'Con il pulsante in alto nella pagina iniziale puoi vedere subito i numeri da chiamare.'
    ]
  },
  screen: {
    ui: {
      src:'{org} «{title}» {url} (consultato il {date})',
      edited:', adattato da SOYOGI',
      editedTr:', adattato e tradotto da SOYOGI',
      ref:', scritto da SOYOGI con parole proprie a partire da questa pagina',
      quoted:', citato in una traduzione di SOYOGI',
      quotedSame:', citato',
      upd:' (pagina aggiornata il {upd})',
      updNone:' (la pagina non indica una data di aggiornamento)',
      copy:'Copia', copied:'Copiato', copyFail:'Non è stato possibile copiare',
      close:'Chiudi',
      call:'Chiama il {tel}',
      text:'Invia un SMS al {tel}',
      checked:'Verificato il {date}. Numeri e orari possono cambiare.',
      checkedOld:'Sono passati più di 3 mesi da questa data. Controlla il numero sulla pagina dell’ente.',
      soon:'In preparazione',
      crisisBtn:'Sto così male che vorrei sparire',
      crisisHead:'Se adesso stai molto male',
      countryHead:'Dove chiedere aiuto: {country}'
    },
    home: {
      title:'Scegli',
      lead:'Scegli quello che somiglia di più a ciò che ti preoccupa adesso.',
      other:'Anche se quello che ti succede non corrisponde a nessuna di queste voci, puoi chiedere aiuto così come è.',
      labels:{
        mood:'Umore giù, senza energie',
        anxiety:'Molta preoccupazione o tensione',
        repeat:'Faccio fatica a smettere di controllare o di ripetere',
        after:'Un\'esperienza dura continua a pesarmi',
        sleep:'Difficoltà con il sonno',
        eating:'Difficoltà con il cibo',
        habit:'Faccio fatica a smettere con alcol, gioco d\'azzardo o videogiochi',
        attention:'Difficoltà di attenzione o di organizzazione',
        social:'Difficoltà nei rapporti, nelle abitudini o con i sensi',
        reading:'Difficoltà a leggere, scrivere o fare i calcoli',
        wave:'Grandi alti e bassi dell\'umore'
      }
    },
    flow: {
      step:'{n} / {m}', close:'Chiudi', back:'Indietro', next:'Avanti',
      ownPh:'Scrivilo tu (una riga, se vuoi)',
      linePh:'Una riga (se vuoi)',
      optional:'Non serve scrivere niente.',
      qScenes:'Scegli quello che ti succede spesso (quante cose vuoi)',
      qRecent:'Quando è successo l\'ultima volta?',
      qRecentNo:'Quando non è successo?',
      qSince:'Da quando?',
      since:{
        w2:'Nelle ultime 1 o 2 settimane', m1:'Da circa un mese', m6:'Da circa sei mesi', y1:'Da più di un anno',
        small:'Da sempre', school:'Già quando andavo a scuola', unknown:'Non lo so'
      },
      qSpread:'Dove succede?',
      spread:{ one:'Solo in un ambito', many:'In più ambiti (a casa, a scuola o al lavoro, fuori)', unknown:'Non lo so' },
      qDegree:'Quanto ti pesa?',
      degree:{ bit:'Un po\'', much:'Abbastanza', very:'Molto (la vita di tutti i giorni non va più avanti)', effort:'Riesco ad andare avanti, ma con molta fatica' },
      qAsks:'C\'è qualcosa che vorresti dalle persone a cui chiedi aiuto? (quante cose vuoi)',
      qOthers:'Qualcuno intorno a te ti ha detto di notare un cambiamento in te o che sembri in difficoltà?',
      others:{ yes:'Sì', no:'No', unknown:'Non lo so' },
      gone:'Torna alla pagina iniziale e scegli di nuovo che cosa ti preoccupa.',
      toHome:'Vai all\'inizio'
    },
    result: {
      r1Head:'Le mie difficoltà',
      card:{
        trouble:'In che cosa ho difficoltà', recent:'L\'ultima volta che è successo', recentNo:'Una volta in cui non è successo', since:'Da quando',
        spread:'Dove succede', degree:'Quanto mi pesa', others:'Che cosa mi hanno detto le persone intorno a me', asks:'Che cosa mi aiuterebbe'
      },
      cardSince:{
        w2:'Nelle ultime 1 o 2 settimane', m1:'Da circa un mese', m6:'Da circa sei mesi', y1:'Da più di un anno',
        small:'Da sempre', school:'Già quando andavo a scuola', unknown:'Non lo so'
      },
      cardSpread:{ one:'Solo in un ambito', many:'In più ambiti (a casa, a scuola o al lavoro, fuori)', unknown:'Non lo so' },
      cardDegree:{ bit:'Un po\'', much:'Abbastanza', very:'Molto (la vita di tutti i giorni non va più avanti)', effort:'Riesco ad andare avanti, ma con molta fatica' },
      cardOthers:{ yes:'Qualcuno mi ha detto di notare un cambiamento in me o che sembro in difficoltà', no:'Nessuno me l\'ha detto', unknown:'Non lo so' },
      empty:'Non hai ancora scelto niente.',
      copy:'Copia', show:'Mostra in grande',
      read:'Leggi ad alta voce', readStop:'Ferma',
      copied:'Copiato. Dopo averlo incollato in un\'altra app, puoi cancellarlo.',
      noName:'Anche senza una diagnosi puoi raccontare quello che ti succede così come è scritto qui.',
      mainLang:'Mostra in {lang}',
      backLang:'Torna alla mia lingua',
      junbi:'Prepararsi alla visita con «Prima della visita» (appunti su ciò che ti preoccupa, una linea del tempo, documenti di prima)',
      back:'Indietro', next:'Avanti', prev:'Precedente', home:'Vai all\'inizio',
      r2Head:'Dove chiedere aiuto',
      meyasuHead:'Un orientamento per chiedere aiuto (da una pagina pubblica)',
      generalHead:'Da pagine pubbliche',
      yourAns:'Le risposte che hai scelto',
      ansSince:'Da quando: {v}', ansDegree:'Quanto ti pesa: {v}', notChosen:'Non scelto',
      same:'Se ti sembra vicino a questo orientamento, pensa a chiedere aiuto. Anche se hai dubbi, se stai male puoi parlarne.',
      winHead:'Dove puoi chiedere aiuto',
      toNames:'Vedi l\'elenco dei nomi',
      r3Head:'Nomi che si possono verificare quando chiedi aiuto',
      toLearn:'Leggi: «{h}»', toLearnNote:'Ci sono anche esempi di come chiedere comprensione e piccoli accorgimenti.'
    },
    names: {
      title:'Guida ai nomi',
      lead:'Scegli un gruppo di difficoltà per vedere l\'elenco dei nomi che si possono verificare quando chiedi aiuto. Puoi vederlo senza rispondere a nessuna domanda.',
      back:'Torna ai gruppi',
      pre:'Sono nomi che i professionisti della salute possono verificare quando chiedi aiuto. Una stessa difficoltà può avere cause molto diverse. Questo elenco non è una diagnosi. Anche se chiedi aiuto, può darsi che non ti venga dato nessun nome.',
      howLead:'Su come si arriva a un nome, una pagina del Centro nazionale di neurologia e psichiatria del Giappone scrive:',
      notHere:'Può anche essere un nome che non è in questo elenco.',
      noDoubt:'Non usare questo elenco per giudicare le persone intorno a te.'
    },
    madoguchi: {
      title:'Dove chiedere aiuto',
      nowHead:'Se adesso stai molto male',
      textHead:'Se telefonare è difficile: per messaggio',
      dayHead:'Chiedere aiuto di giorno'
    },
    learn: {
      title:'Da sapere',
      step:'{n} / {m}', prev:'Precedente', next:'Avanti',
      srcHead:'Fonti', allSrcHead:'Tutte le fonti'
    }
  }
};

/* ============ sv(2026-11-01 多国籍版・スウェーデンの国と合わせて足す。アプリの正式名は英語名のまま。
   本人は du・引用符は ” ”・ダッシュなし。使う語と使わない語は調べ第1便(S01・S00)のあとに見直す ============ */
var sv = {
  app: { name:'From Worries to Help - SOYOGI', short:'From Worries to Help', tagline:'Sätt ord på det som är svårt och ta ett steg mot att få hjälp.' },
  nav: { home:'Välj', names:'Namn' + SHY + 'guide', madoguchi:'Få hjälp', learn:'Bra att veta', set:'Inställ' + SHY + 'ningar' },
  langName: { ja:'japanska', en:'engelska', fr:'franska', de:'tyska', dech:'tyska (Schweiz)', es:'spanska (Spanien)', esmx:'spanska (Mexiko)', escl:'spanska (Chile)', esar:'spanska (Argentina)', esuy:'spanska (Uruguay)', esco:'spanska (Colombia)', nl:'nederländska', ko:'koreanska', zh:'kinesiska', zhhk:'kinesiska (Hongkong)', it:'italienska', sv:'svenska', pt:'portugisiska (Brasilien)', ptpt:'portugisiska (Portugal)', ar:'arabiska', hi:'hindi', th:'thailändska', pl:'polska', fil:'filipino', tr:'turkiska', idn:'indonesiska' },   // ”Visa på ...”
  common: {
    ok:'OK', cancel:'Avbryt', save:'Spara', del:'Radera', back:'Tillbaka', close:'Stäng',
    yes:'Ja', no:'Nej', add:'Lägg till', edit:'Ändra', next:'Nästa', prev:'Föregående', done:'Klart',
    saved:'Sparat ✓', saveFail:'Det gick inte att spara', storageFull:'Det finns inget utrymme kvar, så det gick inte att spara',
    deleted:'Raderat', delConfirm:'Vill du verkligen radera det?', empty:'Här finns inget ännu',
    optional:'Du behöver inte fylla i allt.', today:'I dag',
    photo: {
      camera:'Ta ett foto', roll:'Välj ett foto',
      cropTitle:'Beskär fotot', cropHint:'Flytta det med fingret eller med pilarna och ändra storleken med reglaget.',
      zoom:'Storlek', panUp:'Upp', panDown:'Ner', panLeft:'Vänster', panRight:'Höger',
      make:'Använd det här', fail:'Det gick inte att läsa in fotot'
    }
  },
  set: {
    hNormal:'Grundinställningar',
    hBackup:'Byta telefon (säkerhetskopia)',
    fs:'Textstorlek', fsSizes:['Standard','Stor','Mycket stor'],
    lang:'ことば / Language',
    theme:'Färg', themes:['Grön','Ljusblå','Vit','Svart'],
    bgm:'Musik', bgms:['Ingen','Grönt ljud','Ljusblått ljud'],
    sound:'Ljud vid tryck', on:'På', off:'Av',
    country:'Land', countryPick:'Välj ett',
    bkHint:'Om du byter telefon trycker du på ”Exportera” för att spara en fil och sedan på ”Importera” i den nya telefonen. Filen innehåller bara dina inställningar, som land, språk och textstorlek. Dina svar och det du skrivit finns inte med.',
    bkExport:'Exportera', bkImport:'Importera',
    exported:'Exporterat ✓', imported:'Importerat ✓', importFail:'Det gick inte att importera',
    note:'Dina svar och det du skriver sparas inte (de raderas när du stänger appen eller går tillbaka till början). På den här enheten sparas bara inställningarna. Ingenting skickas någonstans.',
    privacy:'Integritetspolicy',
    credit:'Utvecklad av SOYOGI, en plats där man kan prata om omsorg och stöd'
  },
  guide: {
    title:'Så använder du appen', step:'{n} / {m}', start:'Jag förstår', again:'Visa igen',
    countryNote:'Appen visar var du kan få hjälp och information från offentliga sidor i det land du väljer. Valet sparas bara på den här enheten och du kan ändra det senare under Inställningar.',
    countryNeed:'Välj ett land först',
    urgent:'Jag mår mycket dåligt just nu',
    heads:[
      'Det här kan du göra med appen',
      'Det här är ingen diagnos',
      'Dina svar sparas inte',
      'Om du mår så dåligt att du vill försvinna'
    ],
    bodies:[
      'Sätt ord på det som är svårt och se var du kan få hjälp och vilka namn vårdpersonal kan ta upp när du berättar.\nPå startsidan väljer du det som liknar mest det du är med om. Sedan kommer frågorna en i taget.',
      'Om ett namn visas här är det ingen diagnos.\nÄven utan en diagnos kan du söka hjälp för det som är svårt, precis som det är.',
      'Dina svar skickas inte någonstans och sparas inte på den här enheten (de raderas när du stänger appen eller går tillbaka till början).\nBara inställningar som språk och textstorlek sparas.',
      'Med knappen högst upp på startsidan kan du direkt se vilka nummer du kan ringa.'
    ]
  },
  screen: {
    ui: {
      src:'{org} ”{title}” {url} (hämtad {date})',
      edited:', bearbetad av SOYOGI',
      editedTr:', bearbetad och översatt av SOYOGI',
      ref:', skriven av SOYOGI med egna ord utifrån den här sidan',
      quoted:', citerad i SOYOGI:s översättning',
      quotedSame:', citerad',
      upd:' (sidan uppdaterad {upd})',
      updNone:' (sidan anger inget datum för uppdatering)',
      copy:'Kopiera', copied:'Kopierat', copyFail:'Det gick inte att kopiera',
      close:'Stäng',
      call:'Ring {tel}',
      text:'Skicka sms till {tel}',
      checked:'Hämtad {date}. Nummer och tider kan ändras.',   // «kontrollerad»・«verifierad» は認証と読めるので使わない(SPEC 18-1)
      checkedOld:'Det har gått mer än 3 månader sedan det datumet. Se efter numret på den officiella sidan.',
      soon:'Kommer snart',
      crisisBtn:'Jag mår så dåligt att jag vill försvinna',
      crisisHead:'Om du mår mycket dåligt just nu',
      countryHead:'Här kan du få hjälp: {country}'
    },
    home: {
      title:'Välj',
      lead:'Välj det som liknar mest det som är svårt för dig just nu.',
      other:'Även om det du är med om inte passar in på något av detta kan du söka hjälp precis som det är.',
      labels:{
        mood:'Nedstämd, utan ork',
        anxiety:'Mycket oro eller spänning',
        repeat:'Svårt att sluta kontrollera eller upprepa saker',
        after:'En svår upplevelse fortsätter att tynga mig',
        sleep:'Svårigheter med sömnen',
        eating:'Svårigheter med maten',
        habit:'Svårt att sluta med alkohol, spel om pengar eller datorspel',
        attention:'Svårigheter med uppmärksamhet eller att organisera',
        social:'Svårigheter med relationer, vanor eller sinnesintryck',
        reading:'Svårigheter att läsa, skriva eller räkna',
        wave:'Stora svängningar i humöret'
      }
    },
    flow: {
      step:'{n} / {m}', close:'Stäng', back:'Tillbaka', next:'Nästa',
      ownPh:'Skriv själv (en rad, om du vill)',
      linePh:'En rad (om du vill)',
      optional:'Du behöver inte skriva något.',
      qScenes:'Välj det som ofta händer dig (så många du vill)',
      qRecent:'När hände det senast?',
      qRecentNo:'När hände det inte?',
      qSince:'Sedan när?',
      since:{
        w2:'De senaste en eller två veckorna', m1:'Sedan ungefär en månad', m6:'Sedan ungefär ett halvår', y1:'Sedan mer än ett år',
        small:'Så länge jag kan minnas', school:'Redan när jag gick i skolan', unknown:'Vet inte'
      },
      qSpread:'Var händer det?',
      spread:{ one:'Bara på ett ställe', many:'På flera ställen (hemma, i skolan eller på jobbet, ute)', unknown:'Vet inte' },
      qDegree:'Hur mycket tynger det dig?',
      degree:{ bit:'Lite', much:'Ganska mycket', very:'Mycket (vardagen fungerar inte längre)', effort:'Jag klarar mig, men det kostar mycket kraft' },
      qAsks:'Finns det något du vill att de du söker hjälp hos ska göra? (så många du vill)',
      qOthers:'Har någon omkring dig sagt att de märker en förändring hos dig eller att du verkar ha det svårt?',
      others:{ yes:'Ja', no:'Nej', unknown:'Vet inte' },
      gone:'Gå tillbaka till startsidan och välj igen vad som är svårt.',
      toHome:'Till början'
    },
    result: {
      r1Head:'Det som är svårt för mig',
      card:{
        trouble:'Det här har jag svårt med', recent:'Senast det hände', recentNo:'En gång när det inte hände', since:'Sedan när',
        spread:'Var det händer', degree:'Hur mycket det tynger mig', others:'Det här har personer omkring mig sagt', asks:'Det här skulle hjälpa mig'
      },
      cardSince:{
        w2:'De senaste en eller två veckorna', m1:'Sedan ungefär en månad', m6:'Sedan ungefär ett halvår', y1:'Sedan mer än ett år',
        small:'Så länge jag kan minnas', school:'Redan när jag gick i skolan', unknown:'Vet inte'
      },
      cardSpread:{ one:'Bara på ett ställe', many:'På flera ställen (hemma, i skolan eller på jobbet, ute)', unknown:'Vet inte' },
      cardDegree:{ bit:'Lite', much:'Ganska mycket', very:'Mycket (vardagen fungerar inte längre)', effort:'Jag klarar mig, men det kostar mycket kraft' },
      cardOthers:{ yes:'Någon har sagt att de märker en förändring hos mig eller att jag verkar ha det svårt', no:'Ingen har sagt det', unknown:'Vet inte' },
      empty:'Du har inte valt något ännu.',
      copy:'Kopiera', show:'Visa stort',
      read:'Läs upp', readStop:'Stoppa',
      copied:'Kopierat. När du har klistrat in det i en annan app kan du radera det.',
      noName:'Även utan en diagnos kan du berätta om det du är med om så som det står här.',
      mainLang:'Visa på {lang}',
      backLang:'Tillbaka till mitt språk',
      junbi:'Förbered besöket med ”Före besöket” (anteckningar om det som är svårt, en tidslinje, tidigare papper)',
      back:'Tillbaka', next:'Nästa', prev:'Föregående', home:'Till början',
      r2Head:'Var du kan få hjälp',
      meyasuHead:'En vägledning för när du kan söka hjälp (från en offentlig sida)',
      generalHead:'Från offentliga sidor',
      yourAns:'Svaren du valde',
      ansSince:'Sedan när: {v}', ansDegree:'Hur mycket det tynger: {v}', notChosen:'Inte valt',
      same:'Om det känns nära den här vägledningen, fundera på att söka hjälp. Även om du är osäker kan du prata om det om du mår dåligt.',
      winHead:'Här kan du söka hjälp',
      toNames:'Se listan med namn',
      r3Head:'Namn som kan tas upp när du söker hjälp',
      toLearn:'Läs: ”{h}”', toLearnNote:'Där finns också exempel på hur du kan be om förståelse och små anpassningar.'
    },
    names: {
      title:'Namnguide',
      lead:'Välj ett område med svårigheter för att se listan med namn som kan tas upp när du söker hjälp. Du kan se den utan att svara på några frågor.',
      back:'Tillbaka till områdena',
      pre:'Det här är namn som vårdpersonal kan ta upp när du söker hjälp. Samma svårighet kan ha mycket olika orsaker. Listan är ingen diagnos. Även om du söker hjälp är det inte säkert att du får något namn.',
      howLead:'Om hur man kommer fram till ett namn skriver en sida från Japans nationella center för neurologi och psykiatri:',
      notHere:'Det kan också vara ett namn som inte finns i den här listan.',
      noDoubt:'Använd inte listan för att sätta namn på människor omkring dig.'
    },
    madoguchi: {
      title:'Var du kan få hjälp',
      nowHead:'Om du mår mycket dåligt just nu',
      textHead:'Om det är svårt att ringa: skriv',
      dayHead:'Söka hjälp dagtid'
    },
    learn: {
      title:'Bra att veta',
      step:'{n} / {m}', prev:'Föregående', next:'Nästa',
      srcHead:'Källor', allSrcHead:'Alla källor'
    }
  }
};

/* ============ pt(2026-11-01 多国籍版・ブラジルの国と合わせて足す。ブラジルのポルトガル語(pt-BR)。アプリの正式名は英語名のまま。
   本人は você・引用符は “ ”・ダッシュなし・1人称の形容詞と過去分詞は男女で変わるので名詞と動詞で書く(SPEC 19-5) ============ */
var pt = {
  app: { name:'From Worries to Help - SOYOGI', short:'From Worries to Help', tagline:'Coloque em palavras o que está difícil e dê um passo para buscar ajuda.' },
  nav: { home:'Escolher', names:'Guia de nomes', madoguchi:'Ajuda', learn:'Bom saber', set:'Configu' + SHY + 'rações' },
  langName: { ja:'japonês', en:'inglês', fr:'francês', de:'alemão', dech:'alemão (Suíça)', es:'espanhol (Espanha)', esmx:'espanhol (México)', escl:'espanhol (Chile)', esar:'espanhol (Argentina)', esuy:'espanhol (Uruguai)', esco:'espanhol (Colômbia)', nl:'holandês', ko:'coreano', zh:'chinês', zhhk:'chinês (Hong Kong)', it:'italiano', sv:'sueco', pt:'português (Brasil)', ptpt:'português (Portugal)', ar:'árabe', hi:'hindi', th:'tailandês', pl:'polonês', fil:'filipino', tr:'turco', idn:'indonésio' },   // “Mostrar em ...”
  common: {
    ok:'OK', cancel:'Cancelar', save:'Salvar', del:'Excluir', back:'Voltar', close:'Fechar',
    yes:'Sim', no:'Não', add:'Adicionar', edit:'Editar', next:'Próximo', prev:'Anterior', done:'Concluir',
    saved:'Salvo ✓', saveFail:'Não foi possível salvar', storageFull:'Não há mais espaço, por isso não foi possível salvar',
    deleted:'Excluído', delConfirm:'Quer mesmo excluir?', empty:'Ainda não há nada aqui',
    optional:'Você não precisa preencher tudo.', today:'Hoje',
    photo: {
      camera:'Tirar uma foto', roll:'Escolher uma foto',
      cropTitle:'Recortar a foto', cropHint:'Mova com o dedo ou com as setas e mude o tamanho com o controle deslizante.',
      zoom:'Tamanho', panUp:'Para cima', panDown:'Para baixo', panLeft:'Para a esquerda', panRight:'Para a direita',
      make:'Usar esta', fail:'Não foi possível abrir a foto'
    }
  },
  set: {
    hNormal:'Configurações básicas',
    hBackup:'Trocar de celular (cópia de segurança)',
    fs:'Tamanho do texto', fsSizes:['Padrão','Grande','Muito grande'],
    lang:'ことば / Language',
    theme:'Cor', themes:['Verde','Azul-claro','Branco','Preto'],
    bgm:'Música', bgms:['Nenhuma','Som verde','Som azul-claro'],
    sound:'Som ao tocar', on:'Ligado', off:'Desligado',
    country:'País', countryPick:'Escolha um',
    bkHint:'Se você trocar de celular, toque em “Exportar” para salvar um arquivo e depois em “Importar” no celular novo. O arquivo guarda só as suas configurações, como país, idioma e tamanho do texto. Suas respostas e o que você escreveu não ficam nele.',
    bkExport:'Exportar', bkImport:'Importar',
    exported:'Exportado ✓', imported:'Importado ✓', importFail:'Não foi possível importar',
    note:'Suas respostas e o que você escreve não são guardados (são apagados quando você fecha o app ou volta ao início). Neste aparelho ficam guardadas só as configurações. Nada é enviado para lugar nenhum.',
    privacy:'Política de privacidade',
    credit:'Desenvolvido por SOYOGI, um lugar para conversar sobre cuidado e apoio'
  },
  guide: {
    title:'Como usar o app', step:'{n} / {m}', start:'Entendi', again:'Ver de novo',
    countryNote:'O app mostra onde buscar ajuda e informações de páginas públicas do país que você escolher. A escolha fica guardada só neste aparelho, e você pode mudá-la depois em Configurações.',
    countryNeed:'Escolha um país primeiro',
    urgent:'Estou muito mal agora',
    heads:[
      'O que você pode fazer com o app',
      'Isto não é um diagnóstico',
      'Suas respostas não são guardadas',
      'Se você estiver tão mal a ponto de querer sumir'
    ],
    bodies:[
      'Coloque em palavras o que está difícil e veja onde buscar ajuda e quais nomes os profissionais de saúde podem mencionar quando você conversar com eles.\nNa tela inicial, escolha o que mais se parece com o que você está vivendo. Depois, as perguntas aparecem uma de cada vez.',
      'Se um nome aparecer aqui, isso não é um diagnóstico.\nMesmo sem um diagnóstico, você pode buscar ajuda pelo que está difícil, do jeito que está.',
      'Suas respostas não são enviadas para lugar nenhum e não ficam guardadas neste aparelho (são apagadas quando você fecha o app ou volta ao início).\nSó ficam guardadas configurações como o idioma e o tamanho do texto.',
      'Com o botão no alto da tela inicial, você vê na hora para quais números pode ligar.'
    ]
  },
  screen: {
    ui: {
      src:'{org} “{title}” {url} (acesso em {date})',
      edited:', adaptado por SOYOGI',
      editedTr:', adaptado e traduzido por SOYOGI',
      ref:', escrito por SOYOGI com palavras próprias, com base nesta página',
      quoted:', citado em tradução de SOYOGI',
      quotedSame:', citado',
      upd:' (página atualizada em {upd})',
      updNone:' (a página não informa data de atualização)',
      copy:'Copiar', copied:'Copiado', copyFail:'Não foi possível copiar',
      close:'Fechar',
      call:'Ligar para {tel}',
      text:'Enviar SMS para {tel}',
      checked:'Acesso em {date}. Números e horários podem mudar.',   // «verificado»・«certificado» は認証と読めるので使わない(SPEC 19-5)
      checkedOld:'Faz mais de 3 meses desde essa data. Confira o número na página oficial.',
      soon:'Em breve',
      crisisBtn:'Estou tão mal que tenho vontade de sumir',
      crisisHead:'Se você está muito mal agora',
      countryHead:'Onde buscar ajuda: {country}'
    },
    home: {
      title:'Escolher',
      lead:'Escolha o que mais se parece com o que está difícil para você agora.',
      other:'Você também pode buscar ajuda por dificuldades que não aparecem aqui, do jeito que elas são.',
      labels:{
        mood:'Desânimo, sem energia',
        anxiety:'Muita preocupação ou tensão',
        repeat:'Difícil parar de conferir ou repetir coisas',
        after:'Uma experiência difícil continua pesando',
        sleep:'Dificuldades com o sono',
        eating:'Dificuldades com a alimentação',
        habit:'Álcool, apostas ou jogos eletrônicos: difícil parar',
        attention:'Dificuldades de atenção ou de organização',
        social:'Dificuldades com relações, rotinas ou estímulos dos sentidos',
        reading:'Dificuldades para ler, escrever ou fazer contas',
        wave:'Grandes oscilações de humor'
      }
    },
    flow: {
      step:'{n} / {m}', close:'Fechar', back:'Voltar', next:'Próximo',
      ownPh:'Escreva com suas palavras (uma linha, se quiser)',
      linePh:'Uma linha (se quiser)',
      optional:'Você não precisa escrever nada.',
      qScenes:'Escolha o que costuma acontecer com você (quantas opções quiser)',
      qRecent:'Quando aconteceu pela última vez?',
      qRecentNo:'Quando não aconteceu?',
      qSince:'Desde quando?',
      since:{
        w2:'Nas últimas uma ou duas semanas', m1:'Há cerca de um mês', m6:'Há cerca de seis meses', y1:'Há mais de um ano',
        small:'Desde que me lembro', school:'Já na época da escola', unknown:'Não sei'
      },
      qSpread:'Onde acontece?',
      spread:{ one:'Só em um lugar', many:'Em vários lugares (em casa, na escola ou no trabalho, na rua)', unknown:'Não sei' },
      qDegree:'Quanto isso pesa para você?',
      degree:{ bit:'Um pouco', much:'Bastante', very:'Muito (o dia a dia já não funciona)', effort:'Eu dou conta, mas com muito esforço' },
      qAsks:'Há algo que você gostaria que as pessoas a quem você pede ajuda fizessem? (quantas opções quiser)',
      qOthers:'Alguém perto de você disse que percebe uma mudança em você ou que você parece estar passando por dificuldades?',
      others:{ yes:'Sim', no:'Não', unknown:'Não sei' },
      gone:'Volte à tela inicial e escolha de novo o que está difícil.',
      toHome:'Para o início'
    },
    result: {
      r1Head:'O que está difícil para mim',
      card:{
        trouble:'Tenho dificuldade com isto', recent:'A última vez que aconteceu', recentNo:'Uma vez em que não aconteceu', since:'Desde quando',
        spread:'Onde acontece', degree:'Quanto isso pesa para mim', others:'O que as pessoas perto de mim disseram', asks:'O que me ajudaria'
      },
      cardSince:{
        w2:'Nas últimas uma ou duas semanas', m1:'Há cerca de um mês', m6:'Há cerca de seis meses', y1:'Há mais de um ano',
        small:'Desde que me lembro', school:'Já na época da escola', unknown:'Não sei'
      },
      cardSpread:{ one:'Só em um lugar', many:'Em vários lugares (em casa, na escola ou no trabalho, na rua)', unknown:'Não sei' },
      cardDegree:{ bit:'Um pouco', much:'Bastante', very:'Muito (o dia a dia já não funciona)', effort:'Eu dou conta, mas com muito esforço' },
      cardOthers:{ yes:'Alguém disse que percebe uma mudança em mim ou que pareço estar passando por dificuldades', no:'Ninguém disse isso', unknown:'Não sei' },
      empty:'Você ainda não escolheu nada.',
      copy:'Copiar', show:'Mostrar grande',
      read:'Ler em voz alta', readStop:'Parar',
      copied:'Copiado. Depois de colar em outro app, você pode apagar.',
      noName:'Mesmo sem um diagnóstico, você pode contar o que está vivendo do jeito que está escrito aqui.',
      mainLang:'Mostrar em {lang}',
      backLang:'Voltar ao meu idioma',
      junbi:'Prepare a conversa com “Antes da consulta” (anotações sobre o que está difícil, uma linha do tempo, papéis anteriores)',
      back:'Voltar', next:'Próximo', prev:'Anterior', home:'Para o início',
      r2Head:'Onde buscar ajuda',
      meyasuHead:'Uma orientação sobre quando buscar ajuda (de uma página pública)',
      generalHead:'De páginas públicas',
      yourAns:'As respostas que você escolheu',
      ansSince:'Desde quando: {v}', ansDegree:'Quanto pesa: {v}', notChosen:'Não escolhido',
      same:'Se parecer próximo desta orientação, pense em buscar ajuda. Mesmo sem ter certeza, se você está mal, pode conversar sobre isso.',
      winHead:'Onde você pode buscar ajuda',
      toNames:'Ver a lista de nomes',
      r3Head:'Nomes que podem ser mencionados quando você busca ajuda',
      toLearn:'Leia: “{h}”', toLearnNote:'Lá também há exemplos de como pedir compreensão e pequenos ajustes.'
    },
    names: {
      title:'Guia de nomes',
      lead:'Escolha uma área de dificuldade para ver a lista de nomes que podem ser mencionados quando você busca ajuda. Dá para ver sem responder a nenhuma pergunta.',
      back:'Voltar às áreas',
      pre:'Estes são nomes que profissionais de saúde podem mencionar quando você busca ajuda. A mesma dificuldade pode ter causas muito diferentes. A lista não é um diagnóstico. Mesmo buscando ajuda, não é certo que você receba algum nome.',
      howLead:'Sobre como se chega a um nome, uma página do Centro Nacional de Neurologia e Psiquiatria do Japão escreve:',
      notHere:'Também pode ser um nome que não está nesta lista.',
      noDoubt:'Não use a lista para dar nomes às pessoas ao seu redor.'
    },
    madoguchi: {
      title:'Onde buscar ajuda',
      nowHead:'Se você está muito mal agora',
      textHead:'Se ligar é difícil: por mensagem de texto',
      dayHead:'Buscar ajuda durante o dia'
    },
    learn: {
      title:'Bom saber',
      step:'{n} / {m}', prev:'Anterior', next:'Próximo',
      srcHead:'Fontes', allSrcHead:'Todas as fontes'
    }
  }
};

/* ============ ptpt(2026-11-13 多国籍版・ポルトガルの国と合わせて足す。ポルトガルのポルトガル語 pt-PT・AO90 の綴り。SPEC_V1 27-2・27-3・PT07 表6。
   ブラジルの pt を写し、você を使わず主語を出さない三人称と o seu / a sua・para si に直した。引用符は « »。ダッシュなし。ネイティブの点検は受けていない ============ */
var ptpt = {
  app: { name:'From Worries to Help - SOYOGI', short:'From Worries to Help', tagline:'Ponha em palavras o que está difícil e dê um passo para procurar ajuda.' },
  nav: { home:'Escolher', names:'Guia de nomes', madoguchi:'Ajuda', learn:'Bom saber', set:'Defini' + SHY + 'ções' },
  langName: { ja:'japonês', en:'inglês', fr:'francês', de:'alemão', dech:'alemão (Suíça)', es:'espanhol (Espanha)', esmx:'espanhol (México)', escl:'espanhol (Chile)', esar:'espanhol (Argentina)', esuy:'espanhol (Uruguai)', esco:'espanhol (Colômbia)', nl:'neerlandês', ko:'coreano', zh:'chinês', zhhk:'chinês (Hong Kong)', it:'italiano', sv:'sueco', pt:'português (Brasil)', ptpt:'português (Portugal)', ar:'árabe', hi:'hindi', th:'tailandês', pl:'polaco', fil:'filipino', tr:'turco', idn:'indonésio' },   // «Mostrar em ...»
  common: {
    ok:'OK', cancel:'Cancelar', save:'Guardar', del:'Eliminar', back:'Voltar', close:'Fechar',
    yes:'Sim', no:'Não', add:'Adicionar', edit:'Editar', next:'Seguinte', prev:'Anterior', done:'Concluir',
    saved:'Guardado ✓', saveFail:'Não foi possível guardar', storageFull:'Já não há espaço, por isso não foi possível guardar',
    deleted:'Eliminado', delConfirm:'Quer mesmo eliminar?', empty:'Ainda não há nada aqui',
    optional:'Não precisa de preencher tudo.', today:'Hoje',
    photo: {
      camera:'Tirar uma fotografia', roll:'Escolher uma fotografia',
      cropTitle:'Recortar a fotografia', cropHint:'Mova com o dedo ou com as setas e mude o tamanho com o controlo deslizante.',
      zoom:'Tamanho', panUp:'Para cima', panDown:'Para baixo', panLeft:'Para a esquerda', panRight:'Para a direita',
      make:'Usar esta', fail:'Não foi possível abrir a fotografia'
    }
  },
  set: {
    hNormal:'Definições básicas',
    hBackup:'Mudar de telemóvel (cópia de segurança)',
    fs:'Tamanho do texto', fsSizes:['Predefinido','Grande','Muito grande'],
    lang:'ことば / Language',
    theme:'Cor', themes:['Verde','Azul-claro','Branco','Preto'],
    bgm:'Música', bgms:['Nenhuma','Som verde','Som azul-claro'],
    sound:'Som ao tocar', on:'Ligado', off:'Desligado',
    country:'País', countryPick:'Escolha um',
    bkHint:'Se mudar de telemóvel, toque em «Exportar» para guardar um ficheiro e depois em «Importar» no telemóvel novo. O ficheiro guarda só as suas definições, como o país, o idioma e o tamanho do texto. As suas respostas e o que escreveu não ficam nele.',
    bkExport:'Exportar', bkImport:'Importar',
    exported:'Exportado ✓', imported:'Importado ✓', importFail:'Não foi possível importar',
    note:'As suas respostas e o que escreve não são guardados (são apagados quando fecha a aplicação ou volta ao início). Neste aparelho ficam guardadas só as definições. Nada é enviado para lado nenhum.',
    privacy:'Política de privacidade',
    credit:'Desenvolvido pela SOYOGI, um lugar para conversar sobre cuidados e apoio'
  },
  guide: {
    title:'Como usar a aplicação', step:'{n} / {m}', start:'Percebi', again:'Ver de novo',
    countryNote:'A aplicação mostra onde procurar ajuda e informações de páginas públicas do país que escolher. A escolha fica guardada só neste aparelho, e pode mudá-la depois em Definições.',
    countryNeed:'Escolha primeiro um país',
    urgent:'Estou muito mal agora',
    heads:[
      'O que pode fazer com a aplicação',
      'Isto não é um diagnóstico',
      'As suas respostas não são guardadas',
      'Se estiver tão mal que tem vontade de desaparecer'
    ],
    bodies:[
      'Ponha em palavras o que está difícil e veja onde procurar ajuda e que nomes os profissionais de saúde podem mencionar quando falar com eles.\nNo ecrã inicial, escolha o que mais se parece com o que está a viver. Depois, as perguntas aparecem uma de cada vez.',
      'Se aparecer aqui um nome, isso não é um diagnóstico.\nMesmo sem um diagnóstico, pode procurar ajuda pelo que está difícil, tal como está.',
      'As suas respostas não são enviadas para lado nenhum e não ficam guardadas neste aparelho (são apagadas quando fecha a aplicação ou volta ao início).\nSó ficam guardadas definições como o idioma e o tamanho do texto.',
      'Com o botão no topo do ecrã inicial, vê logo para que números pode ligar.'
    ]
  },
  screen: {
    ui: {
      src:'{org} «{title}» {url} (consultado em {date})',
      edited:', adaptado pela SOYOGI',
      editedTr:', adaptado e traduzido pela SOYOGI',
      ref:', escrito pela SOYOGI por palavras próprias, com base nesta página',
      quoted:', citado em tradução da SOYOGI',
      quotedSame:', citado',
      upd:' (página atualizada em {upd})',
      updNone:' (a página não indica a data de atualização)',
      copy:'Copiar', copied:'Copiado', copyFail:'Não foi possível copiar',
      close:'Fechar',
      call:'Ligar para {tel}',
      text:'Enviar SMS para {tel}',
      checked:'Consultado em {date}. Os números e os horários podem mudar.',   // «verificado»・«certificado» は認証と読めるので使わない(SPEC 19-5 と同じ)
      checkedOld:'Já passaram mais de 3 meses desde essa data. Confirme o número na página oficial.',
      soon:'Em breve',
      crisisBtn:'Estou tão mal que tenho vontade de desaparecer',
      crisisHead:'Se está muito mal agora',
      countryHead:'Onde procurar ajuda: {country}'
    },
    home: {
      title:'Escolher',
      lead:'Escolha o que mais se parece com o que está difícil para si agora.',
      other:'Também pode procurar ajuda por dificuldades que não aparecem aqui, tal como são.',
      labels:{
        mood:'Desânimo, sem energia',
        anxiety:'Muita preocupação ou tensão',
        repeat:'Difícil parar de verificar ou de repetir coisas',
        after:'Uma experiência difícil continua a pesar',
        sleep:'Dificuldades com o sono',
        eating:'Dificuldades com a alimentação',
        habit:'Álcool, apostas ou jogos eletrónicos: difícil parar',
        attention:'Dificuldades de atenção ou de organização',
        social:'Dificuldades com as relações, as rotinas ou os estímulos dos sentidos',
        reading:'Dificuldades em ler, escrever ou fazer contas',
        wave:'Grandes oscilações de humor'
      }
    },
    flow: {
      step:'{n} / {m}', close:'Fechar', back:'Voltar', next:'Seguinte',
      ownPh:'Escreva por palavras suas (uma linha, se quiser)',
      linePh:'Uma linha (se quiser)',
      optional:'Não precisa de escrever nada.',
      qScenes:'Escolha o que lhe costuma acontecer (as opções que quiser)',
      qRecent:'Quando aconteceu pela última vez?',
      qRecentNo:'Quando não aconteceu?',
      qSince:'Desde quando?',
      since:{
        w2:'Nas últimas uma ou duas semanas', m1:'Há cerca de um mês', m6:'Há cerca de seis meses', y1:'Há mais de um ano',
        small:'Desde que me lembro', school:'Já no tempo da escola', unknown:'Não sei'
      },
      qSpread:'Onde acontece?',
      spread:{ one:'Só num sítio', many:'Em vários sítios (em casa, na escola ou no trabalho, na rua)', unknown:'Não sei' },
      qDegree:'Quanto é que isto pesa para si?',
      degree:{ bit:'Um pouco', much:'Bastante', very:'Muito (o dia a dia já não funciona)', effort:'Consigo, mas com muito esforço' },
      qAsks:'Há alguma coisa que gostaria que as pessoas a quem pede ajuda fizessem? (as opções que quiser)',
      qOthers:'Alguém próximo de si disse que nota uma mudança em si ou que parece estar a passar por dificuldades?',
      others:{ yes:'Sim', no:'Não', unknown:'Não sei' },
      gone:'Volte ao ecrã inicial e escolha de novo o que está difícil.',
      toHome:'Para o início'
    },
    result: {
      r1Head:'O que está difícil para mim',
      card:{
        trouble:'Tenho dificuldade com isto', recent:'A última vez que aconteceu', recentNo:'Uma vez em que não aconteceu', since:'Desde quando',
        spread:'Onde acontece', degree:'Quanto isto pesa para mim', others:'O que disseram as pessoas próximas de mim', asks:'O que me ajudaria'
      },
      cardSince:{
        w2:'Nas últimas uma ou duas semanas', m1:'Há cerca de um mês', m6:'Há cerca de seis meses', y1:'Há mais de um ano',
        small:'Desde que me lembro', school:'Já no tempo da escola', unknown:'Não sei'
      },
      cardSpread:{ one:'Só num sítio', many:'Em vários sítios (em casa, na escola ou no trabalho, na rua)', unknown:'Não sei' },
      cardDegree:{ bit:'Um pouco', much:'Bastante', very:'Muito (o dia a dia já não funciona)', effort:'Consigo, mas com muito esforço' },
      cardOthers:{ yes:'Alguém disse que nota uma mudança em mim ou que pareço estar a passar por dificuldades', no:'Ninguém disse isso', unknown:'Não sei' },
      empty:'Ainda não escolheu nada.',
      copy:'Copiar', show:'Mostrar em grande',
      read:'Ler em voz alta', readStop:'Parar',
      copied:'Copiado. Depois de colar noutra aplicação, pode apagar.',
      noName:'Mesmo sem um diagnóstico, pode contar o que está a viver tal como está escrito aqui.',
      mainLang:'Mostrar em {lang}',
      backLang:'Voltar ao meu idioma',
      junbi:'Prepare a conversa com «Antes da consulta» (notas sobre o que está difícil, uma cronologia, papéis anteriores)',
      back:'Voltar', next:'Seguinte', prev:'Anterior', home:'Para o início',
      r2Head:'Onde procurar ajuda',
      meyasuHead:'Uma orientação sobre quando procurar ajuda (de uma página pública)',
      generalHead:'De páginas públicas',
      yourAns:'As respostas que escolheu',
      ansSince:'Desde quando: {v}', ansDegree:'Quanto pesa: {v}', notChosen:'Não escolhido',
      same:'Se lhe parecer próximo desta orientação, pense em procurar ajuda. Mesmo sem ter a certeza, se está mal, pode falar disso.',
      winHead:'Onde pode procurar ajuda',
      toNames:'Ver a lista de nomes',
      r3Head:'Nomes que podem ser mencionados quando procura ajuda',
      toLearn:'Leia: «{h}»', toLearnNote:'Lá também há exemplos de como pedir compreensão e pequenos ajustes.'
    },
    names: {
      title:'Guia de nomes',
      lead:'Escolha uma área de dificuldade para ver a lista de nomes que podem ser mencionados quando procura ajuda. Pode ver sem responder a nenhuma pergunta.',
      back:'Voltar às áreas',
      pre:'Estes são nomes que os profissionais de saúde podem mencionar quando procura ajuda. A mesma dificuldade pode ter causas muito diferentes. A lista não é um diagnóstico. Mesmo procurando ajuda, não é certo que receba algum nome.',
      howLead:'Sobre como se chega a um nome, uma página do Centro Nacional de Neurologia e Psiquiatria do Japão escreve:',
      notHere:'Também pode ser um nome que não está nesta lista.',
      noDoubt:'Não use a lista para dar nomes às pessoas à sua volta.'
    },
    madoguchi: {
      title:'Onde procurar ajuda',
      nowHead:'Se está muito mal agora',
      textHead:'Se for difícil ligar: por mensagem escrita',
      dayHead:'Procurar ajuda durante o dia'
    },
    learn: {
      title:'Bom saber',
      step:'{n} / {m}', prev:'Anterior', next:'Seguinte',
      srcHead:'Fontes', allSrcHead:'Todas as fontes'
    }
  }
};

/* ============ ar(2026-11-04 多国籍版・サウジアラビアの国と合わせて足す。現代標準アラビア語・右から左。アプリの正式名は英語名のまま。
   男女に分かれない形(名詞・非人称・受け身)で書く。引用符は « »。ダッシュなし。SPEC 20-1・20-5 ============ */
var ar = {
  app: { name:'From Worries to Help - SOYOGI', short:'From Worries to Help', tagline:'صياغة ما يصعب بالكلمات، وخطوة نحو طلب المساعدة.' },
  nav: { home:'اختيار', names:'دليل الأسماء', madoguchi:'أين يُطلب العون', learn:'معلومات مفيدة', set:'الإعدادات' },
  langName: { ja:'اليابانية', en:'الإنجليزية', fr:'الفرنسية', de:'الألمانية', dech:'الألمانية (سويسرا)', es:'الإسبانية (إسبانيا)', esmx:'الإسبانية (المكسيك)', escl:'الإسبانية (تشيلي)', esar:'الإسبانية (الأرجنتين)', esuy:'الإسبانية (الأوروغواي)', esco:'الإسبانية (كولومبيا)', nl:'الهولندية', ko:'الكورية', zh:'الصينية', zhhk:'الصينية (هونغ كونغ)', it:'الإيطالية', sv:'السويدية', pt:'البرتغالية (البرازيل)', ptpt:'البرتغالية (البرتغال)', ar:'العربية', hi:'الهندية', th:'التايلاندية', pl:'البولندية', fil:'الفلبينية', tr:'التركية', idn:'الإندونيسية' },   // «عرض باللغة ...»
  common: {
    ok:'موافق', cancel:'إلغاء', save:'حفظ', del:'حذف', back:'رجوع', close:'إغلاق',
    yes:'نعم', no:'لا', add:'إضافة', edit:'تعديل', next:'التالي', prev:'السابق', done:'تم',
    saved:'تم الحفظ ✓', saveFail:'تعذّر الحفظ', storageFull:'لا توجد مساحة كافية، لذا تعذّر الحفظ',
    deleted:'تم الحذف', delConfirm:'هل يُحذف هذا فعلًا؟', empty:'لا يوجد شيء هنا بعد',
    optional:'ليس من الضروري تعبئة كل شيء.', today:'اليوم',
    photo: {
      camera:'التقاط صورة', roll:'اختيار صورة',
      cropTitle:'قصّ الصورة', cropHint:'يمكن التحريك بالإصبع أو بالأسهم، وتغيير الحجم بالمنزلق.',
      zoom:'الحجم', panUp:'لأعلى', panDown:'لأسفل', panLeft:'لليسار', panRight:'لليمين',
      make:'استخدام هذه', fail:'تعذّر فتح الصورة'
    }
  },
  set: {
    hNormal:'الإعدادات الأساسية',
    hBackup:'تغيير الهاتف (نسخة احتياطية)',
    fs:'حجم النص', fsSizes:['عادي','كبير','كبير جدًا'],
    lang:'ことば / Language',
    theme:'اللون', themes:['أخضر','أزرق فاتح','أبيض','أسود'],
    bgm:'الموسيقى', bgms:['بدون','نغمة خضراء','نغمة زرقاء فاتحة'],
    sound:'صوت اللمس', on:'تشغيل', off:'إيقاف',
    country:'الدولة', countryPick:'يُرجى الاختيار',
    bkHint:'عند الانتقال إلى هاتف جديد، يُضغط على «تصدير» لحفظ ملف، ثم على «استيراد» في الهاتف الجديد. يحتوي الملف على الإعدادات فقط، مثل الدولة واللغة وحجم الخط. لا تُحفظ فيه إجاباتك ولا ما كتبته.',
    bkExport:'تصدير', bkImport:'استيراد',
    exported:'تم التصدير ✓', imported:'تم الاستيراد ✓', importFail:'تعذّر الاستيراد',
    note:'لا تُحفظ الإجابات ولا ما يُكتب (يُمسح عند إغلاق التطبيق أو العودة إلى الشاشة الرئيسية). تُحفظ الإعدادات فقط على هذا الجهاز. ولا يُرسل أي شيء إلى أي مكان.',
    privacy:'سياسة الخصوصية',
    credit:'تطوير SOYOGI، مكان للحديث عن الرعاية والدعم'
  },
  guide: {
    title:'طريقة الاستخدام', step:'{n} / {m}', start:'فهمت', again:'عرض مرة أخرى',
    countryNote:'يعرض التطبيق جهات طلب المساعدة ومعلومات من صفحات عامة للدولة المختارة. يُحفظ الاختيار على هذا الجهاز فقط، ويمكن تغييره لاحقًا من الإعدادات.',
    countryNeed:'يُرجى اختيار الدولة أولًا',
    urgent:'أشعر بسوء شديد الآن',
    heads:[
      'ما الذي يمكن فعله بالتطبيق',
      'هذا ليس تشخيصًا',
      'لا تُحفظ الإجابات',
      'عند الشعور بسوء شديد يصل إلى الرغبة في الاختفاء'
    ],
    bodies:[
      'يمكن صياغة ما يصعب بالكلمات، ومعرفة أين يُطلب العون وما الأسماء التي قد يذكرها العاملون في المجال الصحي عند الحديث معهم.\nفي الشاشة الرئيسية يُختار الأقرب إلى ما يمرّ به المرء، ثم تظهر الأسئلة واحدًا تلو الآخر.',
      'ظهور اسم هنا ليس تشخيصًا.\nوحتى من دون تشخيص، يمكن طلب المساعدة بحسب ما يصعب، كما هو.',
      'لا تُرسل الإجابات إلى أي مكان، ولا تبقى على هذا الجهاز (تُمسح عند إغلاق التطبيق أو العودة إلى الشاشة الرئيسية).\nتُحفظ فقط إعدادات مثل اللغة وحجم النص.',
      'من الزر في أعلى الشاشة الرئيسية تظهر على الفور الأرقام التي يمكن الاتصال بها.'
    ]
  },
  screen: {
    ui: {
      src:'{org} «{title}» {url} (تاريخ الاطلاع {date})',
      edited:'، بتصرّف من SOYOGI',
      editedTr:'، بتصرّف وترجمة من SOYOGI',
      ref:'، كتبته SOYOGI بعباراتها الخاصة استنادًا إلى هذه الصفحة',
      quoted:'، اقتباس بترجمة من SOYOGI',
      quotedSame:'، اقتباس',
      upd:' (تاريخ تحديث الصفحة {upd})',
      updNone:' (لا يوجد تاريخ تحديث في الصفحة)',
      copy:'نسخ', copied:'تم النسخ', copyFail:'تعذّر النسخ',
      close:'إغلاق',
      call:'الاتصال بالرقم {tel}',
      text:'إرسال رسالة نصية إلى {tel}',
      checked:'تاريخ الاطلاع {date}. قد تتغير الأرقام والمواعيد.',
      checkedOld:'مرّ أكثر من 3 أشهر على هذا التاريخ. يُرجى التأكد من الرقم في الصفحة الرسمية.',
      soon:'قريبًا',
      crisisBtn:'أشعر بسوء شديد وأريد أن أختفي',
      crisisHead:'عند الشعور بسوء شديد الآن',
      countryHead:'جهات طلب المساعدة: {country}'
    },
    home: {
      title:'اختيار',
      lead:'يُختار الأقرب إلى ما يصعب الآن.',
      other:'وحتى إن لم يكن ما يصعب بين هذه الخيارات، يمكن طلب المساعدة بشأنه كما هو.',
      labels:{
        mood:'انخفاض المزاج وانعدام الطاقة',
        anxiety:'قلق أو توتر شديد',
        repeat:'صعوبة التوقف عن التحقق أو التكرار',
        after:'ما زال أثر تجربة صعبة باقيًا',
        sleep:'صعوبات في النوم',
        eating:'صعوبات في الأكل',
        habit:'الكحول أو القمار أو الألعاب الإلكترونية: صعوبة التوقف',
        attention:'صعوبات في الانتباه أو التنظيم',
        social:'صعوبات في العلاقات أو الروتين أو الحواس',
        reading:'صعوبات في القراءة أو الكتابة أو الحساب',
        wave:'تقلبات كبيرة في المزاج'
      }
    },
    flow: {
      step:'{n} / {m}', close:'إغلاق', back:'رجوع', next:'التالي',
      ownPh:'بكلماتي الخاصة (سطر واحد، اختياري)',
      linePh:'سطر واحد (اختياري)',
      optional:'ليس من الضروري كتابة شيء.',
      qScenes:'اختيار ما يحدث كثيرًا (يمكن اختيار أكثر من واحد)',
      qRecent:'متى حدث ذلك آخر مرة؟',
      qRecentNo:'متى لم يحدث؟',
      qSince:'منذ متى؟',
      since:{
        w2:'خلال الأسبوع أو الأسبوعين الأخيرين', m1:'منذ نحو شهر', m6:'منذ نحو ستة أشهر', y1:'منذ أكثر من سنة',
        small:'منذ أن أتذكر', school:'منذ أيام الدراسة أيضًا', unknown:'لا أعرف'
      },
      qSpread:'أين يحدث؟',
      spread:{ one:'في مكان واحد فقط', many:'في أماكن كثيرة (البيت، المدرسة أو العمل، خارج البيت)', unknown:'لا أعرف' },
      qDegree:'إلى أي حد يثقل هذا؟',
      degree:{ bit:'قليلًا', much:'كثيرًا', very:'كثيرًا جدًا (الحياة اليومية لا تسير)', effort:'أتدبّر الأمر لكن بجهد كبير' },
      qAsks:'هل هناك ما يُراد من الجهة التي يُطلب منها العون؟ (يمكن اختيار أكثر من واحد)',
      qOthers:'هل قال أحد من المحيطين إنه يلاحظ تغيرًا، أو إن الأمر يبدو صعبًا؟',
      others:{ yes:'نعم', no:'لا', unknown:'لا أعرف' },
      gone:'يُرجى الرجوع إلى الشاشة الرئيسية واختيار ما يصعب من جديد.',
      toHome:'إلى الشاشة الرئيسية'
    },
    result: {
      r1Head:'ما يصعب عليّ',
      card:{
        trouble:'ما أجد صعوبة فيه', recent:'آخر مرة حدث فيها', recentNo:'مرة لم يحدث فيها', since:'منذ متى',
        spread:'أين يحدث', degree:'مقدار ثقله عليّ', others:'ما قاله المحيطون بي', asks:'ما قد يفيدني'
      },
      cardSince:{
        w2:'خلال الأسبوع أو الأسبوعين الأخيرين', m1:'منذ نحو شهر', m6:'منذ نحو ستة أشهر', y1:'منذ أكثر من سنة',
        small:'منذ أن أتذكر', school:'منذ أيام الدراسة أيضًا', unknown:'لا أعرف'
      },
      cardSpread:{ one:'في مكان واحد فقط', many:'في أماكن كثيرة (البيت، المدرسة أو العمل، خارج البيت)', unknown:'لا أعرف' },
      cardDegree:{ bit:'قليلًا', much:'كثيرًا', very:'كثيرًا جدًا (الحياة اليومية لا تسير)', effort:'أتدبّر الأمر لكن بجهد كبير' },
      cardOthers:{ yes:'قال أحدهم إنه يلاحظ تغيرًا فيّ، أو إن الأمر يبدو صعبًا عليّ', no:'لم يقل أحد ذلك', unknown:'لا أعرف' },
      empty:'لم يُختر شيء بعد.',
      copy:'نسخ', show:'عرض بحجم كبير',
      read:'قراءة بصوت عالٍ', readStop:'إيقاف',
      copied:'تم النسخ. بعد اللصق في تطبيق آخر يمكن حذفه.',
      noName:'وحتى من دون اسم لحالة، يمكن عرض ما يصعب هكذا كما هو.',
      mainLang:'عرض باللغة {lang}',
      backLang:'الرجوع إلى لغتي',
      junbi:'التحضير للحديث عبر «قبل الموعد» (ملاحظات عمّا يصعب، وخط زمني، وسجلات قديمة)',
      back:'رجوع', next:'التالي', prev:'السابق', home:'إلى الشاشة الرئيسية',
      r2Head:'أين يُطلب العون',
      meyasuHead:'مؤشر لطلب المساعدة (من صفحة جهة عامة)',
      generalHead:'من صفحات جهات عامة',
      yourAns:'الإجابات المختارة',
      ansSince:'منذ متى: {v}', ansDegree:'مقدار الثقل: {v}', notChosen:'لم يُختر',
      same:'إذا بدا الأمر قريبًا من هذا المؤشر، يُحسن التفكير في طلب المساعدة. وحتى مع عدم التأكد، يمكن طلب العون عند الشعور بالصعوبة.',
      winHead:'أماكن يمكن طلب المساعدة منها',
      toNames:'عرض قائمة الأسماء',
      r3Head:'أسماء قد تُذكر عند طلب المساعدة',
      toLearn:'للقراءة: «{h}»', toLearnNote:'وفيها أيضًا أمثلة على طلب التفهّم وتعديلات صغيرة.'
    },
    names: {
      title:'دليل الأسماء',
      lead:'يُختار مجال من الصعوبات لعرض قائمة الأسماء التي قد تُذكر عند طلب المساعدة. ويمكن الاطلاع عليها دون الإجابة عن أي سؤال.',
      back:'الرجوع إلى المجالات',
      pre:'هذه أسماء قد يذكرها العاملون في المجال الصحي عند طلب المساعدة. قد تكون للصعوبة نفسها أسباب مختلفة جدًا. القائمة ليست تشخيصًا. وحتى عند طلب المساعدة، ليس مؤكدًا أن يُذكر أي اسم.',
      howLead:'عن كيفية الوصول إلى اسم (التشخيص)، تذكر صفحة من المركز الوطني للعلوم العصبية والنفسية في اليابان ما يلي:',
      notHere:'وقد يكون الاسم غير موجود في هذه القائمة.',
      noDoubt:'لا تُستخدم هذه القائمة للشك في المحيطين.'
    },
    madoguchi: {
      title:'أين يُطلب العون',
      nowHead:'عند الشعور بسوء شديد الآن',
      textHead:'إذا كان الاتصال صعبًا: عبر الرسائل النصية',
      dayHead:'طلب العون خلال النهار'
    },
    learn: {
      title:'معلومات مفيدة',
      step:'{n} / {m}', prev:'السابق', next:'التالي',
      srcHead:'المصادر', allSrcHead:'كل المصادر'
    }
  }
};

/* ============ hi ============ */
var hi = {
  app: { name:'From Worries to Help - SOYOGI', short:'From Worries to Help', tagline:'अपनी परेशानी को शब्दों में रखें, और मदद की ओर एक कदम बढ़ाएं।' },
  nav: { home:'चुनें', names:'नामों की गाइड', madoguchi:'कहां पूछें', learn:'जानने लायक बातें', set:'सेटिंग्स' },
  langName: { ja:'जापानी', en:'अंग्रेज़ी', fr:'फ़्रेंच', de:'जर्मन', dech:'जर्मन (स्विट्ज़रलैंड)', es:'स्पेनिश (स्पेन)', esmx:'स्पेनिश (मेक्सिको)', escl:'स्पेनिश (चिली)', esar:'स्पेनिश (अर्जेंटीना)', esuy:'स्पेनिश (उरुग्वे)', esco:'स्पेनिश (कोलंबिया)', nl:'डच', ko:'कोरियाई', zh:'चीनी', zhhk:'चीनी (हांगकांग)', it:'इतालवी', sv:'स्वीडिश', pt:'पुर्तगाली (ब्राज़ील)', ptpt:'पुर्तगाली (पुर्तगाल)', ar:'अरबी', hi:'हिन्दी', th:'थाई', pl:'पोलिश', fil:'फ़िलिपीनो', tr:'तुर्की', idn:'इंडोनेशियाई' },   // "{lang} में दिखाएं" के लिए भाषाओं के नाम
  common: {
    ok:'ठीक है', cancel:'रद्द करें', save:'सेव करें', del:'मिटाएं', back:'वापस', close:'बंद करें',
    yes:'हां', no:'नहीं', add:'जोड़ें', edit:'बदलें', next:'आगे', prev:'पीछे', done:'हो गया',
    saved:'सेव हो गया ✓', saveFail:'सेव नहीं हो सका', storageFull:'स्टोरेज भर गया है, सेव नहीं हो सका',
    deleted:'मिट गया', delConfirm:'क्या इसे सच में मिटाना है?', empty:'यहां अभी कुछ नहीं है',
    optional:'सब कुछ भरना ज़रूरी नहीं है।', today:'आज',
    photo: {
      camera:'फ़ोटो खींचें', roll:'फ़ोटो में से चुनें',
      cropTitle:'फ़ोटो काटें', cropHint:'उंगली से खींचें या तीर वाले बटन दबाएं, फिर स्लाइडर से आकार बदलें।',
      zoom:'आकार', panUp:'ऊपर', panDown:'नीचे', panLeft:'बाएं', panRight:'दाएं',
      make:'इसे इस्तेमाल करें', fail:'फ़ोटो लोड नहीं हो सकी'
    }
  },
  set: {
    hNormal:'रोज़ की सेटिंग्स',
    hBackup:'फ़ोन बदलना (बैकअप)',
    fs:'अक्षर का आकार', fsSizes:['सामान्य','बड़ा','बहुत बड़ा'],
    lang:'ことば / Language',
    theme:'थीम', themes:['हरा','हल्का नीला','सफ़ेद','काला'],
    bgm:'संगीत', bgms:['कोई नहीं','हरा सुर','नीला सुर'],
    sound:'टैप की आवाज़', on:'चालू', off:'बंद',
    country:'देश या क्षेत्र', countryPick:'कृपया चुनें',
    bkHint:'नया फ़ोन लेने पर "एक्सपोर्ट" दबाकर फ़ाइल सेव करें, फिर नए फ़ोन में "इंपोर्ट" दबाएं। फ़ाइल में सिर्फ़ आपकी सेटिंग्स होती हैं, जैसे देश, भाषा और अक्षर का आकार। आपके जवाब और जो कुछ आपने लिखा है, वह इसमें नहीं होता।',
    bkExport:'एक्सपोर्ट', bkImport:'इंपोर्ट',
    exported:'एक्सपोर्ट हो गया ✓', imported:'इंपोर्ट हो गया ✓', importFail:'इंपोर्ट नहीं हो सका',
    note:'आपके जवाब और जो आप लिखते हैं, वे सेव नहीं होते (ऐप बंद करने या होम पर लौटने पर मिट जाते हैं)। सिर्फ़ सेटिंग्स सेव होती हैं। कुछ भी कहीं भेजा नहीं जाता।',
    privacy:'गोपनीयता नीति',
    credit:'सोयोगी द्वारा बनाया गया (जापान का एक गैर-लाभकारी स्वैच्छिक समूह)'
  },
  guide: {
    title:'इस्तेमाल कैसे करें', step:'{n} / {m}', start:'ठीक है', again:'फिर से दिखाएं',
    countryNote:'ऐप आपके चुने हुए देश या क्षेत्र के लिए हेल्पलाइन और सार्वजनिक पेजों की जानकारी दिखाता है। आप इसे बाद में सेटिंग्स में बदल सकते हैं।',
    countryNeed:'कृपया पहले कोई देश या क्षेत्र चुनें',
    urgent:'मैं अभी बहुत परेशान हूं',
    heads:[
      'यह ऐप क्या करता है',
      'यह निदान नहीं है',
      'आपके जवाब सहेजे नहीं जाते',
      'अगर इतना बुरा लगे कि गायब हो जाने का मन करे'
    ],
    bodies:[
      'अपनी परेशानी को शब्दों में रखें, और देखें कि मदद कहां मांगी जा सकती है और मदद मांगने पर कोई पेशेवर कौन-से नाम जांच सकता है।\nहोम पर अपनी परेशानी के सबसे करीब वाला चुनें। फिर सवाल एक-एक करके आते हैं।',
      'इस सूची से यह नहीं कहा जा सकता कि आपका निदान हो गया है। बीमारी का नाम न हो, तब भी अपनी परेशानी जैसी है वैसी ही बताकर मदद मांग सकते हैं।',
      'आपके जवाब कहीं भेजे नहीं जाते, और इस डिवाइस पर भी सहेजे नहीं जाते (ऐप बंद करने या होम पर लौटने पर मिट जाते हैं)।\nसिर्फ़ भाषा और अक्षर के आकार जैसी सेटिंग्स सहेजी जाती हैं।',
      'होम के सबसे ऊपर वाले बटन से आप 24 घंटे खुली रहने वाली हेल्पलाइन देख सकते हैं।'
    ]
  },
  screen: {
    ui: {
      src:'{org} "{title}" {url} (जांच की तारीख: {date})',
      edited:', सोयोगी द्वारा रूपांतरित',
      editedTr:', सोयोगी द्वारा रूपांतरित और अनुवादित',   // स्रोत की भाषा से अलग भाषा में पढ़ते समय
      ref:', इस पेज के आधार पर सोयोगी द्वारा अपने शब्दों में लिखा गया',
      quoted:', सोयोगी द्वारा अनुवाद करके उद्धृत',   // स्रोत की भाषा से अलग भाषा में पढ़ते समय
      quotedSame:', उद्धृत',                           // स्रोत की अपनी भाषा में पढ़ते समय
      upd:' (पेज अपडेट: {upd})',                     // पेज के आखिरी अपडेट की तारीख
      updNone:' (पेज पर अपडेट की तारीख नहीं है)',
      copy:'कॉपी करें', copied:'कॉपी हो गया', copyFail:'कॉपी नहीं हो सका',
      close:'बंद करें',
      call:'कॉल करें {tel}',
      text:'टेक्स्ट करें {tel}',
      checked:'{date} को जांचा गया। नंबर और समय बदल सकते हैं।',
      checkedOld:'इसे जांचे हुए 3 महीने से ज़्यादा हो गए हैं। कृपया उस संस्था के अपने पेज पर नंबर देख लें।',
      soon:'जल्द आ रहा है',
      crisisBtn:'मन करता है कि गायब हो जाऊं',
      crisisHead:'अगर अभी बहुत मुश्किल हो रही है',
      countryHead:'हेल्पलाइन: {country}'
    },
    home: {
      title:'चुनें',
      lead:'अभी जो बात आपको सबसे ज़्यादा परेशान कर रही है, उसके सबसे करीब वाला चुनें।',
      other:'अगर आपकी परेशानी इनमें से किसी में फिट न बैठे, तब भी आप उसे जैसी है वैसी ही बताकर मदद मांग सकते हैं।',
      labels:{
        mood:'उदास मन, ऊर्जा की कमी',
        anxiety:'तेज़ चिंता या तनाव',
        repeat:'बार-बार जांचने या दोहराने से रुकना मुश्किल',
        after:'किसी कठिन अनुभव के बाद भी असर बना हुआ',
        sleep:'नींद में खलल',
        eating:'खाने में परेशानी',
        habit:'शराब, जुआ या गेमिंग छोड़ पाना मुश्किल',
        attention:'एकाग्रता या योजना बनाने में परेशानी',
        social:'सामाजिक जीवन, दिनचर्या या संवेदनाओं में परेशानी',
        reading:'पढ़ने, लिखने या गणित में परेशानी',
        wave:'मनोदशा में बड़ा उतार-चढ़ाव'
      }
    },
    flow: {
      step:'{n} / {m}', close:'बंद करें', back:'वापस', next:'आगे',
      ownPh:'अपनी बात लिखें (एक पंक्ति, ज़रूरी नहीं)',
      linePh:'एक पंक्ति (ज़रूरी नहीं)',
      optional:'कुछ भी लिखना ज़रूरी नहीं है।',
      qScenes:'चुनें कि अक्सर क्या होता है (जितने चाहें)',
      qRecent:'हाल में यह कब हुआ?',
      qRecentNo:'यह कब नहीं हुआ?',
      qSince:'कब से?',
      since:{
        w2:'पिछले 1 से 2 हफ़्ते', m1:'करीब एक महीने से', m6:'करीब आधे साल से', y1:'एक साल से ज़्यादा',
        small:'छोटी उम्र से', school:'स्कूल के दिनों में भी ऐसा होता था', unknown:'पक्का पता नहीं'
      },
      qSpread:'यह कहां होता है?',
      spread:{ one:'सिर्फ़ एक तरह की जगह पर', many:'कई जगहों पर (घर, स्कूल या कार्यस्थल, बाहर)', unknown:'पक्का पता नहीं' },
      qDegree:'यह आपको कितना परेशान करता है?',
      degree:{ bit:'थोड़ा', much:'काफ़ी', very:'बहुत ज़्यादा (रोज़मर्रा का काम नहीं चल पा रहा)', effort:'बहुत कोशिश के बाद ही किसी तरह सब चल पा रहा है' },
      qAsks:'आप जिनसे बात करेंगे, उनसे आपको क्या चाहिए? (जितने चाहें चुनें)',
      qOthers:'क्या आसपास के लोगों ने कहा है कि आप रोज़ से अलग लगते हैं या मुश्किल में दिखते हैं?',
      others:{ yes:'हां', no:'नहीं', unknown:'पक्का पता नहीं' },
      gone:'कृपया होम पर फिर से अपनी परेशानी चुनें।',
      toHome:'होम पर जाएं'
    },
    result: {
      r1Head:'मेरी परेशानियां',
      card:{
        trouble:'मुझे किस बात में परेशानी है', recent:'हाल की एक घटना जब ऐसा हुआ', recentNo:'एक समय जब ऐसा नहीं हुआ', since:'कब से',
        spread:'कहां होता है', degree:'मुझ पर कितना असर पड़ता है', others:'आसपास के लोगों ने क्या कहा', asks:'मुझे क्या चाहिए'
      },
      cardSince:{
        w2:'पिछले 1 से 2 हफ़्ते', m1:'करीब एक महीने से', m6:'करीब आधे साल से', y1:'एक साल से ज़्यादा',
        small:'छोटी उम्र से', school:'स्कूल के दिनों में भी ऐसा होता था', unknown:'पक्का पता नहीं'
      },
      cardSpread:{ one:'सिर्फ़ एक तरह की स्थिति में', many:'कई स्थितियों में (घर, स्कूल या कार्यस्थल, बाहर)', unknown:'पक्का पता नहीं' },
      cardDegree:{ bit:'थोड़ा', much:'काफ़ी', very:'बहुत ज़्यादा (रोज़मर्रा का काम नहीं चल पा रहा)', effort:'बहुत कोशिश के बाद ही किसी तरह सब चल पा रहा है' },
      cardOthers:{ yes:'लोगों ने कहा कि सब रोज़ जैसा नहीं लग रहा या मुश्किल चल रही है', no:'किसी ने ऐसा नहीं कहा', unknown:'पक्का पता नहीं' },
      empty:'अभी कुछ चुना नहीं गया है।',
      copy:'कॉपी करें', show:'बड़ा करके दिखाएं',
      read:'पढ़कर सुनाएं', readStop:'रोकें',
      copied:'कॉपी हो गया। दूसरे ऐप में पेस्ट करने के बाद आप इसे मिटा सकते हैं।',
      noName:'बीमारी का नाम न हो, तब भी अपनी परेशानी इसी तरह बता सकते हैं।',
      mainLang:'{lang} में दिखाएं',
      backLang:'अपनी भाषा में वापस जाएं',
      junbi:'अपनी मुलाकात की तैयारी "मुलाकात से पहले" से करें (परेशानियों के नोट, समय-रेखा, पुराने रिकॉर्ड)',
      back:'वापस', next:'आगे', prev:'पीछे', home:'होम पर जाएं',
      r2Head:'कहां पूछें',
      meyasuHead:'मदद मांगने के लिए एक मार्गदर्शक बात, सार्वजनिक संस्था के पेज से',
      generalHead:'सार्वजनिक संस्थाओं के पेजों से',
      yourAns:'आपके चुने हुए जवाब',
      ansSince:'कब से: {v}', ansDegree:'कितना परेशान करता है: {v}', notChosen:'चुना नहीं गया',
      same:'अगर आपको लगता है कि यह इस मार्गदर्शक बात के करीब है, तो मदद मांगने पर विचार करें। पक्का न हो, तब भी मुश्किल हो रही हो तो आप पूछ सकते हैं।',
      winHead:'पूछने की जगहें',
      toNames:'नामों की सूची देखें',
      r3Head:'मदद मांगने पर जांचे जा सकने वाले नाम',
      toLearn:'पढ़ें: “{h}”', toLearnNote:'इसमें यह भी है कि दूसरों से अपने साथ नरमी बरतने के लिए कैसे कहें।'
    },
    names: {
      title:'नामों की गाइड',
      lead:'परेशानियों का एक समूह चुनें और देखें कि मदद मांगने पर कौन-से नाम जांचे जा सकते हैं। कोई सवाल हल किए बिना भी आप इसे देख सकते हैं।',
      back:'समूहों पर वापस',
      pre:'ये वे नाम हैं जिन्हें कोई डॉक्टर या दूसरा पेशेवर, जहां मदद मांगी जाए, जांच सकता है। एक ही परेशानी के कई अलग कारण हो सकते हैं। इस सूची से यह नहीं कहा जा सकता कि आपका निदान हो गया है। मदद मांगने के बाद भी हो सकता है कि आपको कोई नाम न दिया जाए।',
      howLead:'नाम (निदान) कैसे दिए जाते हैं, इस बारे में National Center of Neurology and Psychiatry का एक पेज कहता है:',
      notHere:'यह कोई ऐसा नाम भी हो सकता है जो इस सूची में नहीं है।',
      noDoubt:'इस सूची से अपने आसपास के लोगों के बारे में अटकल न लगाएं।'
    },
    madoguchi: {
      title:'कहां पूछें',
      nowHead:'अभी बहुत मुश्किल हो तो (24 घंटे)',
      textHead:'कॉल करना मुश्किल हो तो टेक्स्ट करें',
      dayHead:'दिन के समय पूछें'
    },
    learn: {
      title:'जानने लायक बातें',
      step:'{n} / {m}', prev:'पीछे', next:'आगे',
      srcHead:'स्रोत', allSrcHead:'सभी स्रोत'
    }
  }
};

/* タイ語(th・th-TH)。TH07 表6 の案(2026-12-03)。คุณ か主語なし・ครับ/ค่ะ なし・一人称なし・กรุณา なし。ネイティブの点検なし。 */
var th = {
  app: { name:'From Worries to Help - SOYOGI', short:'From Worries to Help', tagline:'บอกเรื่องที่หนักใจเป็นคำพูด แล้วก้าวเข้าใกล้ความช่วยเหลืออีกก้าวหนึ่ง' },
  nav: { home:'เลือก', names:'คู่มือชื่อ', madoguchi:'ที่ขอความช่วยเหลือ', learn:'ควรรู้', set:'ตั้งค่า' },
  langName: {
    ja: 'ภาษาญี่ปุ่น',
    en: 'ภาษาอังกฤษ',
    fr: 'ภาษาฝรั่งเศส',
    de: 'ภาษาเยอรมัน',
    dech: 'ภาษาเยอรมัน (สวิตเซอร์แลนด์)',
    es: 'ภาษาสเปน (สเปน)',
    esmx: 'ภาษาสเปน (เม็กซิโก)',
    escl: 'ภาษาสเปน (ชิลี)',
    esar: 'ภาษาสเปน (อาร์เจนตินา)',
    esuy: 'ภาษาสเปน (อุรุกวัย)',
    esco: 'ภาษาสเปน (โคลอมเบีย)',
    nl: 'ภาษาดัตช์',
    ko: 'ภาษาเกาหลี',
    zh: 'ภาษาจีน',
    zhhk: 'ภาษาจีน (ฮ่องกง)',
    it: 'ภาษาอิตาลี',
    sv: 'ภาษาสวีเดน',
    pt: 'ภาษาโปรตุเกส (บราซิล)',
    ptpt: 'ภาษาโปรตุเกส (โปรตุเกส)',
    ar: 'ภาษาอาหรับ',
    hi: 'ภาษาฮินดี',
    th: 'ภาษาไทย',
    pl: 'ภาษาโปแลนด์',
    fil: 'ภาษาฟิลิปิโน',
    tr: 'ตุรกี',
    idn: 'ภาษาอินโดนีเซีย'
  },
  common: {
    ok: 'ตกลง',
    cancel: 'ยกเลิก',
    save: 'บันทึก',
    del: 'ลบ',
    back: 'กลับ',
    close: 'ปิด',
    yes: 'ใช่',
    no: 'ไม่ใช่',
    add: 'เพิ่ม',
    edit: 'แก้ไข',
    next: 'ถัดไป',
    prev: 'ก่อนหน้า',
    done: 'เสร็จ',
    saved: 'บันทึกแล้ว ✓',
    saveFail: 'บันทึกไม่ได้',
    storageFull: 'พื้นที่เก็บข้อมูลเต็ม บันทึกไม่ได้',
    deleted: 'ลบแล้ว',
    delConfirm: 'ต้องการลบจริงหรือ',
    empty: 'ยังไม่มีอะไร',
    optional: 'ไม่ต้องกรอกทุกช่องก็ได้',
    today: 'วันนี้',
    photo: {
      camera: 'ถ่ายรูป',
      roll: 'เลือกจากรูปภาพ',
      cropTitle: 'ครอบตัดรูป',
      cropHint: 'ลากด้วยนิ้วหรือใช้ลูกศร แล้วปรับขนาดด้วยแถบเลื่อน',
      zoom: 'ขนาด',
      panUp: 'ขึ้น',
      panDown: 'ลง',
      panLeft: 'ซ้าย',
      panRight: 'ขวา',
      make: 'ใช้รูปนี้',
      fail: 'โหลดรูปไม่ได้'
    }
  },
  set: {
    hNormal: 'การตั้งค่าทั่วไป',
    hBackup: 'เปลี่ยนโทรศัพท์ (สำรองข้อมูล)',
    fs: 'ขนาดตัวอักษร',
    fsSizes: [
      'ปกติ',
      'ใหญ่',
      'ใหญ่มาก'
    ],
    lang: 'ことば / Language',
    theme: 'ธีม',
    themes: [
      'เขียว',
      'ฟ้าอ่อน',
      'ขาว',
      'ดำ'
    ],
    bgm: 'เพลง',
    bgms: [
      'ไม่มี',
      'โทนเขียว',
      'โทนฟ้า'
    ],
    sound: 'เสียงเมื่อแตะ',
    on: 'เปิด',
    off: 'ปิด',
    country: 'ประเทศหรือภูมิภาค',
    countryPick: 'เลือก',
    bkHint: 'เมื่อย้ายไปใช้โทรศัพท์เครื่องใหม่ แตะ "ส่งออก" เพื่อบันทึกไฟล์ แล้วแตะ "นำเข้า" ในเครื่องใหม่ ไฟล์นี้เก็บเฉพาะการตั้งค่า เช่น ประเทศ ภาษา และขนาดตัวอักษร คำตอบและสิ่งที่คุณเขียนไม่อยู่ในไฟล์นี้',
    bkExport: 'ส่งออก',
    bkImport: 'นำเข้า',
    exported: 'ส่งออกแล้ว ✓',
    imported: 'นำเข้าแล้ว ✓',
    importFail: 'นำเข้าไม่ได้',
    note: 'คำตอบและสิ่งที่คุณเขียนจะไม่ถูกบันทึก (จะหายไปเมื่อปิดแอปหรือกลับไปหน้าแรก) บันทึกไว้เฉพาะการตั้งค่า และไม่มีการส่งข้อมูลไปที่ใด',
    privacy: 'นโยบายความเป็นส่วนตัว',
    credit: 'พัฒนาโดยโซโยกิ (กลุ่มอาสาสมัครไม่แสวงหากำไรที่ตั้งอยู่ในประเทศญี่ปุ่น)'
  },
  guide: {
    title: 'วิธีใช้',
    step: '{n} / {m}',
    start: 'เข้าใจแล้ว',
    again: 'ดูอีกครั้ง',
    countryNote: 'แอปนี้แสดงสายด่วนและข้อมูลจากหน้าของหน่วยงานรัฐ ตามประเทศหรือภูมิภาคที่คุณเลือก เปลี่ยนภายหลังได้ในการตั้งค่า',
    countryNeed: 'เลือกประเทศหรือภูมิภาคก่อน',
    urgent: 'ตอนนี้ลำบากมาก',
    heads: [
      'แอปนี้ทำอะไร',
      'นี่ไม่ใช่การวินิจฉัย',
      'คำตอบไม่ถูกเก็บไว้',
      'ถ้าลำบากจนอยากหายไป'
    ],
    bodies: [
      'บอกเรื่องที่หนักใจเป็นคำพูด แล้วดูว่าขอความช่วยเหลือได้ที่ไหน และดูชื่อที่ผู้เชี่ยวชาญอาจพิจารณาเมื่อคุณไปขอความช่วยเหลือ\nที่หน้าแรก เลือกข้อที่ใกล้กับเรื่องที่หนักใจที่สุด แล้วคำถามจะขึ้นมาทีละข้อ',
      'การเห็นชื่อในที่นี้ไม่ได้หมายความว่าคุณได้รับการ "วินิจฉัย" แล้ว\nแม้ไม่มีชื่อโรค คุณก็ขอความช่วยเหลือเรื่องที่หนักใจได้ตามที่เป็นอยู่',
      'คำตอบไม่ถูกส่งไปที่ใด และไม่ถูกเก็บไว้ในเครื่องนี้ด้วย (จะหายไปเมื่อปิดแอปหรือกลับไปหน้าแรก)\nเก็บไว้เฉพาะการตั้งค่า เช่น ภาษาและขนาดตัวอักษร',
      'จากปุ่มบนสุดของหน้าแรก คุณดูสายด่วนที่เปิดตลอด 24 ชั่วโมงได้'
    ]
  },
  screen: {
    ui: {
      src: '{org} "{title}" {url} (ตรวจสอบเมื่อ {date})',
      edited: ', ดัดแปลงโดยโซโยกิ',
      editedTr: ', ดัดแปลงและแปลโดยโซโยกิ',
      ref: ', โซโยกิเขียนด้วยคำพูดของตัวเองโดยอิงจากหน้านี้',
      quoted: ', ยกมาโดยโซโยกิเป็นผู้แปล',
      quotedSame: ', ยกมา',
      upd: ' (หน้าปรับปรุงเมื่อ {upd})',
      updNone: ' (ไม่มีวันที่ปรับปรุงในหน้า)',
      copy: 'คัดลอก',
      copied: 'คัดลอกแล้ว',
      copyFail: 'คัดลอกไม่ได้',
      close: 'ปิด',
      call: 'โทร {tel}',
      text: 'ส่งข้อความถึง {tel}',
      checked: 'ตรวจสอบเมื่อ {date} หมายเลขและเวลาอาจเปลี่ยนได้',
      checkedOld: 'ผ่านมาเกิน 3 เดือนแล้วตั้งแต่ตรวจสอบ ลองดูหมายเลขที่หน้าของหน่วยงานนั้น',
      soon: 'เร็ว ๆ นี้',
      crisisBtn: 'ลำบากจนอยากหายไป',
      crisisHead: 'ถ้าตอนนี้ลำบากมาก',
      countryHead: 'สายด่วน: {country}'
    },
    home: {
      title: 'เลือก',
      lead: 'เลือกข้อที่ใกล้กับเรื่องที่หนักใจตอนนี้ที่สุด',
      other: 'แม้เรื่องที่หนักใจจะไม่เหมือนข้อใดเลย คุณก็ขอความช่วยเหลือได้ตามที่เป็นอยู่',
      labels: {
        mood: 'อารมณ์ดิ่ง ไม่มีแรง',
        anxiety: 'กังวลหรือตึงเครียดมาก',
        repeat: 'หยุดเช็กหรือทำอะไรซ้ำ ๆ ได้ยาก',
        after: 'ยังได้รับผลกระทบหลังเหตุการณ์ที่หนักหนา',
        sleep: 'ปัญหาเรื่องการนอน',
        eating: 'ปัญหาเรื่องการกิน',
        habit: 'เลิกดื่ม เล่นพนัน หรือเล่นเกมได้ยาก',
        attention: 'ปัญหาเรื่องสมาธิหรือการวางแผน',
        social: 'ปัญหาเรื่องการเข้าสังคม กิจวัตร หรือประสาทสัมผัส',
        reading: 'ปัญหาเรื่องการอ่าน การเขียน หรือตัวเลข',
        wave: 'อารมณ์ขึ้นลงมาก'
      }
    },
    flow: {
      step: '{n} / {m}',
      close: 'ปิด',
      back: 'กลับ',
      next: 'ถัดไป',
      ownPh: 'เขียนเอง (หนึ่งบรรทัด ไม่บังคับ)',
      linePh: 'หนึ่งบรรทัด (ไม่บังคับ)',
      optional: 'ไม่ต้องเขียนอะไรก็ได้',
      qScenes: 'เลือกสิ่งที่เกิดขึ้นบ่อย (เลือกได้หลายข้อ)',
      qRecent: 'ครั้งล่าสุดที่เกิดขึ้นคือเมื่อไร',
      qRecentNo: 'ช่วงไหนที่ไม่เกิดขึ้น',
      qSince: 'เริ่มตั้งแต่เมื่อไร',
      since: {
        w2: '1 ถึง 2 สัปดาห์ที่ผ่านมา',
        m1: 'ประมาณหนึ่งเดือน',
        m6: 'ประมาณครึ่งปี',
        y1: 'มากกว่าหนึ่งปี',
        small: 'ตั้งแต่ยังเล็ก',
        school: 'ตอนยังเรียนหนังสือก็มีแล้ว',
        unknown: 'ไม่แน่ใจ'
      },
      qSpread: 'เกิดขึ้นที่ไหน',
      spread: { one:'ที่เดียวหรือแบบเดียว', many:'หลายที่ (บ้าน ที่เรียนหรือที่ทำงาน นอกบ้าน)', unknown:'ไม่แน่ใจ' },
      qDegree: 'กวนใจมากแค่ไหน',
      degree: { bit:'นิดหน่อย', much:'ค่อนข้างมาก', very:'มากจริง ๆ (ชีวิตประจำวันไปต่อไม่ได้)', effort:'ฝืนทนอยู่ด้วยความพยายามอย่างมาก' },
      qAsks: 'มีอะไรที่อยากให้คนที่คุณไปปรึกษาช่วยไหม (เลือกได้หลายข้อ)',
      qOthers: 'คนรอบตัวเคยบอกไหมว่าดูต่างไปจากเดิม หรือดูเหมือนกำลังลำบาก',
      others: { yes:'เคย', no:'ไม่เคย', unknown:'ไม่แน่ใจ' },
      gone: 'เลือกเรื่องที่หนักใจที่หน้าแรกอีกครั้ง',
      toHome: 'ไปหน้าแรก'
    },
    result: {
      r1Head: 'เรื่องที่หนักใจ',
      card: {
        trouble: 'สิ่งที่ลำบากอยู่',
        recent: 'ครั้งล่าสุดที่เกิดขึ้น',
        recentNo: 'ช่วงที่ไม่เกิดขึ้น',
        since: 'ตั้งแต่เมื่อไร',
        spread: 'เกิดขึ้นที่ไหน',
        degree: 'กระทบมากแค่ไหน',
        others: 'สิ่งที่คนรอบตัวบอก',
        asks: 'สิ่งที่อยากให้ช่วย'
      },
      cardSince: {
        w2: '1 ถึง 2 สัปดาห์ที่ผ่านมา',
        m1: 'ประมาณหนึ่งเดือน',
        m6: 'ประมาณครึ่งปี',
        y1: 'มากกว่าหนึ่งปี',
        small: 'ตั้งแต่ยังเล็ก',
        school: 'ตอนยังเรียนหนังสือก็มีอยู่แล้ว',
        unknown: 'ไม่แน่ใจ'
      },
      cardSpread: { one:'ในสถานการณ์แบบเดียว', many:'ในหลายสถานการณ์ (บ้าน ที่เรียนหรือที่ทำงาน นอกบ้าน)', unknown:'ไม่แน่ใจ' },
      cardDegree: { bit:'นิดหน่อย', much:'ค่อนข้างมาก', very:'มากจริง ๆ (ชีวิตประจำวันไปต่อไม่ได้)', effort:'ฝืนทนอยู่ด้วยความพยายามอย่างมาก' },
      cardOthers: { yes:'คนรอบตัวเคยบอกว่าดูต่างไปจากเดิม หรือดูเหมือนกำลังลำบาก', no:'ไม่มีใครเคยบอก', unknown:'ไม่แน่ใจ' },
      empty: 'ยังไม่ได้เลือก',
      copy: 'คัดลอก',
      show: 'แสดงตัวใหญ่',
      read: 'อ่านออกเสียง',
      readStop: 'หยุด',
      copied: 'คัดลอกแล้ว หลังจากวางในแอปอื่นแล้ว ลบได้',
      noName: 'แม้ไม่มีชื่อโรค คุณก็เล่าเรื่องที่หนักใจแบบนี้ได้',
      mainLang: 'แสดงเป็น{lang}',
      backLang: 'กลับไปภาษาเดิม',
      junbi: 'เตรียมตัวก่อนไปพบด้วย "Before the Visit" (บันทึกเรื่องที่หนักใจ ลำดับเหตุการณ์ บันทึกเก่า)',
      back: 'กลับ',
      next: 'ถัดไป',
      prev: 'ก่อนหน้า',
      home: 'ไปหน้าแรก',
      r2Head: 'ที่ขอความช่วยเหลือ',
      meyasuHead: 'แนวทางการขอความช่วยเหลือ จากหน้าของหน่วยงานรัฐ',
      generalHead: 'จากหน้าของหน่วยงานรัฐ',
      yourAns: 'คำตอบที่เลือกไว้',
      ansSince: 'ตั้งแต่เมื่อไร: {v}',
      ansDegree: 'กวนใจมากแค่ไหน: {v}',
      notChosen: 'ไม่ได้เลือก',
      same: 'ถ้ารู้สึกว่าใกล้กับแนวทางนี้ ลองพิจารณาขอความช่วยเหลือ แม้ไม่แน่ใจ ถ้ากำลังลำบาก คุณก็ขอความช่วยเหลือได้',
      winHead: 'ที่ขอความช่วยเหลือ',
      toNames: 'ดูรายการชื่อ',
      r3Head: 'ชื่อที่อาจถูกพิจารณาเมื่อคุณขอความช่วยเหลือ',
      toLearn: 'อ่าน: “{h}”',
      toLearnNote: 'มีตัวอย่างวิธีขอให้คนอื่นช่วยปรับให้ด้วย'
    },
    names: {
      title: 'คู่มือชื่อ',
      lead: 'เลือกกลุ่มเรื่องที่หนักใจ เพื่อดูรายการชื่อที่อาจถูกพิจารณาเมื่อคุณขอความช่วยเหลือ ดูได้โดยไม่ต้องตอบคำถาม',
      back: 'กลับไปที่กลุ่ม',
      pre: 'ชื่อเหล่านี้เป็นชื่อที่แพทย์หรือผู้เชี่ยวชาญอื่นอาจพิจารณาในที่ที่คุณไปขอความช่วยเหลือ เรื่องที่หนักใจแบบเดียวกันอาจมาจากสาเหตุได้หลายอย่าง รายการนี้ไม่ได้หมายความว่าคุณได้รับการวินิจฉัยแล้ว แม้ไปขอความช่วยเหลือแล้ว ก็อาจไม่ได้รับชื่อใดเลย',
      howLead: 'เรื่องการให้ชื่อ (การวินิจฉัย) หน้าหนึ่งของ National Center of Neurology and Psychiatry เขียนว่า:',
      notHere: 'อาจเป็นชื่อที่ไม่อยู่ในรายการนี้ก็ได้',
      noDoubt: 'อย่าใช้รายการนี้เพื่อสงสัยคนรอบตัว'
    },
    madoguchi: { title:'ที่ขอความช่วยเหลือ', nowHead:'เมื่อตอนนี้ลำบากมาก (24 ชั่วโมง)', textHead:'ถ้าโทรลำบาก ใช้ข้อความ', dayHead:'ขอความช่วยเหลือในเวลากลางวัน' },
    learn: { title:'ควรรู้', step:'{n} / {m}', prev:'ก่อนหน้า', next:'ถัดไป', srcHead:'แหล่งที่มา', allSrcHead:'แหล่งที่มาทั้งหมด' }
  }
};

/* ポーランド語(pl・pl-PL)。PL07 表6 の案(2026-12-03)。ty・性の語尾なし・Pan/Pani なし・app.name は英語のまま(全部の表と同じ)。ネイティブの点検なし。 */
var pl = {
  app: { name:'From Worries to Help - SOYOGI', short:'From Worries to Help', tagline:'Opisz swoje trudności słowami i zrób krok bliżej do pomocy.' },
  nav: { home:'Wybierz', names:'Nazwy', madoguchi:'Gdzie pytać', learn:'Warto wiedzieć', set:'Ustawienia' },
  langName: {
    ja: 'japoński',
    en: 'angielski',
    fr: 'francuski',
    de: 'niemiecki',
    dech: 'niemiecki (Szwajcaria)',
    es: 'hiszpański (Hiszpania)',
    esmx: 'hiszpański (Meksyk)',
    escl: 'hiszpański (Chile)',
    esar: 'hiszpański (Argentyna)',
    esuy: 'hiszpański (Urugwaj)',
    esco: 'hiszpański (Kolumbia)',
    nl: 'niderlandzki',
    ko: 'koreański',
    zh: 'chiński',
    zhhk: 'chiński (Hongkong)',
    it: 'włoski',
    sv: 'szwedzki',
    pt: 'portugalski (Brazylia)',
    ptpt: 'portugalski (Portugalia)',
    ar: 'arabski',
    hi: 'hindi',
    th: 'tajski',
    pl: 'polski',
    fil: 'filipiński',
    tr: 'turecki',
    idn: 'indonezyjski'
  },
  common: {
    ok: 'OK',
    cancel: 'Anuluj',
    save: 'Zapisz',
    del: 'Usuń',
    back: 'Wstecz',
    close: 'Zamknij',
    yes: 'Tak',
    no: 'Nie',
    add: 'Dodaj',
    edit: 'Edytuj',
    next: 'Dalej',
    prev: 'Poprzednie',
    done: 'Gotowe',
    saved: 'Zapisano ✓',
    saveFail: 'Nie udało się zapisać',
    storageFull: 'Pamięć jest pełna, nie udało się zapisać',
    deleted: 'Usunięto',
    delConfirm: 'Na pewno usunąć?',
    empty: 'Na razie nic tu nie ma',
    optional: 'Nie musisz wypełniać wszystkiego.',
    today: 'Dziś',
    photo: {
      camera: 'Zrób zdjęcie',
      roll: 'Wybierz ze zdjęć',
      cropTitle: 'Przytnij zdjęcie',
      cropHint: 'Przesuń palcem albo użyj strzałek, a potem zmień rozmiar suwakiem.',
      zoom: 'Rozmiar',
      panUp: 'W górę',
      panDown: 'W dół',
      panLeft: 'W lewo',
      panRight: 'W prawo',
      make: 'Użyj tego',
      fail: 'Nie udało się wczytać zdjęcia'
    }
  },
  set: {
    hNormal: 'Ustawienia codzienne',
    hBackup: 'Zmiana telefonu (kopia zapasowa)',
    fs: 'Wielkość tekstu',
    fsSizes: [
      'Zwykły',
      'Duży',
      'Bardzo duży'
    ],
    lang: 'ことば / Język',
    theme: 'Motyw',
    themes: [
      'Zielony',
      'Jasnoniebieski',
      'Biały',
      'Czarny'
    ],
    bgm: 'Muzyka',
    bgms: [
      'Bez muzyki',
      'Zielony ton',
      'Niebieski ton'
    ],
    sound: 'Dźwięk dotknięcia',
    on: 'WŁ.',
    off: 'WYŁ.',
    country: 'Kraj lub region',
    countryPick: 'Wybierz',
    bkHint: 'Gdy przenosisz się na nowy telefon, dotknij „Eksportuj”, żeby zapisać plik, a potem dotknij „Importuj” na nowym telefonie. Plik zawiera tylko ustawienia, takie jak kraj, język i wielkość tekstu. Nie ma w nim twoich odpowiedzi ani tego, co piszesz.',
    bkExport: 'Eksportuj',
    bkImport: 'Importuj',
    exported: 'Wyeksportowano ✓',
    imported: 'Zaimportowano ✓',
    importFail: 'Nie udało się zaimportować',
    note: 'Twoje odpowiedzi i to, co piszesz, nie są zapisywane (znikają po zamknięciu aplikacji albo po powrocie do ekranu głównego). Zapisywane są tylko ustawienia. Nic nie jest nigdzie wysyłane.',
    privacy: 'Polityka prywatności',
    credit: 'Aplikację przygotowało SOYOGI, grupa wolontariuszy z Japonii działająca non-profit'
  },
  guide: {
    title: 'Jak korzystać',
    step: '{n} / {m}',
    start: 'Rozumiem',
    again: 'Pokaż jeszcze raz',
    countryNote: 'Aplikacja pokazuje miejsca, gdzie można poprosić o pomoc, i informacje ze stron publicznych dla wybranego kraju lub regionu. Możesz to później zmienić w Ustawieniach.',
    countryNeed: 'Najpierw wybierz kraj lub region',
    urgent: 'Jest mi teraz bardzo ciężko',
    heads: [
      'Co robi ta aplikacja',
      'To nie jest diagnoza',
      'Twoje odpowiedzi nie są zapisywane',
      'Jeśli jest ci tak źle, że chcesz zniknąć'
    ],
    bodies: [
      'Opisz swoje trudności słowami i zobacz, gdzie możesz poprosić o pomoc, a także nazwy, które specjalista może sprawdzić, gdy poprosisz o pomoc.\nNa ekranie głównym wybierz to, co jest najbliższe twojej trudności. Potem pytania pojawiają się po jednym.',
      'To, że widzisz tu nazwę, nie oznacza, że masz „diagnozę”.\nNawet bez nazwy choroby możesz poprosić o pomoc z trudnościami takimi, jakie są.',
      'Twoje odpowiedzi nie są nigdzie wysyłane ani zapisywane na tym urządzeniu (znikają po zamknięciu aplikacji albo po powrocie do ekranu głównego).\nZapisywane są tylko ustawienia, takie jak język i wielkość tekstu.',
      'Przyciskiem na samej górze ekranu głównego otworzysz listę miejsc, które działają całą dobę.'
    ]
  },
  screen: {
    ui: {
      src: '{org} „{title}” {url} (sprawdzono {date})',
      edited: ', opracowanie SOYOGI',
      editedTr: ', opracowanie i tłumaczenie SOYOGI',
      ref: ', tekst SOYOGI napisany własnymi słowami na podstawie tej strony',
      quoted: ', cytat w tłumaczeniu SOYOGI',
      quotedSame: ', cytat',
      upd: ' (data aktualizacji strony: {upd})',
      updNone: ' (brak daty aktualizacji na stronie)',
      copy: 'Kopiuj',
      copied: 'Skopiowano',
      copyFail: 'Nie udało się skopiować',
      close: 'Zamknij',
      call: 'Zadzwoń: {tel}',
      text: 'Napisz SMS: {tel}',
      checked: 'Sprawdzono {date}. Numery i godziny mogą się zmienić.',
      checkedOld: 'Od sprawdzenia minęły ponad 3 miesiące. Sprawdź numer na stronie instytucji.',
      soon: 'Wkrótce',
      crisisBtn: 'Jest mi tak źle, że chcę zniknąć',
      crisisHead: 'Jeśli jest ci teraz bardzo ciężko',
      countryHead: 'Gdzie szukać pomocy: {country}'
    },
    home: {
      title: 'Wybierz',
      lead: 'Wybierz to, co jest najbliższe temu, co cię teraz martwi.',
      other: 'Nawet jeśli twoja trudność nie pasuje do żadnej z tych grup, możesz poprosić o pomoc z nią taką, jaka jest.',
      labels: {
        mood: 'Przygnębienie, brak energii',
        anxiety: 'Silny niepokój lub napięcie',
        repeat: 'Trudno przestać sprawdzać lub powtarzać',
        after: 'Trudne przeżycie wciąż daje się we znaki',
        sleep: 'Kłopoty ze snem',
        eating: 'Kłopoty z jedzeniem',
        habit: 'Trudno przestać pić, grać na pieniądze lub w gry',
        attention: 'Kłopoty z uwagą lub planowaniem',
        social: 'Kłopoty z kontaktami, rutyną lub bodźcami',
        reading: 'Kłopoty z czytaniem, pisaniem lub liczeniem',
        wave: 'Duże wahania nastroju'
      }
    },
    flow: {
      step: '{n} / {m}',
      close: 'Zamknij',
      back: 'Wstecz',
      next: 'Dalej',
      ownPh: 'Napisz po swojemu (jedna linijka, nie musisz)',
      linePh: 'Jedna linijka (nie musisz)',
      optional: 'Nie musisz nic pisać.',
      qScenes: 'Wybierz, co często się zdarza (ile chcesz)',
      qRecent: 'Kiedy ostatnio tak było?',
      qRecentNo: 'Kiedy tak nie było?',
      qSince: 'Od kiedy?',
      since: {
        w2: 'Od tygodnia lub dwóch',
        m1: 'Od około miesiąca',
        m6: 'Od około pół roku',
        y1: 'Od ponad roku',
        small: 'Od dzieciństwa',
        school: 'Było tak już w czasach szkolnych',
        unknown: 'Trudno powiedzieć'
      },
      qSpread: 'Gdzie to się dzieje?',
      spread: { one:'Tylko w jednym rodzaju miejsc', many:'W wielu miejscach (dom, szkoła lub praca, poza domem)', unknown:'Trudno powiedzieć' },
      qDegree: 'Jak bardzo ci to przeszkadza?',
      degree: { bit:'Trochę', much:'Dość mocno', very:'Bardzo (codzienne życie się nie układa)', effort:'Ledwo daję radę, z dużym wysiłkiem' },
      qAsks: 'Czy jest coś, o co chcesz poprosić osoby, z którymi rozmawiasz? (ile chcesz)',
      qOthers: 'Czy ktoś z otoczenia zauważył u ciebie zmianę albo to, że jest ci ciężko?',
      others: { yes:'Tak', no:'Nie', unknown:'Trudno powiedzieć' },
      gone: 'Wybierz swoją trudność jeszcze raz na ekranie głównym.',
      toHome: 'Na ekran główny'
    },
    result: {
      r1Head: 'Moje trudności',
      card: {
        trouble: 'Z czym mi trudno',
        recent: 'Kiedy ostatnio tak było',
        recentNo: 'Kiedy tak nie było',
        since: 'Od kiedy',
        spread: 'Gdzie to się dzieje',
        degree: 'Jak bardzo mi to przeszkadza',
        others: 'Co mówią osoby z otoczenia',
        asks: 'O co chcę poprosić'
      },
      cardSince: {
        w2: 'Od tygodnia lub dwóch',
        m1: 'Od około miesiąca',
        m6: 'Od około pół roku',
        y1: 'Od ponad roku',
        small: 'Od dzieciństwa',
        school: 'Tak było też w czasach szkolnych',
        unknown: 'Trudno powiedzieć'
      },
      cardSpread: { one:'Tylko w jednym rodzaju sytuacji', many:'W wielu sytuacjach (dom, szkoła lub praca, poza domem)', unknown:'Trudno powiedzieć' },
      cardDegree: { bit:'Trochę', much:'Dość mocno', very:'Bardzo (codzienne życie się nie układa)', effort:'Ledwo daję radę, z dużym wysiłkiem' },
      cardOthers: { yes:'Osoby z otoczenia mówią, że coś się zmieniło albo że jest mi ciężko', no:'Nikt tak nie mówi', unknown:'Trudno powiedzieć' },
      empty: 'Na razie nic nie wybrano.',
      copy: 'Kopiuj',
      show: 'Pokaż w dużym rozmiarze',
      read: 'Czytaj na głos',
      readStop: 'Zatrzymaj',
      copied: 'Skopiowano. Po wklejeniu w innej aplikacji możesz to usunąć.',
      noName: 'Nawet bez nazwy choroby możesz opowiedzieć o swoich trudnościach właśnie tak.',
      mainLang: 'Pokaż w języku: {lang}',
      backLang: 'Wróć do mojego języka',
      junbi: 'Przygotuj się do wizyty w aplikacji „Before the Visit” (notatki o trudnościach, oś czasu, dawne zapiski)',
      back: 'Wstecz',
      next: 'Dalej',
      prev: 'Poprzednie',
      home: 'Na ekran główny',
      r2Head: 'Gdzie pytać',
      meyasuHead: 'Wskazówka ze strony instytucji publicznej: kiedy poprosić o pomoc',
      generalHead: 'Ze stron instytucji publicznych',
      yourAns: 'Wybrane odpowiedzi',
      ansSince: 'Od kiedy: {v}',
      ansDegree: 'Jak bardzo ci to przeszkadza: {v}',
      notChosen: 'Nie wybrano',
      same: 'Jeśli czujesz, że to jest blisko tej wskazówki, pomyśl o tym, żeby poprosić o pomoc. Nawet jeśli nie wiesz na pewno, możesz poprosić o pomoc, gdy jest ci trudno.',
      winHead: 'Miejsca, gdzie można pytać',
      toNames: 'Zobacz listę nazw',
      r3Head: 'Nazwy, które mogą zostać sprawdzone, gdy poprosisz o pomoc',
      toLearn: 'Przeczytaj: „{h}”',
      toLearnNote: 'Są tam też przykłady, jak poprosić innych o życzliwość.'
    },
    names: {
      title: 'Nazwy',
      lead: 'Wybierz grupę trudności, żeby zobaczyć listę nazw, które mogą zostać sprawdzone, gdy poprosisz o pomoc. Możesz ją zobaczyć bez odpowiadania na pytania.',
      back: 'Wróć do grup',
      pre: 'To nazwy, które lekarz lub inny specjalista może sprawdzić tam, gdzie prosisz o pomoc. Ta sama trudność może mieć wiele różnych przyczyn. Ta lista nie oznacza, że masz „diagnozę”. Nawet po poproszeniu o pomoc możesz nie usłyszeć żadnej nazwy.',
      howLead: 'O tym, jak ustala się takie nazwy, strona japońskiego National Center of Neurology and Psychiatry mówi:',
      notHere: 'To może być też nazwa, której nie ma na tej liście.',
      noDoubt: 'Nie używaj tej listy, żeby podejrzewać osoby wokół ciebie.'
    },
    madoguchi: { title:'Gdzie pytać', nowHead:'Gdy jest ci ciężko teraz (całą dobę)', textHead:'Jeśli trudno ci zadzwonić, napisz', dayHead:'Zapytaj w ciągu dnia' },
    learn: { title:'Warto wiedzieć', step:'{n} / {m}', prev:'Poprzednie', next:'Dalej', srcHead:'Źródła', allSrcHead:'Wszystkie źródła' }
  }
};

/* フィリピノ語(fil・fil-PH)。PH07 表6 の案(2026-12-03)。ka・mo で穏やかに(po・opo・kayo・ninyo なし)・病名と制度名は英語。ネイティブの点検なし。 */
var fil = {
  app: { name:'From Worries to Help - SOYOGI', short:'From Worries to Help', tagline:'Ilagay sa salita ang iyong mga alalahanin, at humakbang nang mas malapit sa tulong.' },
  nav: { home:'Pumili', names:'Gabay sa mga pangalan', madoguchi:'Saan magtatanong', learn:'Mabuting malaman', set:'Settings' },
  langName: {
    ja: 'Hapon',
    en: 'Ingles',
    fr: 'Pranses',
    de: 'Aleman',
    dech: 'Aleman (Switzerland)',
    es: 'Espanyol (Espanya)',
    esmx: 'Espanyol (Mexico)',
    escl: 'Espanyol (Chile)',
    esar: 'Espanyol (Argentina)',
    esuy: 'Espanyol (Uruguay)',
    esco: 'Espanyol (Colombia)',
    nl: 'Olandes',
    ko: 'Koreano',
    zh: 'Tsino',
    zhhk: 'Tsino (Hong Kong)',
    it: 'Italyano',
    sv: 'Swedish',
    pt: 'Portuges (Brazil)',
    ptpt: 'Portuges (Portugal)',
    ar: 'Arabe',
    hi: 'Hindi',
    th: 'Thai',
    pl: 'Polish',
    fil: 'Filipino',
    tr: 'Turkish',
    idn: 'Indonesian'
  },
  common: {
    ok: 'OK',
    cancel: 'Kanselahin',
    save: 'I-save',
    del: 'Burahin',
    back: 'Bumalik',
    close: 'Isara',
    yes: 'Oo',
    no: 'Hindi',
    add: 'Magdagdag',
    edit: 'I-edit',
    next: 'Susunod',
    prev: 'Nakaraan',
    done: 'Tapos na',
    saved: 'Na-save ✓',
    saveFail: 'Hindi ma-save',
    storageFull: 'Puno na ang storage, hindi ma-save',
    deleted: 'Nabura na',
    delConfirm: 'Talagang buburahin ito?',
    empty: 'Wala pang laman',
    optional: 'Hindi mo kailangang sagutan lahat.',
    today: 'Ngayon',
    photo: {
      camera: 'Kumuha ng litrato',
      roll: 'Pumili mula sa mga litrato',
      cropTitle: 'I-crop ang litrato',
      cropHint: 'I-drag gamit ang daliri o gamitin ang mga arrow, saka baguhin ang laki gamit ang slider.',
      zoom: 'Laki',
      panUp: 'Pataas',
      panDown: 'Pababa',
      panLeft: 'Pakaliwa',
      panRight: 'Pakanan',
      make: 'Gamitin ito',
      fail: 'Hindi ma-load ang litrato'
    }
  },
  set: {
    hNormal: 'Mga karaniwang setting',
    hBackup: 'Paglipat ng phone (backup)',
    fs: 'Laki ng letra',
    fsSizes: [
      'Karaniwan',
      'Malaki',
      'Napakalaki'
    ],
    lang: 'ことば / Language',
    theme: 'Tema',
    themes: [
      'Berde',
      'Mapusyaw na asul',
      'Puti',
      'Itim'
    ],
    bgm: 'Musika',
    bgms: [
      'Wala',
      'Berdeng tunog',
      'Asul na tunog'
    ],
    sound: 'Tunog ng pag-tap',
    on: 'ON',
    off: 'OFF',
    country: 'Bansa o rehiyon',
    countryPick: 'Pumili',
    bkHint: 'Kapag lilipat ka sa bagong phone, i-tap ang "Export" para mag-save ng file, saka i-tap ang "Import" sa bagong phone. Settings lang ang laman ng file, gaya ng bansa, wika at laki ng letra. Wala rito ang mga sagot mo at anumang isinulat mo.',
    bkExport: 'Export',
    bkImport: 'Import',
    exported: 'Na-export ✓',
    imported: 'Na-import ✓',
    importFail: 'Hindi ma-import',
    note: 'Hindi sine-save ang mga sagot mo at ang isinusulat mo (nawawala ang mga ito kapag isinara mo ang app o bumalik ka sa Home). Settings lang ang sine-save. Walang ipinapadala kahit saan.',
    privacy: 'Privacy policy',
    credit: 'Gawa ng SOYOGI (isang nonprofit na volunteer group na nakabase sa Japan)'
  },
  guide: {
    title: 'Paano gamitin',
    step: '{n} / {m}',
    start: 'Sige',
    again: 'Ipakita ulit',
    countryNote: 'Ipinapakita ng app ang mga help line at impormasyon mula sa mga pampublikong pahina ng bansa o rehiyong pipiliin mo. Puwede mo itong baguhin sa Settings.',
    countryNeed: 'Pumili muna ng bansa o rehiyon',
    urgent: 'Nahihirapan ako ngayon mismo',
    heads: [
      'Ano ang ginagawa ng app na ito',
      'Hindi ito diagnosis',
      'Hindi itinatago ang mga sagot mo',
      'Kung sobrang bigat at gusto mo nang mawala'
    ],
    bodies: [
      'Ilagay sa salita ang iyong mga alalahanin, at tingnan kung saan puwedeng humingi ng tulong at ang mga pangalang puwedeng tingnan ng isang propesyonal kapag humingi ka ng tulong.\nSa Home, piliin ang pinakamalapit sa alalahanin mo. Saka lalabas ang mga tanong nang isa-isa.',
      'Ang makakita ng pangalan dito ay hindi nangangahulugang may "diagnosis" ka na.\nKahit walang pangalan ng sakit, puwede kang humingi ng tulong para sa alalahanin mo kung ano ito.',
      'Hindi ipinapadala kahit saan ang mga sagot mo, at hindi rin ito sine-save sa device na ito (nawawala ang mga ito kapag isinara mo ang app o bumalik ka sa Home).\nSettings lang gaya ng wika at laki ng letra ang sine-save.',
      'Mula sa button sa pinakaitaas ng Home, makikita mo ang mga help line na bukas nang 24 oras.'
    ]
  },
  screen: {
    ui: {
      src: '{org} "{title}" {url} (tiningnan noong {date})',
      edited: ', inangkop ng SOYOGI',
      editedTr: ', inangkop at isinalin ng SOYOGI',
      ref: ', isinulat ng SOYOGI sa sarili nitong salita batay sa pahinang ito',
      quoted: ', sinipi sa salin ng SOYOGI',
      quotedSame: ', sinipi',
      upd: ' (na-update ang pahina noong {upd})',
      updNone: ' (walang petsa ng update sa pahina)',
      copy: 'Kopyahin',
      copied: 'Nakopya',
      copyFail: 'Hindi makopya',
      close: 'Isara',
      call: 'Tumawag sa {tel}',
      text: 'Mag-text sa {tel}',
      checked: 'Tiningnan noong {date}. Puwedeng magbago ang mga numero at oras.',
      checkedOld: 'Mahigit 3 buwan na mula nang tingnan ito. Pakitingnan ang numero sa pahina ng pinagmulan.',
      soon: 'Malapit na',
      crisisBtn: 'Sobrang bigat, gusto ko nang mawala',
      crisisHead: 'Kung nahihirapan ka ngayon mismo',
      countryHead: 'Mga help line: {country}'
    },
    home: {
      title: 'Pumili',
      lead: 'Piliin ang pinakamalapit sa bumabagabag sa iyo ngayon.',
      other: 'Kahit hindi tugma sa alinman dito ang alalahanin mo, puwede kang humingi ng tulong para rito kung ano ito.',
      labels: {
        mood: 'Malungkot, walang gana',
        anxiety: 'Matinding pag-aalala o kaba',
        repeat: 'Hirap tumigil sa pag-check o pag-uulit',
        after: 'Apektado pa rin pagkatapos ng mabigat na karanasan',
        sleep: 'Problema sa pagtulog',
        eating: 'Problema sa pagkain',
        habit: 'Hirap tumigil sa pag-inom, pagsusugal o paglalaro',
        attention: 'Problema sa pagtuon ng pansin o pagpaplano',
        social: 'Problema sa pakikisama, mga routine o mga pandama',
        reading: 'Problema sa pagbasa, pagsulat o mga numero',
        wave: 'Malalaking taas at baba ng mood'
      }
    },
    flow: {
      step: '{n} / {m}',
      close: 'Isara',
      back: 'Bumalik',
      next: 'Susunod',
      ownPh: 'Isulat ang sarili mo (isang linya, hindi kailangan)',
      linePh: 'Isang linya (hindi kailangan)',
      optional: 'Hindi mo kailangang magsulat.',
      qScenes: 'Piliin ang madalas mangyari (kahit ilan)',
      qRecent: 'Kailan ito nangyari kamakailan?',
      qRecentNo: 'Kailan ito hindi nangyari?',
      qSince: 'Mula kailan?',
      since: {
        w2: 'Nitong nakaraang 1 hanggang 2 linggo',
        m1: 'Mga isang buwan',
        m6: 'Mga kalahating taon',
        y1: 'Mahigit isang taon',
        small: 'Mula noong maliit pa ako',
        school: 'Nandoon na rin noong nag-aaral ako',
        unknown: 'Hindi ako sigurado'
      },
      qSpread: 'Saan ito nangyayari?',
      spread: { one:'Sa isang uri lang ng lugar', many:'Sa maraming lugar (bahay, paaralan o trabaho, labas)', unknown:'Hindi ako sigurado' },
      qDegree: 'Gaano ka ito naaabala?',
      degree: { bit:'Kaunti', much:'Medyo marami', very:'Sobra (hindi na umaandar ang araw-araw na buhay)', effort:'Kumakapit na lang ako sa sobrang pagsisikap' },
      qAsks: 'May gusto ka bang gawin ng mga taong kakausapin mo? (kahit ilan)',
      qOthers: 'May nagsabi na ba sa paligid mo na parang iba ka kaysa dati, o parang nahihirapan ka?',
      others: { yes:'Oo', no:'Wala', unknown:'Hindi ako sigurado' },
      gone: 'Piliin ulit ang alalahanin mo sa Home.',
      toHome: 'Pumunta sa Home'
    },
    result: {
      r1Head: 'Ang mga alalahanin ko',
      card: {
        trouble: 'Ang pinahihirapan ko',
        recent: 'Isang pagkakataon kamakailan na nangyari ito',
        recentNo: 'Isang pagkakataon na hindi ito nangyari',
        since: 'Mula kailan',
        spread: 'Saan ito nangyayari',
        degree: 'Gaano ako naaapektuhan',
        others: 'Ang sinabi ng mga tao sa paligid ko',
        asks: 'Ang gusto ko'
      },
      cardSince: {
        w2: 'Nitong nakaraang 1 hanggang 2 linggo',
        m1: 'Mga isang buwan',
        m6: 'Mga kalahating taon',
        y1: 'Mahigit isang taon',
        small: 'Mula noong maliit pa ako',
        school: 'Nandoon na rin noong nag-aaral ako',
        unknown: 'Hindi sigurado'
      },
      cardSpread: { one:'Sa isang uri lang ng sitwasyon', many:'Sa maraming sitwasyon (bahay, paaralan o trabaho, labas)', unknown:'Hindi sigurado' },
      cardDegree: { bit:'Kaunti', much:'Medyo marami', very:'Sobra (hindi na umaandar ang araw-araw na buhay)', effort:'Kumakapit na lang sa sobrang pagsisikap' },
      cardOthers: { yes:'Sinabi ng mga tao na parang iba ako kaysa dati o parang nahihirapan ako', no:'Walang nagsabi nang ganoon', unknown:'Hindi sigurado' },
      empty: 'Wala pang napili.',
      copy: 'Kopyahin',
      show: 'Ipakita nang malaki',
      read: 'Basahin nang malakas',
      readStop: 'Itigil',
      copied: 'Nakopya na. Pagkatapos mong i-paste sa ibang app, puwede mo na itong burahin.',
      noName: 'Kahit walang pangalan ng sakit, puwede mong ibahagi ang mga alalahanin mo nang ganito.',
      mainLang: 'Ipakita sa {lang}',
      backLang: 'Bumalik sa wika ko',
      junbi: 'Maghanda para sa pagpunta gamit ang "Before the Visit" (mga tala tungkol sa alalahanin mo, timeline, mga lumang record)',
      back: 'Bumalik',
      next: 'Susunod',
      prev: 'Nakaraan',
      home: 'Pumunta sa Home',
      r2Head: 'Saan magtatanong',
      meyasuHead: 'Isang gabay sa paghingi ng tulong, mula sa pahina ng isang pampublikong institusyon',
      generalHead: 'Mula sa mga pahina ng mga pampublikong institusyon',
      yourAns: 'Ang mga sagot na pinili mo',
      ansSince: 'Mula kailan: {v}',
      ansDegree: 'Gaano ka ito naaabala: {v}',
      notChosen: 'Hindi pinili',
      same: 'Kung pakiramdam mo ay malapit ito sa gabay, pag-isipang humingi ng tulong. Kahit hindi ka sigurado, puwede kang magtanong kung nahihirapan ka.',
      winHead: 'Mga lugar na mapagtatanungan',
      toNames: 'Tingnan ang listahan ng mga pangalan',
      r3Head: 'Mga pangalang puwedeng tingnan kapag humingi ka ng tulong',
      toLearn: 'Basahin: “{h}”',
      toLearnNote: 'May mga halimbawa rin ito kung paano hilingin sa iba na maging mabait sa iyo.'
    },
    names: {
      title: 'Gabay sa mga pangalan',
      lead: 'Pumili ng grupo ng alalahanin para makita ang listahan ng mga pangalang puwedeng tingnan kapag humingi ka ng tulong. Makikita mo ito nang hindi sumasagot sa anumang tanong.',
      back: 'Bumalik sa mga grupo',
      pre: 'Ito ang mga pangalang puwedeng tingnan ng doktor o ibang propesyonal sa lugar kung saan ka hihingi ng tulong. Iba-iba ang puwedeng pinagmulan ng parehong alalahanin. Hindi ibig sabihin ng listahang ito na may "diagnosis" ka na. Kahit humingi ka na ng tulong, puwedeng walang ibigay na pangalan sa iyo.',
      howLead: 'Tungkol sa kung paano ibinibigay ang mga pangalan (diagnosis), sinasabi ng isang pahina ng National Center of Neurology and Psychiatry:',
      notHere: 'Puwede ring wala sa listahang ito ang pangalan.',
      noDoubt: 'Huwag gamitin ang listahang ito para pagdudahan ang mga tao sa paligid mo.'
    },
    madoguchi: { title:'Saan magtatanong', nowHead:'Kung nahihirapan ka ngayon mismo (24 oras)', textHead:'Kung mahirap tumawag, mag-text', dayHead:'Magtanong sa araw' },
    learn: { title:'Mabuting malaman', step:'{n} / {m}', prev:'Nakaraan', next:'Susunod', srcHead:'Mga pinagmulan', allSrcHead:'Lahat ng pinagmulan' }
  }
};

/* トルコ語(tr・tr-TR)。TR07 表6 の案(2026-12-03)。siz の話し方・sen と敬称と性の語なし・app.name は英語のまま。🔴 i/İ・ı/I を text-transform で変えない。ネイティブの点検なし。 */
var tr = {
  app: { name:'From Worries to Help - SOYOGI', short:'From Worries to Help', tagline:'Zorlandığınız şeyi sözcüklere dökün ve yardıma bir adım yaklaşın.' },
  nav: { home:'Seçin', names:'Adlar rehberi', madoguchi:'Nereye başvurulur', learn:'Bilmekte fayda var', set:'Ayarlar' },
  langName: {
    ja: 'Japonca',
    en: 'İngilizce',
    fr: 'Fransızca',
    de: 'Almanca',
    dech: 'Almanca (İsviçre)',
    es: 'İspanyolca (İspanya)',
    esmx: 'İspanyolca (Meksika)',
    escl: 'İspanyolca (Şili)',
    esar: 'İspanyolca (Arjantin)',
    esuy: 'İspanyolca (Uruguay)',
    esco: 'İspanyolca (Kolombiya)',
    nl: 'Felemenkçe',
    ko: 'Korece',
    zh: 'Çince',
    zhhk: 'Çince (Hong Kong)',
    it: 'İtalyanca',
    sv: 'İsveççe',
    pt: 'Portekizce (Brezilya)',
    ptpt: 'Portekizce (Portekiz)',
    ar: 'Arapça',
    hi: 'Hintçe',
    th: 'Tayca',
    pl: 'Lehçe',
    fil: 'Filipince',
    tr: 'Türkçe',
    idn: 'Endonezce'
  },
  common: {
    ok: 'Tamam',
    cancel: 'Vazgeç',
    save: 'Kaydet',
    del: 'Sil',
    back: 'Geri',
    close: 'Kapat',
    yes: 'Evet',
    no: 'Hayır',
    add: 'Ekle',
    edit: 'Düzenle',
    next: 'İleri',
    prev: 'Önceki',
    done: 'Bitti',
    saved: 'Kaydedildi ✓',
    saveFail: 'Kaydedilemedi',
    storageFull: 'Depolama alanı dolu, kaydedilemedi',
    deleted: 'Silindi',
    delConfirm: 'Bunu gerçekten silmek istiyor musunuz?',
    empty: 'Burada henüz bir şey yok',
    optional: 'Hepsini doldurmanız gerekmez.',
    today: 'Bugün',
    photo: {
      camera: 'Fotoğraf çek',
      roll: 'Fotoğraflardan seç',
      cropTitle: 'Fotoğrafı kırp',
      cropHint: 'Parmağınızla sürükleyin ya da okları kullanın, sonra kaydırıcıyla boyutu değiştirin.',
      zoom: 'Boyut',
      panUp: 'Yukarı',
      panDown: 'Aşağı',
      panLeft: 'Sol',
      panRight: 'Sağ',
      make: 'Bunu kullan',
      fail: 'Fotoğraf yüklenemedi'
    }
  },
  set: {
    hNormal: 'Günlük ayarlar',
    hBackup: 'Telefon değiştirirken (yedek)',
    fs: 'Yazı boyutu',
    fsSizes: [
      'Normal',
      'Büyük',
      'Çok büyük'
    ],
    lang: 'ことば / Language',
    theme: 'Tema',
    themes: [
      'Yeşil',
      'Açık mavi',
      'Beyaz',
      'Siyah'
    ],
    bgm: 'Müzik',
    bgms: [
      'Yok',
      'Yeşil ton',
      'Mavi ton'
    ],
    sound: 'Dokunma sesi',
    on: 'AÇIK',
    off: 'KAPALI',
    country: 'Ülke veya bölge',
    countryPick: 'Lütfen seçin',
    bkHint: 'Yeni bir telefona geçerken "Dışa aktar"a dokunup bir dosya kaydedin, sonra yeni telefonda "İçe aktar"a dokunun. Dosyada yalnızca ülke, dil ve yazı boyutu gibi ayarlarınız bulunur. Yanıtlarınız ve yazdıklarınız içinde yer almaz.',
    bkExport: 'Dışa aktar',
    bkImport: 'İçe aktar',
    exported: 'Dışa aktarıldı ✓',
    imported: 'İçe aktarıldı ✓',
    importFail: 'İçe aktarılamadı',
    note: 'Yanıtlarınız ve yazdıklarınız kaydedilmez (uygulamayı kapattığınızda ya da Ana ekrana döndüğünüzde silinir). Yalnızca ayarlar kaydedilir. Hiçbir yere bir şey gönderilmez.',
    privacy: 'Gizlilik politikası',
    credit: 'Japonya\'da kâr amacı gütmeyen bir grup olan SOYOGI tarafından geliştirildi'
  },
  guide: {
    title: 'Nasıl kullanılır',
    step: '{n} / {m}',
    start: 'Anladım',
    again: 'Tekrar göster',
    countryNote: 'Uygulama, seçtiğiniz ülke veya bölge için başvurabileceğiniz yerleri ve kamu kurumlarının sayfalarındaki bilgileri gösterir. Daha sonra Ayarlar\'dan değiştirebilirsiniz.',
    countryNeed: 'Lütfen önce bir ülke veya bölge seçin',
    urgent: 'Şu anda çok zorlanıyorum',
    heads: [
      'Bu uygulama ne yapar',
      'Bu bir tanı değildir',
      'Yanıtlarınız saklanmaz',
      'Kendinizi ortadan kaybolmak isteyecek kadar kötü hissediyorsanız'
    ],
    bodies: [
      'Zorlandığınız şeyi sözcüklere dökün; nereye başvurabileceğinizi ve başvurduğunuzda bir uzmanın üzerinde durabileceği adları görün.\nAna ekranda, sizi en çok zorlayan şeye en yakın olanı seçin. Sonra sorular tek tek gelir.',
      'Burada bir ad görmeniz, size bir hastalık adı konduğu anlamına gelmez.\nBir hastalık adı olmasa da, zorlandığınız şey için olduğu gibi yardım isteyebilirsiniz.',
      'Yanıtlarınız hiçbir yere gönderilmez, bu cihazda da saklanmaz (uygulamayı kapattığınızda ya da Ana ekrana döndüğünüzde silinir).\nYalnızca dil ve yazı boyutu gibi ayarlar saklanır.',
      'Ana ekranın en üstündeki düğmeden, 24 saat açık olan hatları görebilirsiniz.'
    ]
  },
  screen: {
    ui: {
      src: '{org} "{title}" {url} (kontrol tarihi: {date})',
      edited: ', SOYOGI tarafından uyarlanmıştır',
      editedTr: ', SOYOGI tarafından uyarlanıp çevrilmiştir',
      ref: ', SOYOGI tarafından bu sayfaya dayanarak kendi sözcükleriyle yazılmıştır',
      quoted: ', SOYOGI çevirisiyle alıntılanmıştır',
      quotedSame: ', alıntıdır',
      upd: ' (sayfa güncelleme tarihi: {upd})',
      updNone: ' (sayfada güncelleme tarihi yok)',
      copy: 'Kopyala',
      copied: 'Kopyalandı',
      copyFail: 'Kopyalanamadı',
      close: 'Kapat',
      call: 'Ara: {tel}',
      text: 'Mesaj yaz: {tel}',
      checked: '{date} tarihinde kontrol edildi. Numaralar ve saatler değişebilir.',
      checkedOld: 'Bu bilgi en son 3 aydan uzun süre önce kontrol edildi. Lütfen numarayı kaynak sayfadan kontrol edin.',
      soon: 'Yakında',
      crisisBtn: 'Kendimi ortadan kaybolmak isteyecek kadar kötü hissediyorum',
      crisisHead: 'Şu anda çok zorlanıyorsanız',
      countryHead: 'Başvurulabilecek yerler: {country}'
    },
    home: {
      title: 'Seçin',
      lead: 'Şu anda sizi zorlayan şeye en yakın olanı seçin.',
      other: 'Zorlandığınız şey bunların hiçbirine uymasa da, olduğu gibi yardım isteyebilirsiniz.',
      labels: {
        mood: 'Keyifsizlik, enerjisizlik',
        anxiety: 'Yoğun kaygı veya gerginlik',
        repeat: 'Tekrar tekrar kontrol etmeyi ya da yapmayı bırakmak zor',
        after: 'Zor bir olaydan sonra hâlâ etkisinde olmak',
        sleep: 'Uyku sorunu',
        eating: 'Yemekle ilgili sorun',
        habit: 'İçmeyi, kumar oynamayı ya da oyun oynamayı bırakmak zor',
        attention: 'Dikkat ya da planlama konusunda zorlanma',
        social: 'İnsanlarla ilişkilerde, günlük düzende ya da duyularda zorlanma',
        reading: 'Okuma, yazma ya da sayılarla zorlanma',
        wave: 'Ruh hâlinde büyük iniş çıkışlar'
      }
    },
    flow: {
      step: '{n} / {m}',
      close: 'Kapat',
      back: 'Geri',
      next: 'İleri',
      ownPh: 'Kendi sözlerinizle yazın (tek satır, isteğe bağlı)',
      linePh: 'Tek satır (isteğe bağlı)',
      optional: 'Bir şey yazmanız gerekmez.',
      qScenes: 'Sık olanları seçin (istediğiniz kadar)',
      qRecent: 'Yakın zamanda ne zaman oldu?',
      qRecentNo: 'Ne zaman olmadı?',
      qSince: 'Ne zamandan beri?',
      since: {
        w2: 'Son 1-2 hafta',
        m1: 'Yaklaşık bir ay',
        m6: 'Yaklaşık altı ay',
        y1: 'Bir yıldan uzun',
        small: 'Küçüklüğümden beri',
        school: 'Okula giderken de vardı',
        unknown: 'Emin değilim'
      },
      qSpread: 'Nerede oluyor?',
      spread: { one:'Yalnızca bir tür yerde', many:'Birçok yerde (ev, okul ya da iş, dışarısı)', unknown:'Emin değilim' },
      qDegree: 'Sizi ne kadar rahatsız ediyor?',
      degree: { bit:'Biraz', much:'Epey', very:'Çok (günlük yaşam aksıyor)', effort:'Büyük bir çabayla zor tutunuyorum' },
      qAsks: 'Danıştığınız kişilerin yapmasını istediğiniz bir şey var mı? (istediğiniz kadar)',
      qOthers: 'Çevrenizdekiler her zamankinden farklı göründüğünüzü ya da zorlandığınızı söylediler mi?',
      others: { yes:'Evet', no:'Hayır', unknown:'Emin değilim' },
      gone: 'Lütfen Ana ekranda zorlandığınız şeyi yeniden seçin.',
      toHome: 'Ana ekrana git'
    },
    result: {
      r1Head: 'Zorlandıklarım',
      card: {
        trouble: 'Zorlandığım şey',
        recent: 'Yakın zamanda olduğu bir an',
        recentNo: 'Olmadığı bir an',
        since: 'Ne zamandan beri',
        spread: 'Nerede oluyor',
        degree: 'Beni ne kadar etkiliyor',
        others: 'Çevremdekilerin söyledikleri',
        asks: 'Ne istiyorum'
      },
      cardSince: {
        w2: 'Son 1-2 hafta',
        m1: 'Yaklaşık bir ay',
        m6: 'Yaklaşık altı ay',
        y1: 'Bir yıldan uzun',
        small: 'Küçüklüğümden beri',
        school: 'Okula giderken de vardı',
        unknown: 'Emin değilim'
      },
      cardSpread: { one:'Yalnızca tek bir durumda', many:'Birçok durumda (ev, okul ya da iş, dışarısı)', unknown:'Emin değilim' },
      cardDegree: { bit:'Biraz', much:'Epey', very:'Çok (günlük yaşam aksıyor)', effort:'Büyük bir çabayla zor tutunuyorum' },
      cardOthers: { yes:'Çevremdekiler her zamankinden farklı göründüğümü ya da zorlandığımı söyledi', no:'Kimse böyle bir şey söylemedi', unknown:'Emin değilim' },
      empty: 'Henüz bir şey seçilmedi.',
      copy: 'Kopyala',
      show: 'Büyük göster',
      read: 'Sesli oku',
      readStop: 'Durdur',
      copied: 'Kopyalandı. Başka bir uygulamaya yapıştırdıktan sonra silebilirsiniz.',
      noName: 'Bir hastalık adı olmasa da, zorlandığınız şeyi tam böyle anlatabilirsiniz.',
      mainLang: '{lang} olarak göster',
      backLang: 'Kendi dilime dön',
      junbi: '"Görüşmeden Önce" ile görüşmeye hazırlanın (zorlandıklarınıza dair notlar, zaman çizelgesi, eski kayıtlar)',
      back: 'Geri',
      next: 'İleri',
      prev: 'Önceki',
      home: 'Ana ekrana git',
      r2Head: 'Nereye başvurulur',
      meyasuHead: 'Kamu kurumunun sayfasından, yardım istemek için bir ölçüt',
      generalHead: 'Kamu kurumlarının sayfalarından',
      yourAns: 'Seçtiğiniz yanıtlar',
      ansSince: 'Ne zamandan beri: {v}',
      ansDegree: 'Sizi ne kadar rahatsız ediyor: {v}',
      notChosen: 'Seçilmedi',
      same: 'Bu ölçüte yakın olduğunu düşünüyorsanız, yardım istemeyi düşünün. Emin değilseniz de, zorlanıyorsanız yardım isteyebilirsiniz.',
      winHead: 'Başvurulabilecek yerler',
      toNames: 'Adların listesine bak',
      r3Head: 'Yardım istediğinizde üzerinde durulabilecek adlar',
      toLearn: 'Oku: “{h}”',
      toLearnNote: 'Size nazik davranılmasını nasıl isteyeceğinize dair örnekler de var.'
    },
    names: {
      title: 'Adlar rehberi',
      lead: 'Zorlandığınız şeyin grubunu seçin; yardım istediğinizde üzerinde durulabilecek adların listesini görün. Hiçbir soruyu yanıtlamadan da görebilirsiniz.',
      back: 'Gruplara dön',
      pre: 'Bunlar, yardım istediğiniz yerde bir doktorun ya da başka bir uzmanın üzerinde durabileceği adlardır. Aynı zorluğun pek çok farklı nedeni olabilir. Bu liste, size tanı konduğu anlamına gelmez. Yardım istedikten sonra bile size bir ad verilmeyebilir.',
      howLead: 'Adların nasıl konduğuna dair, Japonya\'daki National Center of Neurology and Psychiatry\'nin bir sayfası şöyle diyor:',
      notHere: 'Burada olmayan bir ad da olabilir.',
      noDoubt: 'Lütfen bu listeyi çevrenizdeki kişileri sorgulamak için kullanmayın.'
    },
    madoguchi: { title:'Nereye başvurulur', nowHead:'Şu anda zorlanıyorsanız (24 saat)', textHead:'Aramak zor geliyorsa, yazarak', dayHead:'Gündüz başvurabileceğiniz yerler' },
    learn: { title:'Bilmekte fayda var', step:'{n} / {m}', prev:'Önceki', next:'İleri', srcHead:'Kaynaklar', allSrcHead:'Tüm kaynaklar' }
  }
};

/* インドネシア語(鍵 idn・BCP47 id・id-ID)。IDN07 表6 の案(2026-12-03)。Anda(大文字)・kamu/-mu なし・場面は saya・app.name は英語のまま。🔴 鍵を id にしない(窓口の id とぶつかる)。ネイティブの点検なし。 */
var idn = {
  app: { name:'From Worries to Help - SOYOGI', short:'From Worries to Help', tagline:'Ungkapkan kekhawatiran Anda dengan kata-kata, lalu melangkah lebih dekat ke bantuan.' },
  nav: { home:'Pilih', names:'Panduan nama', madoguchi:'Ke mana bertanya', learn:'Baik untuk diketahui', set:'Pengaturan' },
  langName: {
    ja: 'bahasa Jepang',
    en: 'bahasa Inggris',
    fr: 'bahasa Prancis',
    de: 'bahasa Jerman',
    dech: 'bahasa Jerman (Swiss)',
    es: 'bahasa Spanyol (Spanyol)',
    esmx: 'bahasa Spanyol (Meksiko)',
    escl: 'bahasa Spanyol (Cile)',
    esar: 'bahasa Spanyol (Argentina)',
    esuy: 'bahasa Spanyol (Uruguay)',
    esco: 'bahasa Spanyol (Kolombia)',
    nl: 'bahasa Belanda',
    ko: 'bahasa Korea',
    zh: 'bahasa Mandarin (Taiwan)',
    zhhk: 'bahasa Mandarin (Hong Kong)',
    it: 'bahasa Italia',
    sv: 'bahasa Swedia',
    pt: 'bahasa Portugis (Brasil)',
    ptpt: 'bahasa Portugis (Portugal)',
    ar: 'bahasa Arab',
    hi: 'bahasa Hindi',
    th: 'bahasa Thai',
    pl: 'bahasa Polandia',
    fil: 'bahasa Filipino',
    tr: 'bahasa Turki',
    idn: 'Bahasa Indonesia'
  },
  common: {
    ok: 'OK',
    cancel: 'Batal',
    save: 'Simpan',
    del: 'Hapus',
    back: 'Kembali',
    close: 'Tutup',
    yes: 'Ya',
    no: 'Tidak',
    add: 'Tambah',
    edit: 'Ubah',
    next: 'Berikutnya',
    prev: 'Sebelumnya',
    done: 'Selesai',
    saved: 'Tersimpan ✓',
    saveFail: 'Tidak dapat menyimpan',
    storageFull: 'Penyimpanan penuh, tidak dapat menyimpan',
    deleted: 'Terhapus',
    delConfirm: 'Yakin ingin menghapus ini?',
    empty: 'Belum ada apa pun di sini',
    optional: 'Anda tidak harus mengisi semuanya.',
    today: 'Hari ini',
    photo: {
      camera: 'Ambil foto',
      roll: 'Pilih dari foto',
      cropTitle: 'Pangkas foto',
      cropHint: 'Geser dengan jari atau gunakan tanda panah, lalu ubah ukuran dengan penggeser.',
      zoom: 'Ukuran',
      panUp: 'Atas',
      panDown: 'Bawah',
      panLeft: 'Kiri',
      panRight: 'Kanan',
      make: 'Gunakan ini',
      fail: 'Tidak dapat memuat foto'
    }
  },
  set: {
    hNormal: 'Pengaturan sehari-hari',
    hBackup: 'Berganti ponsel (cadangan)',
    fs: 'Ukuran huruf',
    fsSizes: [
      'Biasa',
      'Besar',
      'Sangat besar'
    ],
    lang: 'ことば / Language',
    theme: 'Tema',
    themes: [
      'Hijau',
      'Biru muda',
      'Putih',
      'Hitam'
    ],
    bgm: 'Musik',
    bgms: [
      'Tidak ada',
      'Nada hijau',
      'Nada biru'
    ],
    sound: 'Suara ketukan',
    on: 'AKTIF',
    off: 'MATI',
    country: 'Negara atau wilayah',
    countryPick: 'Silakan pilih',
    bkHint: 'Saat berpindah ke ponsel baru, ketuk "Ekspor" untuk menyimpan berkas, lalu ketuk "Impor" di ponsel baru. Berkas ini hanya berisi pengaturan Anda, seperti negara, bahasa, dan ukuran huruf. Jawaban dan tulisan Anda tidak ada di dalamnya.',
    bkExport: 'Ekspor',
    bkImport: 'Impor',
    exported: 'Terekspor ✓',
    imported: 'Terimpor ✓',
    importFail: 'Tidak dapat mengimpor',
    note: 'Jawaban dan tulisan Anda tidak disimpan (hilang saat Anda menutup aplikasi atau kembali ke layar utama). Yang disimpan hanya pengaturan. Tidak ada yang dikirim ke mana pun.',
    privacy: 'Kebijakan privasi',
    credit: 'Dibuat oleh SOYOGI (kelompok relawan nirlaba yang berbasis di Jepang)'
  },
  guide: {
    title: 'Cara menggunakan',
    step: '{n} / {m}',
    start: 'Mengerti',
    again: 'Tampilkan lagi',
    countryNote: 'Aplikasi menampilkan layanan telepon dan informasi dari halaman publik untuk negara atau wilayah yang Anda pilih. Anda dapat mengubahnya nanti di Pengaturan.',
    countryNeed: 'Silakan pilih negara atau wilayah terlebih dahulu',
    urgent: 'Saya sedang kesulitan sekarang',
    heads: [
      'Apa yang dilakukan aplikasi ini',
      'Ini bukan diagnosis',
      'Jawaban Anda tidak disimpan',
      'Jika terasa sangat berat dan Anda ingin menghilang'
    ],
    bodies: [
      'Ungkapkan kekhawatiran Anda dengan kata-kata, lalu lihat ke mana Anda dapat meminta bantuan dan nama-nama yang dapat dilihat tenaga kesehatan saat Anda meminta bantuan.\nDi layar utama, pilih yang paling dekat dengan kekhawatiran Anda. Pertanyaan lalu muncul satu per satu.',
      'Melihat sebuah nama di sini tidak berarti Anda sudah "didiagnosis".\nMeski belum tahu nama penyakitnya, Anda dapat meminta bantuan untuk kekhawatiran Anda apa adanya.',
      'Jawaban Anda tidak dikirim ke mana pun, dan tidak disimpan di perangkat ini (hilang saat Anda menutup aplikasi atau kembali ke layar utama).\nYang disimpan hanya pengaturan seperti bahasa dan ukuran huruf.',
      'Dari tombol di bagian paling atas layar utama, Anda dapat melihat layanan telepon yang buka 24 jam.'
    ]
  },
  screen: {
    ui: {
      src: '{org} "{title}" {url} (dilihat {date})',
      edited: ', disesuaikan oleh SOYOGI',
      editedTr: ', disesuaikan dan diterjemahkan oleh SOYOGI',
      ref: ', ditulis SOYOGI dengan kata-kata sendiri berdasarkan halaman ini',
      quoted: ', dikutip dalam terjemahan oleh SOYOGI',
      quotedSame: ', dikutip',
      upd: ' (halaman diperbarui {upd})',
      updNone: ' (tidak ada tanggal pembaruan di halaman)',
      copy: 'Salin',
      copied: 'Tersalin',
      copyFail: 'Tidak dapat menyalin',
      close: 'Tutup',
      call: 'Telepon {tel}',
      text: 'Kirim pesan ke {tel}',
      checked: 'Dilihat pada {date}. Nomor dan jam dapat berubah.',
      checkedOld: 'Sudah lebih dari 3 bulan sejak hal ini dilihat. Silakan periksa nomornya di halaman sumbernya.',
      soon: 'Segera hadir',
      crisisBtn: 'Terasa sangat berat, saya ingin menghilang',
      crisisHead: 'Jika Anda sedang kesulitan sekarang',
      countryHead: 'Layanan telepon: {country}'
    },
    home: {
      title: 'Pilih',
      lead: 'Pilih yang paling dekat dengan hal yang sedang mengganggu Anda sekarang.',
      other: 'Meski kekhawatiran Anda tidak cocok dengan salah satunya, Anda tetap dapat meminta bantuan apa adanya.',
      labels: {
        mood: 'Murung, tidak bertenaga',
        anxiety: 'Kekhawatiran atau ketegangan yang kuat',
        repeat: 'Sulit berhenti memeriksa atau mengulang',
        after: 'Masih terpengaruh setelah pengalaman yang berat',
        sleep: 'Sulit tidur',
        eating: 'Kesulitan makan',
        habit: 'Sulit berhenti minum, berjudi, atau bermain gim',
        attention: 'Sulit memusatkan perhatian atau menyusun rencana',
        social: 'Kesulitan dalam pergaulan, rutinitas, atau indra',
        reading: 'Kesulitan membaca, menulis, atau berhitung',
        wave: 'Suasana hati naik turun dengan besar'
      }
    },
    flow: {
      step: '{n} / {m}',
      close: 'Tutup',
      back: 'Kembali',
      next: 'Berikutnya',
      ownPh: 'Tulis dengan kata-kata Anda sendiri (satu baris, boleh dikosongkan)',
      linePh: 'Satu baris (boleh dikosongkan)',
      optional: 'Anda tidak harus menulis apa pun.',
      qScenes: 'Pilih yang sering terjadi (boleh lebih dari satu)',
      qRecent: 'Kapan hal itu terjadi baru-baru ini?',
      qRecentNo: 'Kapan hal itu tidak terjadi?',
      qSince: 'Sejak kapan?',
      since: {
        w2: 'Satu sampai dua minggu terakhir',
        m1: 'Sekitar sebulan',
        m6: 'Sekitar setengah tahun',
        y1: 'Lebih dari setahun',
        small: 'Sejak saya kecil',
        school: 'Sudah ada juga saat saya sekolah',
        unknown: 'Saya tidak yakin'
      },
      qSpread: 'Di mana hal itu terjadi?',
      spread: { one:'Hanya di satu jenis tempat', many:'Di banyak tempat (rumah, sekolah atau tempat kerja, di luar)', unknown:'Saya tidak yakin' },
      qDegree: 'Seberapa besar hal itu mengganggu Anda?',
      degree: { bit:'Sedikit', much:'Cukup banyak', very:'Sangat banyak (keseharian tidak berjalan)', effort:'Saya nyaris bertahan dengan usaha yang besar' },
      qAsks: 'Adakah yang ingin Anda minta dari orang yang Anda ajak bicara? (boleh lebih dari satu)',
      qOthers: 'Apakah orang di sekitar Anda pernah mengatakan Anda tampak berbeda dari biasanya, atau tampak sedang kesulitan?',
      others: { yes:'Ya', no:'Tidak', unknown:'Saya tidak yakin' },
      gone: 'Silakan pilih lagi kekhawatiran Anda di layar utama.',
      toHome: 'Ke layar utama'
    },
    result: {
      r1Head: 'Kekhawatiran saya',
      card: {
        trouble: 'Yang sulit bagi saya',
        recent: 'Saat terakhir hal itu terjadi',
        recentNo: 'Saat hal itu tidak terjadi',
        since: 'Sejak kapan',
        spread: 'Di mana hal itu terjadi',
        degree: 'Seberapa besar pengaruhnya pada saya',
        others: 'Yang dikatakan orang di sekitar saya',
        asks: 'Yang saya harapkan'
      },
      cardSince: {
        w2: 'Satu sampai dua minggu terakhir',
        m1: 'Sekitar sebulan',
        m6: 'Sekitar setengah tahun',
        y1: 'Lebih dari setahun',
        small: 'Sejak saya kecil',
        school: 'Sudah ada juga saat saya sekolah',
        unknown: 'Tidak yakin'
      },
      cardSpread: { one:'Hanya di satu jenis keadaan', many:'Di banyak keadaan (rumah, sekolah atau tempat kerja, di luar)', unknown:'Tidak yakin' },
      cardDegree: { bit:'Sedikit', much:'Cukup banyak', very:'Sangat banyak (keseharian tidak berjalan)', effort:'Nyaris bertahan dengan usaha yang besar' },
      cardOthers: { yes:'Orang pernah mengatakan saya tampak berbeda dari biasanya atau tampak sedang kesulitan', no:'Tidak ada yang mengatakannya', unknown:'Tidak yakin' },
      empty: 'Belum ada yang dipilih.',
      copy: 'Salin',
      show: 'Tampilkan besar',
      read: 'Bacakan',
      readStop: 'Berhenti',
      copied: 'Tersalin. Setelah Anda menempelkannya ke aplikasi lain, Anda dapat menghapusnya.',
      noName: 'Meski belum tahu nama penyakitnya, Anda dapat membagikan kekhawatiran Anda seperti ini.',
      mainLang: 'Tampilkan dalam {lang}',
      backLang: 'Kembali ke bahasa saya',
      junbi: 'Bersiap untuk kunjungan dengan "Before the Visit" (catatan kekhawatiran Anda, garis waktu, catatan lama)',
      back: 'Kembali',
      next: 'Berikutnya',
      prev: 'Sebelumnya',
      home: 'Ke layar utama',
      r2Head: 'Ke mana bertanya',
      meyasuHead: 'Panduan untuk meminta bantuan, dari halaman lembaga publik',
      generalHead: 'Dari halaman lembaga publik',
      yourAns: 'Jawaban yang Anda pilih',
      ansSince: 'Sejak kapan: {v}',
      ansDegree: 'Seberapa besar mengganggu Anda: {v}',
      notChosen: 'Tidak dipilih',
      same: 'Jika Anda merasa hal ini dekat dengan panduan tersebut, pertimbangkan untuk meminta bantuan. Meski Anda tidak yakin, Anda dapat bertanya jika sedang kesulitan.',
      winHead: 'Tempat bertanya',
      toNames: 'Lihat daftar nama',
      r3Head: 'Nama-nama yang dapat dilihat saat Anda meminta bantuan',
      toLearn: 'Baca: “{h}”',
      toLearnNote: 'Ada juga contoh cara meminta orang lain bersikap baik kepada Anda.'
    },
    names: {
      title: 'Panduan nama',
      lead: 'Pilih satu kelompok kekhawatiran untuk melihat daftar nama yang dapat dilihat saat Anda meminta bantuan. Anda dapat melihatnya tanpa menjawab pertanyaan apa pun.',
      back: 'Kembali ke kelompok',
      pre: 'Ini adalah nama-nama yang dapat dilihat dokter atau tenaga kesehatan lain di tempat Anda meminta bantuan. Kekhawatiran yang sama dapat memiliki banyak penyebab berbeda. Daftar ini tidak berarti Anda sudah "didiagnosis". Setelah meminta bantuan pun, Anda mungkin tidak diberi nama apa pun.',
      howLead: 'Tentang bagaimana nama diberikan, sebuah halaman publik menyebutkan:',
      notHere: 'Bisa juga nama yang tidak ada dalam daftar ini.',
      noDoubt: 'Mohon jangan gunakan daftar ini untuk meragukan orang di sekitar Anda.'
    },
    madoguchi: { title:'Ke mana bertanya', nowHead:'Jika Anda sedang kesulitan sekarang (24 jam)', textHead:'Jika menelepon sulit, gunakan pesan', dayHead:'Bertanya di siang hari' },
    learn: { title:'Baik untuk diketahui', step:'{n} / {m}', prev:'Sebelumnya', next:'Berikutnya', srcHead:'Sumber', allSrcHead:'Semua sumber' }
  }
};

window.KOMARI_I18N = { ja: ja, en: en, fr: fr, de: de, dech: dech, es: es, esmx: esmx, escl: escl, esar: esar, esuy: esuy, esco: esco, nl: nl, ko: ko, zh: zh, zhhk: zhhk, it: it, sv: sv, pt: pt, ptpt: ptpt, ar: ar, hi: hi, th: th, pl: pl, fil: fil, tr: tr, idn: idn };
})();
