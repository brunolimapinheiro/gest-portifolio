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

  import Link from 'next/link';



export default function Pop_up({setShowExitIntent}: {setShowExitIntent: (value: boolean) => void}) {
    return(
        <>
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        {/* Fundo com blur forte, mas 100% transparente (sem cor preta) */}
        <div 
          className="absolute inset-0 backdrop-blur-md"
          onClick={() => setShowExitIntent(false)}
        />

        {/* Card do pop-up */}
        <div className="relative bg-white/95 backdrop-blur-xl rounded-3xl shadow-2xl max-w-md w-full p-8 border border-white/20 animate-in zoom-in-95 duration-300">
          {/* Botão X */}
          <button
            onClick={() => setShowExitIntent(false)}
            className="absolute top-4 right-4 text-gray-400 hover:text-gray-700 transition"
          >
            <X className="w-6 h-6" />
          </button>

          <div className="text-center space-y-6">
            <div className="mx-auto w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center">
              <span className="text-4xl">Gest</span>
            </div>

            <div>
              <h3 className="text-2xl lg:text-3xl font-bold text-gray-900">
                Não sai ainda!
              </h3>
              <p className="text-lg text-gray-600 mt-4 leading-relaxed px-4">
                Descubra as vantagens de usar um sistema de impressão de etiquetas no seu negócio
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 pt-6">
              <Link
                href="/funcionalidades" // ← mude aqui pra onde quiser levar
                onClick={() => setShowExitIntent(false)}
                className="bg-blue-500 hover:bg-blue-600 text-white font-bold py-4 px-8 rounded-xl transition shadow-lg flex items-center justify-center gap-3 text-lg"
              >
                Quero ver as vantagens
                <ArrowRight className="w-5 h-5" />
              </Link>

              <button
                onClick={() => setShowExitIntent(false)}
                className="text-gray-600 hover:text-gray-800 font-medium py-4 px-8 rounded-xl border border-gray-300 hover:border-gray-400 transition"
              >
                Não, obrigado
              </button>
            </div>
          </div>
        </div>
      </div>
        </>
    )
}