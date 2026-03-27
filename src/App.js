import "./App.css";

function App() {
  return (
    <div
      className="wrapper"
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        height: "100vh",
        fontSize: "2rem",
      }}
    >
      <div
        className="userlist"
        style={{ boxShadow: "0 0 10px grey", padding: "2rem", width: "300px" }}
      >
        <div className="display">as you are typing</div>
        <div className="form">
          <form action="">
            <input type="text" />
            <button>Add user</button>
          </form>
        </div>
        <div className="list">
          <ul>
            <li>Brazesh</li>
          </ul>
        </div>
      </div>
    </div>
  );
}

export default App;
