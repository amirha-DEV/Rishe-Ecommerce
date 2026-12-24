import ExtraFeature from '@/Components/Home/ExtraFeatuer'
import FeaturedProducts from '@/Components/Home/FeaturedProducts'
import HeroSection from '@/Components/Home/HeroSection'
import Journal from '@/Components/Home/Journal'
import Newsletter from '@/Components/Home/Newsletter'
import OurStory from '@/Components/Home/OurStory'
import ShopByFeeling from '@/Components/Home/ShopByFeeling'
import React from 'react'

export default function Home() {
  return (
    <div className='pt-[120px]'>
      <HeroSection/>
      <ShopByFeeling/>
      <FeaturedProducts/>
      <OurStory/>
      <ExtraFeature/>
      <Journal/>
      <Newsletter/>
    </div>
  )
}
