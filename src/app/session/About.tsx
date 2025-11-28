
import { SectionProps } from "../interfaces/SectionProps"

export default function About({id}:{id?:string}) {
    return(
        <>
    <section id={id}className="py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto px-6 text-center">
            <div className="space-y-8">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900">
                Por que criamos o <span className="text-blue-500">Gest</span>
            </h2>

            <p className="text-lg lg:text-xl text-gray-700 leading-relaxed max-w-3xl mx-auto">
                Passamos anos vendo donos de restaurantes, padarias e deliveries perderem tempo 
                escrevendo etiqueta na mão, errando validade e levando advertência da vigilância. 
                Decidimos que isso precisava acabar.
            </p>

            <p className="text-lg lg:text-xl text-gray-700 leading-relaxed max-w-3xl mx-auto">
                Criamos o Gest para você imprimir etiquetas profissionais com data, validade, lote 
                e responsável em <strong>segundos</strong> — 100% pelo celular, sem complicação e 
                sem precisar de computador.
            </p>

            
            </div>
        </div>
    </section>
        </>
    )
}