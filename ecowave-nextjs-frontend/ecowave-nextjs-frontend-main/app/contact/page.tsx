import ServiceHero from "@/components/ui/ServiceHero";
import ContactCards from "@/sections/contact/ContactCards";
import ContactForm from "@/sections/contact/ContactForm";

const ContactPage = () => {
    return (
        <div className="bg-white">
            <div className='mt-20'>
            <ServiceHero
                title="Get in touch with EcoWave"
                description="Crafting architectural excellence since 2013. We transform visions into reality through innovative design, sustainable practices, and unwavering commitment to quality."
                buttonText="Start a Project"
                buttonHref="/contact"
                backgroundImage="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1920&q=80"
                overlayOpacity={40}
            />

            </div>
           
            <ContactCards />
            <ContactForm />
        </div>
    );
};

export default ContactPage;
