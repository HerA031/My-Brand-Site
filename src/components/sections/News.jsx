import React, { useRef } from 'react'
import './News.css'
import { useTranslation } from 'react-i18next'
import useLoopSlider from '../../hooks/useLoopSlider'
import SectionTitle from '../common/SectionTitle'
const news = [
  { type: 'press', img: '/images/PR1.png' },
  { type: 'video', img: '/images/PR2.png' },
  { type: 'inside', img: '/images/PR3.png' },
  { type: 'social', img: '/images/PR4.png' },
  { type: 'story', img: '/images/PR5.png' },
  { type: 'campaign', img: '/images/PR6.png' },
  { type: 'tech', img: '/images/PR7.png' },
  { type: 'sports', img: '/images/PR8.png' }
]
const track = [...news, ...news]
const News = () => {
  const { t } = useTranslation()

  const { goNext, goPrev, getOffset, current } = useLoopSlider(track.length)
  const progress = ((current % news.length) + 1) / news.length * 100
  const startX = useRef(0)

  const onPointerDown = (e) => {
    startX.current = e.clientX
  }

  const onPointerUp = (e) => {
    const diff = e.clientX - startX.current

    if (diff < -50) goNext()
    if (diff > 50) goPrev()
  }

  return (
    <section className='section news' id='news'>
      <div className="inner">
        <SectionTitle
          eyebrow="PR CENTER"
          title={t('news.title')}
          linkText={t('news.link')}
          linkClass="sm"
        />
        <div className="viewport" onPointerDown={onPointerDown} onPointerUp={onPointerUp}>
          <ul className="cards">
            {track.map((item, index) => {
              const offset = getOffset(index)
              return (
                <li
                  style={{
                    transform: `translateX(calc(${offset - index} * (100% + 18px)))`,
                    transition: offset < -2 || offset > 7 ? 'none' : undefined,
                  }}

                  key={index}>
                  <img src={item.img} alt={item.type} draggable={false} />
                  <div className="overlay">
                    <h3>{t(`news.types.${item.type}`)}</h3>
                  </div>
                </li>
              )
            })}
          </ul>
        </div>
          <div className="arrows">
            <button type="button" onClick={goPrev} aria-label={t('common.prev')}>←</button>
            <button type="button" onClick={goNext} aria-label={t('common.next')}>→</button>
          </div>
          <div className="progress">
            <span style={{ width: `${progress}%` }} />
          </div>
      </div>
    </section>
  )
}

export default News