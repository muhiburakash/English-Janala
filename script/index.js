const createElement = (arr) => {
  const htmlElement = arr.map(ele => `<span class="btn">${ele}</span>`);
  return (htmlElement.join(" "))
}

function pronounceWord(word) {
  const utterance = new SpeechSynthesisUtterance(word);
  utterance.lang = "en-EN"; // English
  window.speechSynthesis.speak(utterance);
}

const manageSpinar = (status) => {
  if (status == true) {
    document.getElementById('spinar').classList.remove('hidden');
    document.getElementById('word-continar').classList.add('hidden');
  } else {
    document.getElementById('word-continar').classList.remove('hidden');
    document.getElementById('spinar').classList.add('hidden');
  }
}


const loadLessions = () => {
  fetch('https://openapi.programming-hero.com/api/levels/all')
    .then(res => res.json())
    .then(json => displayLession(json.data))
}

const removeActive = () => {
  const lessionBtn = document.querySelectorAll(".lession-button");
  lessionBtn.forEach((btn) => btn.classList.remove("active"));
}


const loadLevelWord = (id) => {
  manageSpinar(true);
  const url = `https://openapi.programming-hero.com/api/level/${id}`
  console.log(url)
  fetch(url)
    .then(res => res.json())
    .then(word => {
      removeActive();
      const clickBtn = document.getElementById(`lession-button-${id}`);
      clickBtn.classList.add("active");
      displaylevelword(word.data);
    })
}
const loadWordDetails = async (id) => {
  const url = (`https://openapi.programming-hero.com/api/word/${id}`)
  const res = await fetch(url);
  const details = await res.json();
  displayWordDetails(details.data)
}


const displayWordDetails = (word) => {
  console.log(word)
  const detailsBox = document.getElementById('details-continar');
  detailsBox.innerHTML = `<div>
          <h2 class="font-bold text-2xl">${word.word} (<i class="fa-solid fa-microphone-lines"></i> :${word.pronunciation})</h2>
        </div>
        <div class="space-y-1">
          <p class="font-medium text-xl">Meaning</p>
          <p class="bangla-font font-medium text-xl">${word.meaning}</p>
        </div>
        <div class="space-y-1">
          <p class="font-medium text-xl">Example</p>
          <p class="text-lg">${word.sentence}</p>
        </div>
        <div class="space-y-1">
          <p class="font-medium text-xl bangla-font">সমার্থক শব্দ গুলো</p>
          <div class=" ">
          ${createElement(word.synonyms)}
          </div>
        </div>`
  document.getElementById('word_modal').showModal()
}


const displaylevelword = (words) => {
  const wordContinar = document.getElementById('word-continar')
  wordContinar.innerHTML = ''
  if (words.length == 0) {
    wordContinar.innerHTML = `
<div class="col-span-3 text-center space-y-5">
        <img src="./assets/alert-error.png" alt="" class="mx-auto">
        <h3 class="bangla-font text-xl font-normal text-[#79716B]">এই Lesson এ এখনো কোন Vocabulary যুক্ত করা হয়নি।</h3>
        <h3 class="bangla-font text-4xl font-semibold text-[#292524]">নেক্সট Lesson এ যান</h3>
      </div>`
  }
  words.forEach(word => {
    console.log(word)
    const card = document.createElement('div');
    card.innerHTML = `
<div class="bg-white p-10 rounded-xl space-y-2 shadow-md text-center">
        <h3 class="text-2xl font-bold">${word.word}</h3>
        <p>Meaning /Pronounciation</p>
        <p>${word.meaning ? word.meaning : 'অথ পাওয়া যায় নি।'} / ${word.pronunciation ? word.pronunciation : 'pronunciation পাওয়া যায় নি।'}</p>
        <div class="flex justify-between items-center">
          <button onclick="loadWordDetails(${word.id})" class="btn btn-outline rounded-full h-10 w-10"><i class="fa-solid fa-circle-question"></i></button>
          <button onclick="pronounceWord('${word.word}')" class="btn btn-outline rounded-full h-10 w-10"><i class="fa-solid fa-volume-high"></i></button>
        </div>
      </div>
`
    wordContinar.append(card)
  });
  manageSpinar(false);
  return;
}
const displayLession = (lessions) => {
  console.log(lessions);
  const levelContinar = document.getElementById('level-continar');
  levelContinar.innerText = '';
  for (let lession of lessions) {
    console.log(lession)
    const btnDiv = document.createElement('div');
    btnDiv.innerHTML = `<button id="lession-button-${lession.level_no}" onclick="loadLevelWord(${lession.level_no})" class="btn text-[#422AD5] lession-button hover:bg-blue-700 hover:text-white"><i class="fa-solid fa-book-open"></i>Lession - ${lession.level_no}</button>
    `
    levelContinar.appendChild(btnDiv)
  }
}

loadLessions()

document.getElementById('search-btn').addEventListener('click', () => {
  removeActive()
  const input = document.getElementById('search-input');
  const serachValue = input.value.trim().toLowerCase();
  console.log(serachValue);
  fetch('https://openapi.programming-hero.com/api/words/all')
    .then((res) => res.json())
    .then((data) => {
      const allWords = data.data;
      console.log(allWords);
      const filterWord = allWords.filter((word) => (word.word.toLowerCase()).includes(serachValue));
      displaylevelword(filterWord)
    })
  displaylevelword(filterWord)


})