import { useEffect, useMemo, useState } from "react";
import axios from "axios";

const API = "http://127.0.0.1:8000/api";

function App() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [me, setMe] = useState(null);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Repuestos
  const [repuestos, setRepuestos] = useState([]);
  const [rNombre, setRNombre] = useState("");
  const [rCodigo, setRCodigo] = useState("");
  const [rStock, setRStock] = useState("");
  const [rPrecio, setRPrecio] = useState("");

  // Imagen
  const [uploadingId, setUploadingId] = useState(null);
  const [uploadError, setUploadError] = useState("");

  const access = useMemo(() => localStorage.getItem("access"), []);

  const authHeader = () => ({
    Authorization: `Bearer ${localStorage.getItem("access")}`,
  });

  const loadMeAndRepuestos = async () => {
    const token = localStorage.getItem("access");
    if (!token) return;

    const meRes = await axios.get(`${API}/me/`, { headers: authHeader() });
    setMe(meRes.data);

    const repRes = await axios.get(`${API}/repuestos/`, { headers: authHeader() });
    setRepuestos(repRes.data);
  };

  useEffect(() => {
    // Si ya hay token guardado, carga dashboard al entrar
    const token = localStorage.getItem("access");
    if (token) {
      loadMeAndRepuestos().catch(() => {});
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await axios.post(`${API}/auth/login/`, { username, password });
      localStorage.setItem("access", res.data.access);
      localStorage.setItem("refresh", res.data.refresh);

      await loadMeAndRepuestos();
    } catch (err) {
      setMe(null);
      setError("Login falló. Revisa usuario/contraseña o servidor backend.");
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    localStorage.removeItem("access");
    localStorage.removeItem("refresh");
    setMe(null);
    setRepuestos([]);
    setUsername("");
    setPassword("");
  };

  const createRepuesto = async (e) => {
    e.preventDefault();
    setError("");
    try {
      await axios.post(
        `${API}/repuestos/`,
        {
          nombre: rNombre,
          codigo: rCodigo,
          stock: Number(rStock),
          precio: Number(rPrecio),
        },
        { headers: authHeader() }
      );

      setRNombre("");
      setRCodigo("");
      setRStock("");
      setRPrecio("");

      const repRes = await axios.get(`${API}/repuestos/`, { headers: authHeader() });
      setRepuestos(repRes.data);
    } catch (err) {
      setError("No se pudo crear el repuesto. Revisa los campos.");
    }
  };

  const uploadImage = async (repuestoId, file) => {
    setUploadError("");
    setUploadingId(repuestoId);
    try {
      const form = new FormData();
      form.append("imagen", file);

      await axios.patch(`${API}/repuestos/${repuestoId}/`, form, {
        headers: {
          ...authHeader(),
          "Content-Type": "multipart/form-data",
        },
      });

      const repRes = await axios.get(`${API}/repuestos/`, { headers: authHeader() });
      setRepuestos(repRes.data);
    } catch (err) {
      setUploadError("No se pudo subir la imagen. Intenta otra vez.");
    } finally {
      setUploadingId(null);
    }
  };

  return (
    <div style={styles.page}>
      <div style={styles.shell}>
        <header style={styles.header}>
          <div>
            <div style={styles.brand}>RepuStore</div>
            <div style={styles.tagline}>Sistema de gestión de repuestos mecánicos</div>
          </div>

          {me ? (
            <div style={styles.headerRight}>
              <div style={styles.userPill}>
                <div style={{ fontWeight: 800 }}>{me.username}</div>
                <div style={{ fontSize: 12, opacity: 0.8 }}>{me.email || "(sin email)"}</div>
              </div>
              <button style={styles.btnDark} onClick={logout}>
                Cerrar sesión
              </button>
            </div>
          ) : null}
        </header>

        {!me ? (
          <div style={styles.center}>
            <div style={styles.card}>
              <h2 style={styles.cardTitle}>Iniciar sesión</h2>
              <p style={styles.cardSubtitle}>Accede con tu usuario para administrar tus repuestos</p>

              <form onSubmit={handleLogin}>
                <label style={styles.label}>Usuario</label>
                <input
                  style={styles.input}
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="cesar"
                  autoComplete="username"
                />

                <label style={styles.label}>Contraseña</label>
                <input
                  style={styles.input}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="********"
                  type="password"
                  autoComplete="current-password"
                />

                {error && <div style={styles.alertError}>{error}</div>}

                <button style={styles.btnPrimary} disabled={loading}>
                  {loading ? "Ingresando..." : "Entrar"}
                </button>

                <div style={styles.smallHint}>Backend: http://127.0.0.1:8000</div>
              </form>
            </div>
          </div>
        ) : (
          <main style={styles.mainGrid}>
            <section style={styles.card}>
              <h2 style={styles.cardTitle}>Nuevo repuesto</h2>
              <p style={styles.cardSubtitle}>Registra un repuesto con código, stock y precio</p>

              <form onSubmit={createRepuesto}>
                <label style={styles.label}>Nombre</label>
                <input
                  style={styles.input}
                  value={rNombre}
                  onChange={(e) => setRNombre(e.target.value)}
                  placeholder="Filtro de aceite"
                />

                <label style={styles.label}>Código</label>
                <input
                  style={styles.input}
                  value={rCodigo}
                  onChange={(e) => setRCodigo(e.target.value)}
                  placeholder="FILT-001"
                />

                <div style={styles.row2}>
                  <div>
                    <label style={styles.label}>Stock</label>
                    <input
                      style={styles.input}
                      value={rStock}
                      onChange={(e) => setRStock(e.target.value)}
                      placeholder="50"
                      inputMode="numeric"
                    />
                  </div>
                  <div>
                    <label style={styles.label}>Precio</label>
                    <input
                      style={styles.input}
                      value={rPrecio}
                      onChange={(e) => setRPrecio(e.target.value)}
                      placeholder="25.50"
                      inputMode="decimal"
                    />
                  </div>
                </div>

                {error && <div style={styles.alertError}>{error}</div>}

                <button style={styles.btnPrimary}>Guardar repuesto</button>
              </form>
            </section>

            <section style={styles.cardWide}>
              <div style={styles.cardWideHeader}>
                <div>
                  <h2 style={styles.cardTitle}>Mis repuestos</h2>
                  <p style={styles.cardSubtitle}>Lista protegida (solo ves tus registros)</p>
                </div>
                <button
                  style={styles.btnGhost}
                  onClick={() => loadMeAndRepuestos().catch(() => {})}
                >
                  Recargar
                </button>
              </div>

              {uploadError && <div style={styles.alertError}>{uploadError}</div>}

              <div style={styles.table}>
                <div style={styles.thead}>
                  <div>Código</div>
                  <div>Nombre</div>
                  <div style={{ textAlign: "right" }}>Stock</div>
                  <div style={{ textAlign: "right" }}>Precio</div>
                  <div>Imagen</div>
                  <div style={{ textAlign: "right" }}>Acción</div>
                </div>

                {repuestos.length === 0 ? (
                  <div style={styles.empty}>Aún no tienes repuestos registrados.</div>
                ) : (
                  repuestos.map((r) => (
                    <div key={r.id} style={styles.tr}>
                      <div style={{ fontWeight: 800 }}>{r.codigo}</div>
                      <div>{r.nombre}</div>
                      <div style={{ textAlign: "right" }}>{r.stock}</div>
                      <div style={{ textAlign: "right" }}>S/ {Number(r.precio).toFixed(2)}</div>

                      <div>
                        {r.imagen ? (
                          <a href={r.imagen} target="_blank" rel="noreferrer" style={styles.link}>
                            Ver
                          </a>
                        ) : (
                          <span style={{ color: "#6b7280" }}>—</span>
                        )}
                      </div>

                      <div style={{ textAlign: "right" }}>
                        <label style={styles.uploadLabel}>
                          {uploadingId === r.id ? "Subiendo..." : "Subir imagen"}
                          <input
                            type="file"
                            accept="image/*"
                            style={{ display: "none" }}
                            onChange={(e) => {
                              const file = e.target.files?.[0];
                              if (file) uploadImage(r.id, file);
                              e.target.value = "";
                            }}
                            disabled={uploadingId === r.id}
                          />
                        </label>
                      </div>
                    </div>
                  ))
                )}
              </div>

              <div style={styles.footerNote}>
                Tip: Para el video, muestra login → crear repuesto → listar → subir imagen → abrir link “Ver”.
              </div>
            </section>
          </main>
        )}
      </div>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    background: "linear-gradient(135deg, #0b1220, #111827)",
    padding: 18,
  },
  shell: {
    maxWidth: 1100,
    margin: "0 auto",
  },
  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "flex-start",
    gap: 12,
    padding: "14px 6px 18px 6px",
    color: "#fff",
  },
  brand: {
    fontSize: 22,
    fontWeight: 900,
    letterSpacing: 0.3,
  },
  tagline: {
    marginTop: 4,
    color: "rgba(255,255,255,0.75)",
    fontSize: 13,
  },
  headerRight: {
    display: "flex",
    gap: 10,
    alignItems: "center",
  },
  userPill: {
    background: "rgba(255,255,255,0.10)",
    border: "1px solid rgba(255,255,255,0.14)",
    borderRadius: 12,
    padding: "10px 12px",
    color: "#fff",
    textAlign: "right",
  },
  center: {
    minHeight: "78vh",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  mainGrid: {
    display: "grid",
    gridTemplateColumns: "360px 1fr",
    gap: 16,
    alignItems: "start",
  },
  card: {
    background: "#ffffff",
    borderRadius: 14,
    padding: 20,
    boxShadow: "0 20px 40px rgba(0,0,0,0.25)",
  },
  cardWide: {
    background: "#ffffff",
    borderRadius: 14,
    padding: 20,
    boxShadow: "0 20px 40px rgba(0,0,0,0.25)",
  },
  cardWideHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "flex-start",
    gap: 10,
    marginBottom: 12,
  },
  cardTitle: {
    margin: 0,
    fontSize: 18,
    fontWeight: 900,
    color: "#111827",
  },
  cardSubtitle: {
    marginTop: 6,
    marginBottom: 14,
    color: "#6b7280",
    fontSize: 13,
  },
  label: {
    display: "block",
    textAlign: "left",
    fontSize: 12,
    color: "#374151",
    marginBottom: 6,
    marginTop: 10,
    fontWeight: 700,
  },
  input: {
    width: "100%",
    padding: "11px 12px",
    borderRadius: 10,
    border: "1px solid #e5e7eb",
    outline: "none",
    fontSize: 14,
  },
  row2: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: 10,
  },
  btnPrimary: {
    width: "100%",
    marginTop: 14,
    padding: 12,
    fontSize: 14,
    background: "#2563eb",
    color: "#fff",
    border: "none",
    borderRadius: 10,
    cursor: "pointer",
    fontWeight: 800,
  },
  btnDark: {
    padding: "10px 12px",
    fontSize: 13,
    background: "#111827",
    color: "#fff",
    border: "1px solid rgba(255,255,255,0.18)",
    borderRadius: 10,
    cursor: "pointer",
    fontWeight: 800,
  },
  btnGhost: {
    padding: "9px 12px",
    fontSize: 13,
    background: "transparent",
    color: "#111827",
    border: "1px solid #e5e7eb",
    borderRadius: 10,
    cursor: "pointer",
    fontWeight: 800,
  },
  alertError: {
    marginTop: 12,
    background: "#fee2e2",
    color: "#991b1b",
    padding: "10px 12px",
    borderRadius: 10,
    fontSize: 13,
    textAlign: "left",
  },
  table: {
    border: "1px solid #e5e7eb",
    borderRadius: 12,
    overflow: "hidden",
  },
  thead: {
    display: "grid",
    gridTemplateColumns: "120px 1fr 80px 100px 80px 130px",
    gap: 10,
    padding: "12px 12px",
    background: "#f9fafb",
    fontWeight: 900,
    fontSize: 12,
    color: "#374151",
  },
  tr: {
    display: "grid",
    gridTemplateColumns: "120px 1fr 80px 100px 80px 130px",
    gap: 10,
    padding: "12px 12px",
    borderTop: "1px solid #e5e7eb",
    alignItems: "center",
    fontSize: 14,
    color: "#111827",
  },
  empty: {
    padding: 14,
    color: "#6b7280",
    fontSize: 14,
  },
  uploadLabel: {
    display: "inline-block",
    padding: "8px 10px",
    borderRadius: 10,
    border: "1px solid #e5e7eb",
    cursor: "pointer",
    fontSize: 12,
    fontWeight: 900,
    background: "#fff",
  },
  link: {
    color: "#2563eb",
    fontWeight: 900,
    textDecoration: "none",
  },
  smallHint: {
    marginTop: 12,
    fontSize: 12,
    color: "#6b7280",
  },
  footerNote: {
    marginTop: 12,
    fontSize: 12,
    color: "#6b7280",
  },
};

export default App;
