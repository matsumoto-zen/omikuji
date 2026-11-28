'use strict';

// HTMLの要素を取得
const userNameInput = document.getElementById('user-name');
const omikujiButton = document.getElementById('omikuji');
const resultDivision = document.getElementById('result-area');
const tweetDivision = document.getElementById('tweet-area');
const drawCountDivision = document.getElementById('draw-count');

// おみくじを引いた回数
let drawCount = 0;

// おみくじの結果とメッセージ
const fortunes = [
  {
    name: '大吉',
    message: '今日は何をしてもうまくいきそう！積極的に行動しましょう。'
  },
  {
    name: '中吉',
    message: '安定した一日になりそうです。落ち着いて過ごしましょう。'
  },
  {
    name: '小吉',
    message: '小さな幸せが見つかる一日になりそうです。'
  },
  {
    name: '末吉',
    message: '焦らずに行動すれば、良い結果につながりそうです。'
  },
  {
    name: '凶',
    message: '今日は慎重に行動しましょう。無理は禁物です。'
  },
  {
    name: '大凶',
    message: '今日はゆっくり休むことを大切にしましょう。'
  }
];

// 結果ごとの文字色
const colors = {
  '大吉': 'text-danger',
  '中吉': 'text-primary',
  '小吉': 'text-success',
  '末吉': 'text-secondary',
  '凶': 'text-dark',
  '大凶': 'text-purple'
};

// おみくじボタンをクリックしたときの処理
omikujiButton.addEventListener(
  'click',
  () => {

    // 入力された名前を取得
    const userName = userNameInput.value.trim();

    // 名前が空の場合は処理を終了
    if (userName.length === 0) {
      alert('名前を入力してください。');
      return;
    }

    // おみくじを引いた回数を増やす
    drawCount++;

    // 回数を画面に表示
    drawCountDivision.innerText =
      'おみくじを引いた回数：' + drawCount + '回';

    // おみくじの結果をランダムに決定
    const index = Math.floor(Math.random() * fortunes.length);
    const fortune = fortunes[index];

    // 結果の文章を作成
    const result =
      '今日の' + userName + 'さんの運勢は、' +
      fortune.name + 'です。';

    // 結果表示エリアを空にする
    resultDivision.innerText = '';

    // headerDivision の作成
    const headerDivision = document.createElement('div');
    headerDivision.setAttribute(
      'class',
      'card-header text-bg-primary'
    );
    headerDivision.innerText = 'おみくじの結果';

    // bodyDivision の作成
    const bodyDivision = document.createElement('div');
    bodyDivision.setAttribute('class', 'card-body');

    // 結果を表示するp要素を作成
    const paragraph = document.createElement('p');

    paragraph.setAttribute(
      'class',
      'card-text fs-3 fw-bold ' + colors[fortune.name]
    );

    paragraph.innerText = result;

    bodyDivision.appendChild(paragraph);

    // 運勢メッセージを表示するp要素を作成
    const messageParagraph = document.createElement('p');

    messageParagraph.setAttribute('class', 'card-text');
    messageParagraph.innerText = fortune.message;

    bodyDivision.appendChild(messageParagraph);

    // resultDivision にBootstrapのカードを適用
    resultDivision.setAttribute('class', 'card');

    // headerDivision と bodyDivision を追加
    resultDivision.appendChild(headerDivision);
    resultDivision.appendChild(bodyDivision);

    // Xの投稿エリアを空にする
    tweetDivision.innerText = '';

    // Xの投稿リンクを作成
    const anchor = document.createElement('a');

    // 投稿する文章を作成
    const tweetText =
      result + '\n' +
      fortune.message + '\n' +
      '#今日のおみくじ';

    // Xの投稿画面のURLを作成
    const hrefValue =
      'https://twitter.com/intent/tweet?text=' +
      encodeURIComponent(tweetText);

    anchor.setAttribute('href', hrefValue);
    anchor.setAttribute('target', '_blank');
    anchor.setAttribute('rel', 'noopener noreferrer');
    anchor.setAttribute('class', 'btn btn-info text-white');

    anchor.innerText = 'Xで結果をポストする';

    tweetDivision.appendChild(anchor);

  }
);

// Enterキーを押したときもおみくじを引けるようにする
userNameInput.addEventListener(
  'keydown',
  (event) => {
    if (event.key === 'Enter') {
      omikujiButton.dispatchEvent(new Event('click'));
    }
  }
);
