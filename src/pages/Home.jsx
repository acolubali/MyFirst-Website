import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

export default function Home() {
  const [posts, setPosts] = useState([]);
  const [isLoggedIn, setIsLoggedIn] = useState(
    () => !!localStorage.getItem("token"),
  );

  useEffect(() => {
    axios
      .get("https://jsonplaceholder.typicode.com/posts")
      .then((response) => setPosts(response.data.slice(0, 5)))
      .catch((error) => console.error("Error fetching posts:", error));
  }, []);

  // Verificar se usuário está logado - removido pois agora inicializado no useState

  const handleClearStorage = () => {
    localStorage.removeItem("token");
    setIsLoggedIn(false);
    alert("Sessão limpa! Faça login novamente.");
  };

  return (
    <div
      style={{
        padding: "20px",
        maxWidth: "800px",
        margin: "0 auto",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <h1>🏠 Página Inicial</h1>
      <p>Bem-vindo à aplicação! Aqui Tu podes ver alguns posts.</p>

      <div
        style={{
          margin: "20px 0",
          padding: "15px",
          border: "1px solid #ccc",
          borderRadius: "5px",
          backgroundColor: "#f9f9f9",
        }}
      >
        <h3>📍 Navegação:</h3>

        {!isLoggedIn ? (
          <div>
            <p>
              <strong>Status:</strong> ❌ Não logado
            </p>
            <button
              style={{
                margin: "5px",
                padding: "10px 20px",
                backgroundColor: "#007bff",
                color: "white",
                border: "none",
                borderRadius: "3px",
                cursor: "pointer",
              }}
            >
              <Link
                to="/login"
                style={{ color: "white", textDecoration: "none" }}
              >
                🔐 Fazer Login
              </Link>
            </button>
          </div>
        ) : (
          <div>
            <p>
              <strong>Status:</strong> ✅ Logado
            </p>
            <button
              style={{
                margin: "5px",
                padding: "10px 20px",
                backgroundColor: "#28a745",
                color: "white",
                border: "none",
                borderRadius: "3px",
                cursor: "pointer",
              }}
            >
              <Link
                to="/dashboard"
                style={{ color: "white", textDecoration: "none" }}
              >
                📊 Acessar Dashboard
              </Link>
            </button>
            <button
              onClick={handleClearStorage}
              style={{
                margin: "5px",
                padding: "10px 20px",
                backgroundColor: "#dc3545",
                color: "white",
                border: "none",
                borderRadius: "3px",
                cursor: "pointer",
              }}
            >
              🚪 Limpar Sessão
            </button>
          </div>
        )}
      </div>

      <h2>📄 Posts Recentes:</h2>
      <ul style={{ listStyle: "none", padding: 0 }}>
        {posts.map((post) => (
          <li
            key={post.id}
            style={{
              margin: "10px 0",
              padding: "10px",
              border: "1px solid #eee",
              borderRadius: "3px",
            }}
          >
            <strong>{post.title}</strong>
          </li>
        ))}
      </ul>
    </div>
  );
}
