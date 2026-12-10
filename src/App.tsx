import { Navigate, Route, Routes } from 'react-router'
import Layout from './site/Layout'
import Home from './site/Home'
import Mind from './site/Mind'
import Body from './site/Body'
import Spirit from './site/Spirit'
import Founder from './site/Founder'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="mind" element={<Mind />} />
        <Route path="body" element={<Body />} />
        <Route path="spirit" element={<Spirit />} />
        <Route path="jonas" element={<Founder />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  )
}
