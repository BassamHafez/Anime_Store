import React ,{Fragment} from 'react'
import { Link } from 'react-router-dom';
import style from './HomeMainBody.module.css';
import Button from '../../UI/Button.js';
import MainTitle from '../../UI/MainTitle';
import Reveal from '../../UI/Reveal';
import { ANIME_TYPES, MYSTERY_BOXES } from '../../../data/products';

const HomeMainBody = () => {
  return (
    <Fragment>
        <section className='my-5' id='discover'>
          <Reveal>
            <MainTitle name='Discover by type'/>
          </Reveal>
            <div className='container-fluid'>
                <div className='row'>
                    {ANIME_TYPES.map((anime, index) => (
                      <div key={anime.id} className={`${style.categort_type}  col-6 col-sm-3 col-md-2`}>
                        <Reveal delay={index * 40}>
                          <Link to={anime.id === 'all' ? '/store' : `/store?anime=${anime.id}`}>
                            <img src={anime.src} className='w-100' alt={anime.name}/>
                          </Link>
                        </Reveal>
                      </div>
                    ))}
                </div>
            </div>
        </section>

        <section className='my-5'>
            <Reveal>
              <MainTitle name='Discover our mystery box'/>
            </Reveal>
            <div className='container'>
                <div className='row'>
                    {MYSTERY_BOXES.map((box, index) => (
                      <div key={box.id} className={`${style.mystery_box} col-sm-6 col-md-3`}>
                        <Reveal delay={index * 80}>
                          <Link to={`/product/${box.id}`} className={style.mysteryLink}>
                            <img src={box.src_one} className='w-100' alt={box.name}/>
                            <div className={style.mysteryCaption}>
                              <h5>{box.name}</h5>
                              <span>${box.price}</span>
                            </div>
                          </Link>
                        </Reveal>
                      </div>
                    ))}
                </div>
            </div>
            <div className='text-center my-5'>
                <Button name='View All' to='/store?category=mystery'/>
            </div>
        </section>
    </Fragment>
  )
}

export default HomeMainBody
