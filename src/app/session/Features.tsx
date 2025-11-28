import { 
    Printer, 
    Smartphone, 
    Zap, 
    CheckCircle, 
    ArrowRight, 
    X, 
    Mail,
    Instagram,
    Youtube,
    Linkedin,
    Facebook
  } from 'lucide-react';
  import { SectionProps } from "../interfaces/SectionProps"


export default function Features({id}:{id?:string}) {

    return(
        <>
    <section id={id} className="bg-gray-50 py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900">
              Acabe de vez com etiqueta escrita na mão
            </h2>
            <p className="text-xl text-gray-600 mt-4">
              Veja por que usar o Gest para imprimir suas etiquetas é a melhor escolha para o seu negócio.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-10">
            {[
              {
                icon: Zap,
                title: "Impressão em 3 segundos",
                desc: "Escolhe o produto → aperta imprimir → etiqueta pronta. Mais rápido que pegar a caneta."
              },
              {
                icon: CheckCircle,
                title: "100% dentro da Anvisa e Vigilância",
                desc: "Data/hora de fabricação, validade, lote e responsável já vêm automaticamente no padrão exigido."
              },
              {
                icon: Smartphone,
                title: "Funciona 100% no celular",
                desc: "Não precisa de computador nem de cabo. Crie e imprima suas etiquetas direto do celular, onde estiver."
              }
            ].map((feature, i) => (
              <div
                key={i}
                className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-2xl hover:border-blue-300 hover:-translate-y-4 transition-all duration-300 group cursor-pointer"
              >
                <div className="bg-blue-100 w-14 h-14 rounded-xl flex items-center justify-center mb-5 group-hover:bg-blue-200 group-hover:scale-110 transition-all duration-300">
                  <feature.icon className="w-8 h-8 text-blue-500 group-hover:text-blue-600" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors">
                  {feature.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
        </>
    )

}