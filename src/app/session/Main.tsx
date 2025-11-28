import Image from 'next/image';
import appIcon from '../../imagens/app2.jpeg';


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

export default function Main() {
    return(
        <>
    <section  className="max-w-7xl mx-auto px-5 py-20 grid lg:grid-cols-2 gap-16 items-center">
        {/* Texto */}
        <div className="space-y-8 p-8" >
          <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 leading-tight">
            Imprima direto do seu celular com o <span className="text-blue-400">Gest</span>
          </h1>
          <p className="text-xl text-gray-600 leading-relaxed">
            Imprima etiquetas de validade em segundos diretamente do celular. Perfeito para
            restaurantes, padarias, cozinhas industriais e delivery. Crie e imprima etiquetas
            com data de fabricação, validade, lote e responsável sem complicação e sem precisar
            de computador.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            {/* Botão principal */}
            <button className="group relative overflow-hidden bg-blue-400 hover:bg-blue-500 text-white font-semibold px-8 py-4 rounded-xl flex items-center justify-center gap-3 transition-all duration-300 shadow-lg">
              <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white to-transparent opacity-0 group-hover:opacity-30 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000 skew-x-12"></span>
              <span className="absolute bottom-0 left-0 h-1 w-full bg-blue-300 scale-x-0 group-hover:scale-x-100 transition-transform duration-700 origin-left"></span>
              <span className="relative z-10 flex items-center gap-3">
                Baixar na Play Store
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
              </span>
            </button>

            {/* Botão secundário */}
            <button className="group border-2 border-gray-300 hover:border-blue-400 text-gray-800 hover:text-blue-600 font-semibold px-8 py-4 rounded-xl transition-all duration-300">
              <span className="relative">
                Ver vídeo de demonstração
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-blue-400 group-hover:w-full transition-all duration-500"></span>
              </span>
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-8 pt-8">
            {['Conexão rápida', '100% mobile', 'Ganho de tempo'].map((item) => (
              <div key={item} className="flex items-center gap-3">
                <CheckCircle className="w-6 h-6 text-blue-400" />
                <span className="text-gray-700 font-medium">{item}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Mockup do celular */}
        <div className="relative flex justify-center">
          <div className="relative">
            <div className="bg-gray-900 rounded-3xl p-4 shadow-2xl w-80 h-96 md:h-[500px] relative overflow-hidden">
              <div className="bg-gradient-to-br from-blue-400 to-blue-600 rounded-2xl w-full h-full flex flex-col items-center justify-center text-center p-8">
                <div className="bg-white w-28 h-28 rounded-3xl mx-auto mb-6 flex items-center justify-center shadow-xl">
                  <Image src={appIcon} alt="Ícone do Gest" width={80} height={80} className="rounded-2xl" />
                </div>
                <p className="text-4xl font-bold text-white">Gest</p>
                <p className="text-white text-lg mt-2">Impressão direta do celular</p>
              </div>
              <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-36 h-8 bg-gray-900 rounded-b-3xl"></div>
            </div>
            <div className="absolute -top-10 -right-10 bg-blue-100 w-32 h-32 rounded-full opacity-60 blur-3xl"></div>
            <div className="absolute -bottom-20 -left-10 bg-blue-200 w-40 h-40 rounded-full opacity-40 blur-3xl"></div>
          </div>
        </div>
      </section>
        </>
    )
}