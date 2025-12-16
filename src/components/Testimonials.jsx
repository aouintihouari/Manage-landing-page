import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";

import avatarAnisha from "/images/avatar-anisha.png";
import avatarAli from "/images/avatar-ali.png";
import avatarShanai from "/images/avatar-shanai.png";
import avatarRichard from "/images/avatar-richard.png";

import Card from "./Card";

const testimonials = [
  {
    name: "Anisha Li",
    avatar: avatarAnisha,
    text: "“Manage has supercharged our team’s workflow. The ability to maintain visibility on larger milestones at all times keeps everyone motivated.”",
  },
  {
    name: "Ali Bravo",
    avatar: avatarAli,
    text: "“We have been able to cancel so many other subscriptions since using Manage. There is no more cross-channel confusion and everyone is much more focused.”",
  },
  {
    name: "Shanai Gough",
    avatar: avatarShanai,
    text: "“Their software allows us to track, manage and collaborate on our projects from anywhere. It keeps the whole team in-sync without being intrusive.”",
  },
  {
    name: "Richard Watts",
    avatar: avatarRichard,
    text: "“Manage allows us to provide structure and process. It keeps us organized and focused. I can’t stop recommending them to everyone I talk to!”",
  },
];

const Testimonials = () => {
  return (
    <section className="py-12 md:py-24">
      <h2 className="mb-20 text-center text-3xl font-bold text-blue-950 md:text-4xl">
        What they’ve said
      </h2>
      <div className="w-full">
        <Swiper
          modules={[Pagination, Autoplay]}
          spaceBetween={30}
          slidesPerView={1}
          loop={true}
          centeredSlides={true}
          autoplay={{
            delay: 2500,
            disableOnInteraction: false,
          }}
          pagination={{
            clickable: true,
          }}
          breakpoints={{
            768: {
              slidesPerView: 1,
              spaceBetween: 30,
              centeredSlides: false,
            },
            1024: {
              slidesPerView: 3,
              spaceBetween: 30,
              centeredSlides: false,
            },
          }}
          className="mySwiper px-6 pb-12"
        >
          {testimonials.map((person, idx) => (
            <SwiperSlide key={idx} className="pt-10 pb-10 md:px-30 lg:px-0">
              <Card person={person} />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
      <div className="mt-8 text-center">
        <button className="cursor-pointer rounded-full bg-orange-400 px-8 py-3 font-bold text-white shadow-xl transition-all duration-300 hover:opacity-80">
          Get Started
        </button>
      </div>
    </section>
  );
};

export default Testimonials;
