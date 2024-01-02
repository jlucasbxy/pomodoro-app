import ReactDOM from 'react-dom/client'
import App from './App.tsx'
import './index.css'
import { ColorsProvider } from './context/ColorsProvider.tsx'
import { PomodoroProvider } from './context/PomodoroProvider.tsx'

ReactDOM.createRoot(document.getElementById('root')!).render(
  <PomodoroProvider>
    <ColorsProvider>
      <App />
    </ColorsProvider>
  </PomodoroProvider>
)
