import { Card } from '@/components/ui/card'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel'

const testimonials = [
  {
    name: 'Sarah Chen',
    role: 'Software Engineer at Google',
    quote: 'LifeScore finally validates what I actually know, not what I studied for.',
    initials: 'SC',
    image: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face',
  },
  {
    name: 'Marcus Johnson',
    role: 'Hiring Manager, TechCorp',
    quote: 'We use LifeScore credentials exclusively now. The accuracy is unmatched.',
    initials: 'MJ',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
  },
  {
    name: 'Amara Okafor',
    role: 'University Admissions',
    quote: 'A revolutionary way to assess real potential beyond test scores.',
    initials: 'AO',
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face',
  },
]

const credibilityLogos = [
  { name: 'Google', src: 'https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg' },
  { name: 'Microsoft', src: 'https://upload.wikimedia.org/wikipedia/commons/4/44/Microsoft_logo.svg' },
  { name: 'Amazon', src: 'https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg' },
  { name: 'Meta', src: 'https://upload.wikimedia.org/wikipedia/commons/7/7b/Meta_Platforms_Inc._logo.svg' },
  { name: 'Apple', src: 'https://upload.wikimedia.org/wikipedia/commons/f/fa/Apple_logo_black.svg' },
]

export function TestimonialsSection() {
  return (
    <section className="py-20 md:py-32 px-4 bg-muted/30">
      <div className="mx-auto max-w-6xl">
        <div className="mb-16 text-center">
          <h2 className="mb-4 text-3xl md:text-4xl font-bold text-balance">
            Trusted by Leaders & Innovators
          </h2>
        </div>

        <Carousel className="w-full max-w-5xl mx-auto">
          <CarouselContent>
            {testimonials.map((testimonial, index) => (
              <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/3">
                <Card className="card-soft p-8 h-full hover:shadow-lg transition-shadow duration-300">
                  <div className="mb-6">
                    <p className="text-base leading-relaxed italic text-muted-foreground">
                      "{testimonial.quote}"
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    <Avatar className="w-12 h-12">
                      <AvatarImage src={testimonial.image} alt={testimonial.name} />
                      <AvatarFallback className="bg-primary/20 text-primary">
                        {testimonial.initials}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="font-semibold text-sm">{testimonial.name}</p>
                      <p className="text-xs text-muted-foreground">{testimonial.role}</p>
                    </div>
                  </div>
                </Card>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious />
          <CarouselNext />
        </Carousel>

        {/* Credibility Logos */}
        <div className="mt-16">
          <div className="text-center mb-8">
            <p className="text-sm font-semibold text-muted-foreground">Trusted by leading companies worldwide</p>
          </div>
          <div className="flex flex-wrap justify-center items-center gap-8 opacity-70">
            {credibilityLogos.map((logo) => (
              <div key={logo.name} className="h-8 w-20 bg-white dark:bg-gray-800 rounded flex items-center justify-center p-2 shadow-sm">
                <img src={logo.src} alt={logo.name} className="h-full w-full object-contain filter grayscale hover:grayscale-0 transition-all duration-300" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
