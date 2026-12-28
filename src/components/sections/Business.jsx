import React, { useState } from 'react'
import './Business.css'
import { useTranslation } from 'react-i18next'
import SectionTitle from '../common/SectionTitle'
const businesses = [
  { en: 'Mobility', img: '/images/Business1.png' },
  { en: 'Construction', img: '/images/Business2.png' },
  { en: 'Distribution & Logistics', img: '/images/Business3.png' },
  { en: 'Autonomous Driving', img: '/images/Business4.png' },
  { en: 'Robotics', img: '/images/Business5.png' },
]

const Business = () => {
  const { t } = useTranslation()
  const texts = t('business.items', { returnObjects: true })
  const [activeIndex,setActiveIndex]=useState(1)
  return (
    <section className='section gray business' id='business'>
      <div className="inner">

        <SectionTitle
          eyebrow="BUSINESS"
          title={t('business.title')}
          linkText={t('business.link')}
          linkClass='sm'
        />
        <ul className="cards">
          {businesses.map((item, index) => (
            <li 
            className={index==activeIndex? 'active':''}
            onMouseEnter={()=>setActiveIndex(index)}
            onClick={() => setActiveIndex(index)}
            key={item.en}>
              <img src={item.img} alt={item.en} />
                <span className="num">
                {String(index + 1).padStart(2, '0')}
                </span>
                <span className="icon" />
                <div className="text">
                <p>{item.en}</p>
                <h3>{texts[index].name}</h3>
                <p className="desc">
                  {texts[index].desc}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export default Business