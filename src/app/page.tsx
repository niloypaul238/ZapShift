import WorksCard from '@/app/ClientComponent/WorksCard'
import Navbar from '@/app/ClientComponent/Navbar'
import Sliders from '@/app/ClientComponent/Slider'
import Service from '@/app/ClientComponent/Service';
import  Brand  from '@/app/ClientComponent/Brand';
import CustomarSaying from '@/app/ClientComponent/CustomarSaying'
import Footer from '@/app/ClientComponent/Footer'

export default function Home() {
  // console.log([0]);
  return (
    <>
      <Navbar/>
      <Sliders/>
      <WorksCard/>
      <Service/>
      <Brand/>
      <CustomarSaying/>
      <Footer/>
    </>  
  );
}
