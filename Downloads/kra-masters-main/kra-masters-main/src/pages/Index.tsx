import HeroSlider from '@/components/home/HeroSlider';
import HomeFeatures from '@/components/home/HomeFeatures';
import HomeSocial from '@/components/home/HomeSocial';
import PresenceMap from '@/components/home/PresenceMap';

function Index() {
  return (
    <div className="relative overflow-hidden bg-background">
      <HeroSlider />
      <div className="relative z-10 bg-white shadow-2xl">
        <HomeFeatures />
        <HomeSocial />
        <PresenceMap />
      </div>

      {/* Optimized Background Elements */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        <div className="absolute top-[-5%] left-[-5%] w-[30%] h-[30%] bg-accent/3 rounded-full blur-[80px]" />
        <div className="absolute bottom-[-5%] right-[-5%] w-[30%] h-[30%] bg-primary/3 rounded-full blur-[80px]" />
      </div>
    </div>
  );
}

export default Index;
