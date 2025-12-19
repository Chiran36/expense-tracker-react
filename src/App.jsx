import { Children, useState } from "react";

function App() {
  const [data, setData] = useState([]);
  return (
    <>
      <div className="container mx-auto mt-10 bg-green-50 p-5 rounded-lg shadow-lg">
        <header>
          <h1 className="font-bold text-4xl text-center">Expense Tracker</h1>
        </header>
        <main>
          <YourBalance data={data} />

          <section className="income-expense flex justify-between w-[60%] m-auto">
            <MoneyDisplay sign={"+"} children={Children} data={data}>Income</MoneyDisplay>
            <MoneyDisplay sign={"-"} children={Children} data={data}>Expense</MoneyDisplay>

          </section>
          <section className=" inputDisplay  w-[60%] mx-auto my-2 rounded-lg shadow-lg">
            <InputDisplay setData={setData} />
          </section>
          <section className=" historyDisplay  w-[60%] mx-auto my-2 rounded-lg shadow-lg px-2">
            <HistoryDisplay data={data} />
          </section>
        </main>
      </div>
    </>
  )

}

export default App;

function YourBalance({ data }) {

  function totalBalance() {
    let total = 0
    for (let i of data) {
      total += Number(i.amount);
    }
    return total;
  }


  return (
    <>
      <section className="myBalance text-center font-extrabold text-[1.6rem] w-[60%] my-2 rounded-lg mx-auto">
        <article>
          <p>Your Balance:</p>
          <p>${totalBalance()}</p>
        </article>
      </section>
    </>
  )
}


function MoneyDisplay({ sign, children, data }) {
  let amount = 0;

  if (sign == "-") {

    for (let i of data) {
      if (Number(i.amount) < 0) {
        amount += Number(i.amount);
      }
    }

  }
  else {
    for (let i of data) {
      if (Number(i.amount) > 0) {
        amount += Number(i.amount);
      }
    }
  }

  return (
    <>
      <div className="moneydiv mx-1 w-[50%] pb-4 font-extrabold text-2xl">
        <article>
          <p className="">{children}</p>
          <p className={`${sign=="+"?"text-green-500":"text-red-600"}`}>{sign}${Math.abs(amount)}</p>
        </article>
      </div>
    </>
  )
}

function InputDisplay({ setData }) {

  const [source, setSource] = useState("");
  const [amount, setAmount] = useState("");



  function handleSource(event) {
    setSource(() => event.target.value)
  }
  function handleAmount(event) {
    setAmount(() => event.target.value)
  }
  function handleClick(event) {
    event.preventDefault();
    setData(data => ([...data, { id: Date.now(), sourceName: source, amount: amount }]));
  }
  return (
    <>
      <form action="" className="p-2">
        <fieldset className="flex flex-col">

          <input type="text" id="name" placeholder="Enter text..." value={source} onChange={handleSource} />
          <input type="number" id="moneyAmount" placeholder="Enter Amount...(negative -expense)" value={amount} onChange={handleAmount} />
        </fieldset>
        <div className="text-right ">

          <button id="transctionButton" className="rounded-lg" onClick={handleClick}>Add Transction</button>
        </div>
      </form>
    </>
  )
}

function HistoryDisplay({ data }) {
  return (
    <>
      <h2>History</h2>
      <ul>
        {data.map((task) => <ListData task={task} />)}
      </ul>
    </>
  )
}

function ListData({ task }) {
  return <li className="flex justify-between"><span>{task.sourceName}</span><span className={task.amount<0?"text-red-500":"text-green-500"}>{task.amount<0?`-$${Math.abs(task.amount)}`:`+$${task.amount}`}</span></li>
}