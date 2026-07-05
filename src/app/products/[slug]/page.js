import BackSection from '@/components/detail/BackSection'
import DetailContent from '@/components/detail/DetailContent'
import React from 'react'

const page = () => {
  return (
    <div className='flex flex-col gap-10 pt-25 px-25 items-center'>
        <BackSection />
        <DetailContent />
    </div>
  )
}

export default page