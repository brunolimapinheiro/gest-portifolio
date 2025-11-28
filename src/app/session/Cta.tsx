import { SectionProps } from "../interfaces/SectionProps"



export default function Cta({id}:{id?:string}) {
    return(
        <>
        <section id="cta" className="bg-blue-400 py-20">
            <div className="max-w-4xl mx-auto text-center px-6">
            <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6">
                Pronto para imprimir sem complicação?
            </h2>
            <p className="text-xl text-blue-100 mb-10">
                Milhares de pessoas já estão usando o Gest todos os dias.
            </p>
            <button className="bg-white text-blue-500 hover:bg-gray-100 font-bold text-xl px-12 py-5 rounded-xl transition shadow-xl">
                Baixar Gest gratuitamente
            </button>
            </div>
      </section>
        </>
    )
}