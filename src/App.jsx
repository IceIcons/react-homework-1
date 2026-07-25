import './App.css'
const fruits = [
  "Apple",
  "Banana",
  "Orange",
  "Kiwi",
  "Mango"
]
const products = [
  {
    id: 1,
    name: `Laptop`,
    price: 700,
  },
  {
    id: 2,
    name: `Keyboard`,
    price: 100,
  },
  {
    id: 3,
    name: `Mouse`,
    price: 40,
  },
  {
    id: 4,
    name: `HeadPhone`,
    price: 30,
  },
  {
    id: 5,
    name: `Gaming Chair`,
    price: 50,
  }
]
const students = [
  {
    name: `John`,
    score: 89,
  },
  {
    name: `Gojo`,
    score: 34,
  },
  {
    name: `Sukuna`,
    score: 80,
  },
  {
    name: `Yuji`,
    score: 79,
  }
]
const movies = [
  {
    id: 1,
    title: "The Shawshank Redemption",
    year: 1994
  },
  {
    id: 2,
    title: "The Dark Knight",
    year: 2008
  },
  {
    id: 3,
    title: "Inception",
    year: 2010
  },
  {
    id: 4,
    title: "Interstellar",
    year: 2014
  },
  {
    id: 5,
    title: "Parasite",
    year: 2019
  }
];
const games = [
  {
    "name": "Minecraft",
    "platform": "PC",
    "completed": false
  },
  {
    "name": "The Witcher 3: Wild Hunt",
    "platform": "PC",
    "completed": true
  },
  {
    "name": "Grand Theft Auto V",
    "platform": "PlayStation 5",
    "completed": true
  },
  {
    "name": "Among Us",
    "platform": "Mobile",
    "completed": false
  },
  {
    "name": "God of War Ragnarök",
    "platform": "PlayStation 5",
    "completed": true
  }
]

function Greeting(props) {
  const { name, age } = props
  return (
    <div>
      <h1>Salom, {name}!</h1>
      <h2>Yoshingiz: {age}</h2>
    </div>
  )
}

function StudentCard(props) {
  const { fullname, group, score } = props
  return (
    <div>
      <h1>Ism: {fullname}</h1>
      <h3>Guruh: {group}</h3>
      <h2>Ball: {score}</h2>
    </div>
  )
}

function btnClick() {
  console.log(`Button bosildi!`);
}

function MovieCard(props) {
  const { title, year } = props
  return (
    <div>
      <h2>{title}</h2>
      <h3>{year}</h3>
    </div>
  )
}

function App() {
  return (
    <div className='container'>
      <div className='greeting-wrapper'>
        <Greeting name="Shohruz" age="15" />
        <Greeting name="Fayoz" age="13" />
        <Greeting name="Sardor" age="13" />
      </div>
      <div className='student_cards-wrapper'>
        <StudentCard fullname="Baxtiyorov Shohruz" group="reacter V0" score="0" />
        <StudentCard fullname="Kejin John" group="reacter V4" score="4" />
        <StudentCard fullname="Nevm Jack" group="Fronted N12" score="6" />
        <StudentCard fullname="Saturo Gojo" group="Backended n1" score="8" />
        <StudentCard fullname="Ryuhomen Sukuna" group="Fronted Idk" score="34" />
        <StudentCard fullname="Itadori Yuji" group="reacter N67235" score="?" />
      </div>
      <div className='click_btn-wrapper'>
        <button onClick={() => btnClick()}>Click Console</button>
      </div>
      <div className='fruits-wrapper'>
        {fruits.map((value) => {
          return <h2>{value}</h2>
        })}
      </div>
      <div className='product-list'>
        {products.map((value) => {
          return <h2>{value.name} - ${value.price}</h2>
        })}
      </div>
      <div className='students_res-wrapper'>
        {students.map((value) => {
          return <h2>{value.name} - {value.score} - {value.score >= 80 ? `Passed` : `Failed`}</h2>
        })}
      </div>
      <div className='movie_cards-wrapper'>
        {movies.map((value) => {
          return <MovieCard title={value.title} year={value.year} />
        })}
      </div>
      <div className='games-list'>
        {games.map((value) => {
          return (
            <div className={value.completed ? `completed-card` : `uncompleted-card`}>
              <h2>{value.name}</h2>
              <h4>{value.platform}</h4>
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default App
