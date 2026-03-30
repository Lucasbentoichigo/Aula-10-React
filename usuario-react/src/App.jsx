import './App.css';
import NomeUsuario from './components/NomeUsuario';
import ListaTarefas from './components/listaTarefas';
import ModoEscuro from './components/ModoEscuro';

function App() {
    return (
        <div>
            <NomeUsuario />
            <ListaTarefas />
            <ModoEscuro />
        </div>
    );
}

export default App;
