"use client"
import Header from "@/components/Header"
import Cards from "@/components/Cards"
import Features from "@/components/Features"
import Gallery from "@/components/Gallery"

const page = () => {
  return (
    <div className='min-h-screen'>
      <Header />
      <Cards />
      <Features />
      <Gallery />
    </div>
  )
}

export default page
