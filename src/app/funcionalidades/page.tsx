import { 
    Printer, 
    Smartphone, 
    Zap, 
    CheckCircle, 
    ArrowRight, 
    ArrowLeft,
    X, 
    Mail,
    Instagram,
    Youtube,
    Linkedin,
    Facebook
  } from 'lucide-react';

import Link from 'next/link';


export default function features (){
    return (
      
<>


 <header className="border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-6 py-5 flex justify-between ">
          {/* Logo */}
          <div className="flex items-center space-x-3">
            

          {/* Menu de navegação */}
          <nav className="hidden md:flex items-center space-x-10">
           
             
              
              
              <Link
                key={"Funcionalidades"}
                href={`/`}
                className="group relative text-black font-medium px-2 py-3 transition-colors hover:text-blue-600"
              >
               
                <ArrowLeft className="w-5 h-5 inline-block mr-2" />
              </Link>
              
          </nav>

          {/* Botão CTA */}
          
        </div>
        </div>
      </header>

<section className="py-24 bg-gradient-to-b from-white to-gray-50">
  <div className="max-w-7xl mx-auto px-6">
    <div className="text-center mb-16">
      <h2 className="text-4xl lg:text-5xl font-bold text-gray-900">
        Por que quem usa app de etiquetas <span className="text-blue-500">nunca mais volta atrás</span>
      </h2>
      <p className="text-xl text-gray-600 mt-6 max-w-4xl mx-auto">
        Veja as 8 vantagens que milhares de donos de restaurantes, padarias e deliveries já descobriram
        e que fazem eles economizarem horas por semana e evitarem multas da vigilância.
      </p>
    </div>

    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
      {[
        {
          number: "01",
          title: "Zero risco de multa da Vigilância",
          desc: "Etiqueta sai automaticamente com data/hora de fabricação, validade, lote e responsável — 100% dentro das normas da Anvisa."
        },
        {
          number: "02",
          title: "Acaba com letra ilegível",
          desc: "Ninguém mais precisa decifrar o que o funcionário escreveu correndo. Tudo impresso, limpo e profissional."
        },
        {
          number: "03",
          title: "Funciona até com luva e mão molhada",
          desc: "Tela grande, botões enormes e interface feita para cozinha real — não para escritório."
        },
        {
          number: "04",
          title: "Impressão em 3 segundos",
          desc: "Escolhe o produto → aperta imprimir → etiqueta pronta. Mais rápido que pegar a caneta."
        },
        {
          number: "05",
          title: "Não depende de computador",
          desc: "Funciona 100% no celular. Mesmo se o PC quebrar ou a internet cair, você continua imprimindo."
        },
        {
          number: "06",
          title: "Treinamento zero",
          desc: "Qualquer pessoa da equipe usa no primeiro toque. Funcionário novo já sai imprimindo no 1º dia."
        },
        {
          number: "07",
          title: "Economiza até 2h por dia",
          desc: "O tempo que você gastava escrevendo etiqueta vira tempo produzindo ou atendendo cliente."
        },
        {
          number: "08",
          title: "Cliente percebe a diferença",
          desc: "Etiqueta bonita e profissional passa credibilidade. Seu delivery parece maior e mais organizado."
        }
      ].map((item) => (
        <div
          key={item.number}
          className="group relative bg-white rounded-2xl p-8 shadow-md hover:shadow-2xl hover:border-blue-300 border border-gray-100 transition-all duration-500 hover:-translate-y-3"
        >
          {/* Número grande no fundo */}
         
          {/* Ícone decorativo */}
          <div className="mb-6 w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center group-hover:bg-blue-500 transition-colors">
            <CheckCircle className="w-10 h-10 text-blue-600 group-hover:text-white transition-colors" />
          </div>

          <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors">
            {item.title}
          </h3>
          <p className="text-gray-600 leading-relaxed">
            {item.desc}
          </p>
        </div>
      ))}
    </div>

    {/* Mini CTA no final da seção */}
    <div className="text-center mt-16">
      <p className="text-2xl font-bold text-gray-800 mb-6">
        Milhares de estabelecimentos já fizeram a troca e nunca mais voltaram para caneta e papel.
      </p>
      <button className="bg-blue-500 hover:bg-blue-600 text-white font-bold text-xl px-12 py-5 rounded-xl shadow-xl transition-all hover:shadow-2xl hover:scale-105">
        Quero testar o Gest agora de graça
      </button>
    </div>
  </div>
</section>


      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-12 text-center">
        <p>© 2025 Gest • Impressão direta do celular</p>
      </footer>

</>
    )
}