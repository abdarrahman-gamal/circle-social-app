import { Outlet } from 'react-router-dom'
import Backgruond from '../assets/Backgruond img.png'

export default function LogLayout() {
  return (
    <section className='bg-primary min-h-dvh grid grid-cols-2 relative'>
      <div className='bg-primary grid grid-cols-2 inset-0 absolute'>
        <div className='absolute top-0 w-80 h-20 -translate-x-1/2 left-1/2 bg-white z-2'>

        </div>
        <div className='rounded-tr-[80px] min-h-0'>
          <img src={Backgruond} alt="Backgruond" className='h-full opacity-30 object-cover w-[110%] max-w-none' />
        </div>
      </div>

      <div className='rounded-tr-[80px] overflow-hidden z-2 bg-primary relative'>
        <img src={Backgruond} alt="Backgruond" className='h-full opacity-30 object-cover w-[110%] max-w-none' />
        <div className='absolute inset-0 flex flex-col items-center justify-center'>
          <p className='text-white text-6xl mb-4'>Let's make every day <br /> Meaningful together.</p>
          <p className='text-white text-xl'>"Building meaningful experiences together."</p>
        </div>
      </div>

      <div className='bg-white rounded-bl-[80px] z-2 relative'>
        <div className='absolute inset-0 flex flex-col items-center justify-center'>
          <div className="max-w-120">

            <div className="font-bold text-primary mb-8 text-[36px] ">Circle</div>
            <Outlet />
          </div>
        </div>
      </div>
    </section>
  )
}
