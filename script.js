let userChoices = [];

function answer(choice) {
  userChoices.push(choice);
  
  if (userChoices.length === 1) {
    document.getElementById('q1').classList.remove('active');
    document.getElementById('q2').classList.add('active');
  } else if (userChoices.length === 2) {
    document.getElementById('q2').classList.remove('active');
    showResult();
  }
}

function showResult() {
  const q1 = userChoices[0];
  const q2 = userChoices[1];
  
  let lang = "";
  let job = "";
  let desc = "";
  let step1 = ["HTML / CSS の基礎", "まずはWebページの文字や色を変える練習から！"];
  let step2 = ["Java / Python など基本の学習", "プログラムでデータを扱うロジックを学ぼう！"];
  let step3 = ["データベース（SQL）連携アプリ制作", "データを保存できるWebアプリを作ってプロの仲間入り！"];

  if (q1 === 'system' || (q1 === 'web' && q2 === 'backend')) {
    lang = "Java & SQL（データベース）";
    job = "バックエンドエンジニア / システムエンジニア";
    desc = "大企業のシステムや大規模なWebサービスで最もよく使われているプログラミング言語です。セキュリティが高く、Javaができるエンジニアは世の中で大人気です！";
    step1 = ["HTML/CSS と Javaの基礎", "基本の文法と、画面から入力されたデータの受け取り方を学ぼう。"];
    step2 = ["SQLとデータベースの連動", "Database（MySQL等）とJavaを接続してデータを保存・検索できるようにしよう。"];
    step3 = ["オリジナルのWebサービス制作", "会員登録機能や検索機能がついた本物のWebアプリを完成させよう！"];
  } else if (q1 === 'game') {
    lang = "C# (Unity)";
    job = "ゲームプログラマー / ゲームクリエイター";
    desc = "「Unity」という世界中で使われているゲーム作成ツールと組み合わせて使います。2Dアクションゲームから3Dの本格ゲームまで何でも作れます！";
    step1 = ["Unityの基本操作とC#の基礎", "画面上にキャラを配置して、キーボードで動かすプログラムを書こう。"];
    step2 = ["ゲームの仕組みづくり", "敵の出現、HP計算、スコア保存などのシステムを作ろう。"];
    step3 = ["1本のゲームを完成させて配信", "効果音やBGMもつけて、友達に遊んでもらえるゲームを1つ仕上げよう！"];
  } else if (q1 === 'ai') {
    lang = "Python";
    job = "AIエンジニア / データサイエンティスト";
    desc = "初心者でも読みやすいシンプルな文法が特徴です。AI（人工知能）の開発や、データの自動集計・分析などで世界一使われています。";
    step1 = ["Pythonの基礎文法", "文字を表示したり簡単な計算を自動化するコードから始めよう。"];
    step2 = ["データ処理・AIライブラリの利用", "画像認識や自動返答のAIプログラムを動かしてみよう。"];
    step3 = ["AI搭載アプリの作成", "WebサイトとAIを繋ぎあわせて、便利なツールを作成しよう！"];
  } else {
    lang = "HTML / CSS / JavaScript";
    job = "Webデザイナー / フロントエンドエンジニア";
    desc = "スマホやPCで見るすべてのWebサイトで使われている言語です。自分が書いたコードがすぐに画面に反映されるので、作っていて一番楽しい言語です！";
    step1 = ["HTML/CSSで画面のデザイン", "ボタンを設置したり、レイアウトをキレイに整える技術を磨こう。"];
    step2 = ["JavaScriptで動く仕組み作り", "ボタンを押したらポップアップが出るようなアニメーションを付けよう。"];
    step3 = ["ミニアプリ・ポートフォリオ作成", "診断アプリやToDoリストなど、動くWebアプリを自作しよう！"];
  }

  // 画面にセット
  document.getElementById('res-lang').innerText = lang;
  document.getElementById('res-job').innerText = "目指せる職業：" + job;
  document.getElementById('res-desc').innerText = desc;

  document.getElementById('step1-title').innerText = step1[0];
  document.getElementById('step1-desc').innerText = step1[1];
  document.getElementById('step2-title').innerText = step2[0];
  document.getElementById('step2-desc').innerText = step2[1];
  document.getElementById('step3-title').innerText = step3[0];
  document.getElementById('step3-desc').innerText = step3[1];

  document.getElementById('result').classList.add('active');
}

function reset() {
  userChoices = [];
  document.getElementById('result').classList.remove('active');
  document.getElementById('q1').classList.add('active');
}