import { useState } from "react";
import Button from "./components/Button";
import Badge from "./components/Badge";
import Input from "./components/Input";
import Card from "./components/Card";
import Alert from "./components/Alert";

function App() {
  const [nome, setNome] = useState("");

  return (
    <div className="min-h-screen bg-gray-100 p-8 space-y-6">
      <div className="max-w-2xl mx-auto space-y-6">
        <Card title="Biblioteca UI com Tailwind CSS">
          <div className="flex items-center gap-2 mb-4">
            <Badge variant="primary">React</Badge>
            <Badge variant="success">Tailwind</Badge>
            <Badge variant="warning">Props</Badge>
          </div>

          <Input
            label="Seu nome"
            placeholder="Digite algo..."
            value={nome}
            onChange={(e) => setNome(e.target.value)}
          />

          <div className="flex gap-3 mt-4">
            <Button variant="primary" onClick={() => alert(`Olá, ${nome || "visitante"}!`)}>
              Salvar
            </Button>
            <Button variant="danger" onClick={() => setNome("")}>
              Limpar
            </Button>
          </div>
        </Card>

        <Alert variant="success">Operação concluída com sucesso!</Alert>
        <Alert variant="warning">Atenção: verifique os dados preenchidos.</Alert>
        <Alert variant="error">Ocorreu um erro ao processar a solicitação.</Alert>
      </div>
    </div>
  );
}

export default App;