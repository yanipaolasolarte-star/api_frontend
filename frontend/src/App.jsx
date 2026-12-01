import { useState, useEffect } from "react";

const API = "http://localhost:5000/api/v1/productos/";

function App() {
  const [productos, setProductos] = useState([]);
  const [form, setForm] = useState({ proCodigo: "", proNombre: "", proPrecio: "", proCategoria: "" });
  const [editandoId, setEditandoId] = useState(null);

  const cargar = async () => {
    try {
      const res = await fetch(API, { cache: "no-store" });
      const data = await res.json();
      const lista = Array.isArray(data) ? data : data.productos || data.data || [];
      setProductos(lista);
    } catch (error) {
      console.log("Error al cargar:", error);
    }
  };

  useEffect(() => {
  fetch(API)
    .then(res => res.json())
    .then(data => {
      const lista = Array.isArray(data) ? data : data.productos || data.data || [];
      setProductos(lista);
    });
}, []);

  const guardar = async (e) => {
    e.preventDefault();
    const metodo = editandoId ? "PUT" : "POST";
    const url = editandoId ? API + editandoId : API;

    const res = await fetch(url, {
      method: metodo,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...form, proPrecio: Number(form.proPrecio) }),
    });

    console.log("Guardar:", res.status);

    if (!res.ok) {
      alert("No se pudo guardar. Error: " + res.status);
      return;
    }

    setForm({ proCodigo: "", proNombre: "", proPrecio: "", proCategoria: "" });
    setEditandoId(null);
    await cargar();
  };

  const editar = (p) => {
    setForm({ proCodigo: p.proCodigo, proNombre: p.proNombre, proPrecio: p.proPrecio, proCategoria: p.proCategoria });
    setEditandoId(p.proId);
    window.scrollTo(0, 0);
  };

  const eliminar = async (id) => {
    if (!confirm("¿Eliminar?")) return;

    const res = await fetch(API + id, { method: "DELETE" });
    console.log("Eliminar:", res.status);

    if (!res.ok) {
      alert("No se pudo eliminar. Error: " + res.status);
      return;
    }

    await cargar();
  };

  return (
    <div style={{ background: "#1e1e1e", color: "white", minHeight: "100vh", padding: 20, fontFamily: "Arial" }}>
      <h2>Productos</h2>

      <form onSubmit={guardar} style={{ marginBottom: 20, display: "flex", gap: 10 }}>
        <input placeholder="Código" value={form.proCodigo} onChange={e => setForm({ ...form, proCodigo: e.target.value })} required />
        <input placeholder="Nombre" value={form.proNombre} onChange={e => setForm({ ...form, proNombre: e.target.value })} required />
        <input placeholder="Precio" value={form.proPrecio} onChange={e => setForm({ ...form, proPrecio: e.target.value })} required />
        <input placeholder="Categoría" value={form.proCategoria} onChange={e => setForm({ ...form, proCategoria: e.target.value })} required />
        <button type="submit" style={{ background: "#555", color: "white", border: "none", padding: "5px 10px", cursor: "pointer" }}>
          {editandoId ? "Actualizar" : "Guardar"}
        </button>
      </form>

      <table style={{ width: "100%", borderCollapse: "collapse", color: "white" }}>
        <thead>
          <tr style={{ textAlign: "left" }}>
            <th style={{ padding: 8 }}>codigo</th>
            <th style={{ padding: 8 }}>nombre</th>
            <th style={{ padding: 8 }}>precio</th>
            <th style={{ padding: 8 }}>categoria</th>
            <th>Actualizar</th>
            <th>Eliminar</th>
          </tr>
        </thead>
        <tbody>
          {productos.map(p => (
            <tr key={p.proId}>
              <td style={{ padding: 8 }}>{p.proCodigo}</td>
              <td style={{ padding: 8 }}>{p.proNombre}</td>
              <td style={{ padding: 8 }}>{p.proPrecio}</td>
              <td style={{ padding: 8 }}>{p.proCategoria}</td>
              <td>
                <button onClick={() => editar(p)} style={{ background: "#555", color: "white", border: "none", padding: "5px 10px", cursor: "pointer" }}>Actualizar</button>
              </td>
              <td>
                <button onClick={() => eliminar(p.proId)} style={{ background: "#555", color: "white", border: "none", padding: "5px 10px", cursor: "pointer" }}>Eliminar</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default App;