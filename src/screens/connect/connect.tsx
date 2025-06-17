import { Mail, Linkedin, MapPin, Phone } from 'lucide-react';
import { Cta } from "../../components/ui/cta";
import Cal, { getCalApi } from "@calcom/embed-react";
import { useEffect } from "react";
import { MetaTags } from "../../components/MetaTags";


export const ConnectPage = () => {
    useEffect(() => {
        (async function () {
            const cal = await getCalApi({ "namespace": "30-min" });
            cal("ui", { "hideEventTypeDetails": false, "layout": "month_view" });
        })();
    }, [])


    return (
        <>
            <div className="w-full p-4 md:p-8">
                <MetaTags
                    data={{
                        title: "Connect with Feedal – Book a Demo & See It in Action",
                        description: "Ready to transform feedback into insights? Book a personalized demo with Feedal to see how AI-powered analysis and smart integrations can work for you."
                    }}
                />
                <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-center gap-8">
                    <div className="flex-1 min-w-[280px] p-4 md:p-5 pt-5 md:pt-5">
                        <h1 className="text-3xl md:text-5xl pb-10 text-center font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">Let's Create Progress Together!</h1>
                        <Cal namespace="30-min"
                             calLink="adin-bider-0tc0l7/30-min"
                             style={{ width: "100%", height: "100%", overflow: "scroll" }}
                             config={{ "layout": "month_view" }}


                        />;

                        <div className='flex flex-col items-center justify-center'>
                            <p className="text-base md:text-lg text-black my-4 leading-relaxed">
                                We'd love to help you start exceeding your marketing goals.<br /> Reach
                                out to us for your requirements or simply a friendly chat!
                            </p>
                            <div className="mt-4 ">
                                <div className="w-1/2 min-w-[200px] flex items-center mb-4">
                                    <Mail className="w-6 h-6 mr-2.5 flex-shrink-0" />
                                    <a href="mailto:connect@feedal.io" className="text-sm md:text-base text-black hover:underline break-words">connect@feedal.io</a>
                                </div>
                                <div className="w-1/2 min-w-[200px] flex items-center">
                                    <Linkedin className="w-6 h-6 mr-2.5 flex-shrink-0" />
                                    <a
                                        href="https://www.linkedin.com/company/feedal.io/posts/"
                                        target="_blank"
                                        rel="noreferrer"
                                        className="text-sm md:text-base text-black hover:underline break-words"
                                    >
                                        LinkedIn
                                    </a>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <section className="text-center py-8 md:py-12 px-4 max-w-7xl mx-auto">
                    <h2 className="text-2xl md:text-4xl text-black font-bold mb-6 md:mb-8">
                        Connect with <span>feedal</span>
                    </h2>
                    <div className="flex flex-wrap justify-center gap-4 md:gap-8">
                        <div className="bg-white rounded-lg shadow-lg p-4 md:p-6 flex-1 min-w-[280px] max-w-[500px] mb-4">
                            <div className="flex flex-col items-start gap-4 mb-4">
                                <div className="flex items-start">
                                    <MapPin className="w-6 h-6 lg:mr-36 mr-24 flex-shrink-0" />
                                    <h3 className="text-lg md:text-xl text-[#e63946]">
                                        <img
                                            className="w-6 h-6 mr-2.5 inline-block align-middle"
                                            src="/assets/img/germany-flag.png"
                                            alt="Germany Flag"
                                        />
                                        Germany
                                    </h3>
                                </div>
                                <div className="flex items-start">
                                    <Phone className="w-6 h-6 lg:mr-32 mr-22 flex-shrink-0" />
                                    <h4 className="text-base md:text-lg">
                                        <a href="tel:+4915510302300" className="text-black hover:underline break-words">+49-15510302300</a>
                                    </h4>
                                </div>
                            </div>
                        </div>
                        <div className="bg-white rounded-lg shadow-lg p-4 md:p-6 flex-1 min-w-[280px] max-w-[500px] mb-4">
                            <div className="flex flex-col items-start gap-4 mb-4">
                                <div className="flex items-start">
                                    <MapPin className="w-6 h-6 lg:mr-36 mr-28 flex-shrink-0" />
                                    <h3 className="text-lg md:text-xl text-[#e63946]">
                                        <img
                                            className="w-6 h-6 mr-2.5 inline-block align-middle"
                                            src="./assets/img/India.png"
                                            alt="India Flag"
                                        />
                                        India
                                    </h3>
                                </div>
                                <div className="flex items-start">
                                    <Phone className="w-6 h-6 lg:mr-28 mr-24 flex-shrink-0" />
                                    <h4 className="text-base md:text-lg">
                                        <a href="tel:+917251863500" className="text-black hover:underline break-words">+91-7251863500</a>
                                    </h4>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
            </div>

            <Cta />
        </>
    );
};
