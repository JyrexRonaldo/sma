import { useState } from "react";

function App() {
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [email, setEmail] = useState("");

  function handleNameInput(e: React.ChangeEvent<HTMLInputElement>) {
    setName(e.target.value);
  }
  function handleAgeInput(e: React.ChangeEvent<HTMLInputElement>) {
    setAge(e.target.value);
  }
  function handleEmailInput(e: React.ChangeEvent<HTMLInputElement>) {
    setEmail(e.target.value);
  }

  function handleSendData() {}

  return (
    <>
      <div>
        <label htmlFor="name">Name</label>
        <input
          onChange={handleNameInput}
          value={name}
          type="text"
          name="name"
          id="name"
        />
      </div>
      <div>
        <label htmlFor="age">Age</label>
        <input
          onChange={handleAgeInput}
          value={age}
          type="text"
          name="age"
          id="age"
        />
      </div>
      <div>
        <label htmlFor="email">Email</label>
        <input
          onChange={handleEmailInput}
          value={email}
          type="text"
          name="email"
          id="email"
        />
      </div>
      <div>
        <button
          className="bg-gray-300 px-5 py-2 rounded-2xl"
          onClick={handleSendData}
        >
          Send to backend
        </button>
      </div>
    </>
  );
}

export default App;
