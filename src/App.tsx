import { useEffect } from 'react'
import { Navigate, Route, Routes } from 'react-router'
import Layout from './site/Layout'
import Choose from './site/Choose'
import Home from './site/Home'
import Mind from './site/Mind'
import Massage from './site/Massage'
import Spirit from './site/Spirit'
import Founder from './site/Founder'

/** Roots & Herbs is a page of its own (roots/index.html), outside this app. */
function ToRoots() {
  useEffect(() => {
    window.location.replace('/roots')
  }, [])
  return null
}

export default function App() {
  return (
    <Routes>
      <Route index element={<Choose />} />
      <Route element={<Layout />}>
        <Route path="zen" element={<Home />} />
        <Route path="mind" element={<Mind />} />
        <Route path="massage" element={<Massage />} />
        <Route path="spirit" element={<Spirit />} />
        <Route path="jonas" element={<Founder />} />
      </Route>
      <Route path="body" element={<ToRoots />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}
