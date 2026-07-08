import { useSessionStore } from '../stores/sessionStore';
import './DemoPersonaSelect.css';

export default function DemoPersonaSelect() {
  const { persona, setPersona } = useSessionStore();

  return (
    <label className="persona-select-label">
      <span className="persona-label-text">Demo Persona</span>
      <select
        className="persona-select"
        value={persona}
        onChange={(e) => setPersona(e.target.value as any)}
      >
        <option value="owner">Pet Owner</option>
        <option value="ai">AI Service</option>
        <option value="vet">Veterinarian</option>
        <option value="insurer">Insurer</option>
        <option value="admin">Platform Admin</option>
      </select>
    </label>
  );
}
