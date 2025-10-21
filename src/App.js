import './App.css';
import Button from './components/Button';
import Header from './components/Header';
import Hero from './components/Hero';
import Promo from './components/Promo';
import Card from './card';
import Employee from './employee';


let employees = [
  {
    id: 1,
    name: "Антон",
    surname: "Антонов",
    position: "Директор",
    salary: "100 миллионов рублей",
    img: "employee1.jpg",
  },
  {
    id: 2,
    name: "Никита",
    surname: "Никитов",
    position: "Продавец",
    salary: "50 миллионов рублей",
    img: "employee2.jpg",
  },
  {
    id: 3,
    name: "Андрей",
    surname: "Андреев",
    position: "Уборщик",
    salary: "40 миллионов рублей",
    img: "employee3.jpg",
  },
];

function App() {

  return (
    <div className="App2">
      {employees.map(employee => (
        <Employee key={employee.id} name={employee.name} surname={employee.surname} position={employee.position} salary={employee.salary} img={employee.img} />
      ))}
    </div>
  ); 
}

export default App;
