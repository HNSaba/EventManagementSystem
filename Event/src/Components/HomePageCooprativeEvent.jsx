import React from "react";
import { IoMdCall } from "react-icons/io";
import { MdWhatsapp } from "react-icons/md";
import Navbar from "./HomePageNav.jsx";
import Footer from "./footerPage.jsx";

const Tail = () => {

    return (
        <>
            <Navbar />
            {/* ================= HERO SECTION ================= */}
            <section
                className="relative h-[650px] flex items-center   px-[10%] text-white  bg-center bg-cover "
                style={{ backgroundImage: "url('/gallery5.jpeg')" }}>

                <div className="absolute inset-0 bg-black/55"></div>


                <div className="relative z-10 max-w-[900px]">
                    <h1 className=" text-[3rem] md:text-[3rem]   max-md:text-[2.2rem] font-bold leading-[1.2] mb-5" >
                        Corporate Event Management Companies in Karanataka
                    </h1>

                    <p className="text-base leading-[1.7] mb-8    text-[#eaeaea] "  >
                        Experience the magic of Karanataka's top corporate event management companies in Kochi.
                        If you want to make a statement at your next corporate event, partner with Melodia
                        event management company in Karanataka.
                    </p>

                    <div className="flex gap-[15px] flex-wrap">
                        <a
                            href="#"
                            className=" inline-flex items-center gap-2 px-[28px] py-[14px] rounded-full text-base font-semibold bg-[#9b6cff] text-white transition-all duration-300   hover:bg-[#7f50e6]  ">
                            <IoMdCall />book now 

                        </a>
                        <a
                            href="#"
                            className="inline-flex items-center gap-2   px-[28px] py-[14px]   rounded-full text-base font-semibold   bg-[#25d366] text-white     transition-all duration-300   hover:bg-[#1ebe5d]" >
                            <MdWhatsapp />Whatsapp us
                        </a>
                    </div>
                </div>
            </section>


            <section className="py-20 px-[5%] bg-white mr-50 center">

                <div className="max-w-5xl mx-auto ml-50">

                    <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-8">
                        The Leading Corporate Event Management Group in Karanataka
                    </h2>

                    <div className="space-y-6 text-gray-700 leading-7 text-[25px]">
                        <p>
                            Business meetings and corporate events are the best and most novel
                            ways to stimulate the team and get them thinking creatively and
                            outside the box. If your team members are new, then it enables them
                            to interact with other existing employees, which can even result in
                            a new fantastic business idea.
                        </p>

                        <p>
                            With Spark® Movement, corporate event management companies in  Karanataka
                            goes beyond just planning a meeting. Besides arranging meetings and
                            conferences, we also plan and execute corporate hospitality,
                            conventions, exhibitions, client entertainment, incentive travel
                            reward programmes, motivational events, team-building activities,
                            and more.
                        </p>

                        <p>
                            We organize and carry out corporate event packages, which might
                            involve multiple phases and a number of organizational tasks
                            distributed over several months. As one of the leading corporate
                            event management companies in  Karanataka, Melodia specializes in
                            the nuances of corporate events such as theming, décor, and style.
                            We also take care of signage,{" "}
                            <span className="text-purple-600 font-semibold">
                                entertainment
                            </span>
                            , and venue sourcing, all of which are supportive activities that
                            keep an event alive from the beginning to its end.
                        </p>

                        <p>
                            Our approach to event curation is straightforward. We pay close
                            attention to our customer's demands and objectives and collaborate
                            with them to realize their vision. Our experts possess the necessary
                            skills and resources to make any corporate event a resounding
                            success.
                        </p>

                        <p>
                            We take great pride in our keen eye for detail and innovative
                            thinking while managing every part of the corporate event management
                            in Karanata ka, from concept up to execution. Our aim is to relieve our
                            customers from the burden of planning so that they can focus on
                            more important aspects of the meeting.
                        </p>
                    </div>
                </div>

                <div
                    style={{
                        marginTop: "50px",
                        width: "85%",
                        height: "80vh",
                        backgroundImage: "url('/corparative.jpeg')",
                        backgroundSize: "cover",
                        backgroundPosition: "center",
                        position: "center",
                        fontFamily: "Arial, sans-serif",
                        marginLeft: "170px",
                    }}
                ></div>
            </section>
            <Footer />
        </>
    );
};
export default Tail;