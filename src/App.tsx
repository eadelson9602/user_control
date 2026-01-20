import './styles/App.css'
import { useDashboardHook } from './hooks/dashboard_hook'
import { Dashboard } from './components/custom/Dashboard'
import type { Metrics } from './types/metrics.type'

function App() {
  const { metrics } = useDashboardHook();

  console.log(metrics);

  return (
    <>
     <Dashboard metrics={metrics as Metrics} />
    </>
  )
}

export default App
