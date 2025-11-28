import Image from 'next/image';
import appScreenshot from '../../imagens/imagem_app_1.png';

import appScreenshot2 from '../../imagens/imagem_app_2.png';
import { SectionProps } from "../interfaces/SectionProps"

export default function Utility({id}:SectionProps) {
    return(
        <>
            <section id={id} className="py-20 bg-white">
                    <div className="max-w-6xl mx-auto px-4">
                      <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
                        <div className="flex justify-center lg:justify-start order-2 lg:order-1">
                          <div className="relative">
                            <Image
                              src={appScreenshot}
                              alt="App Gest no celular"
                              width={500}
                              height={1000}
                              className="w-full max-w-sm shadow-2xl rounded-3xl"
                            />
                            <div className="absolute -top-8 -left-8 bg-blue-100 w-32 h-32 rounded-full opacity-40 blur-3xl"></div>
                            <div className="absolute -bottom-12 -right-12 bg-blue-200 w-36 h-36 rounded-full opacity-30 blur-3xl"></div>
                          </div>
                        </div>
            
                        <div className="space-y-6 order-1 lg:order-2">
                          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900">
                            Simples até pra quem nunca usou app
                          </h2>
                          <p className="text-lg text-gray-600">
                            Interface limpa, botões grandes e fluxo feito para cozinha agitada. Qualquer pessoa da equipe usa no primeiro toque — sem treinamento.
                          </p>
            
                          <div className="space-y-4">
                            {[
                              
                              "Botões grandes – funciona com luva",
                              "Texto grande e 100% em português",
                              "Design moderno e intuitivo"
                            ].map((item, i) => (
                              <div key={i} className="flex items-center gap-3">
                                <div className="bg-blue-400 text-white w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold">
                                  {i + 1}
                                </div>
                                <span className="text-gray-700 font-medium">{item}</span>
                              </div>
                            ))}
                          </div>
            
                        
                        </div>
                      </div>
                    </div>
                  </section>

                   <section className="py-20 bg-white">
                    <div className="max-w-6xl mx-auto px-4">
                      <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
                  
                        {/* ================== TEXTO À ESQUERDA ================== */}
                        <div className="space-y-8 order-2 lg:order-1">
                          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 leading-tight">
                            Impressão em apenas <span className="text-blue-500">3 toques</span> direto do celular
                          </h2>
                  
                          <p className="text-lg text-gray-600 leading-relaxed">
                            Esqueça caneta, papel e etiqueta escrita na mão. Com o Gest você cria e imprime
                            etiquetas profissionais com data, validade, lote e responsável em segundos — tudo 100% pelo celular.
                          </p>
                  
                          <div className="space-y-5">
                            {[
                              "Escolhe o produto → aperta imprimir → pronto!",
                              "Funciona até com luva e mão molhada",
                              "Etiqueta sai perfeita na primeira vez",
                              "Zero treinamento: qualquer pessoa da equipe usa"
                            ].map((item, i) => (
                              <div key={i} className="flex items-start gap-4">
                                <div className="bg-blue-500 text-white w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0 mt-0.5">
                                  {i + 1}
                                </div>
                                <span className="text-gray-700 font-medium text-base lg:text-lg">{item}</span>
                              </div>
                            ))}
                          </div>
                  
                          {/* Depoimento rápido (opcional, fica lindo) */}
                         
                        </div>
                  
                        {/* ================== IMAGEM À DIREITA ================== */}
                        <div className="flex justify-center lg:justify-end order-1 lg:order-2">
                          <div className="relative">
                            <Image
                              src={appScreenshot2}
                              alt="Impressão de etiquetas no app Gest"
                              width={520}
                              height={1060}
                              className="w-full max-w-sm lg:max-w-md shadow-2xl rounded-3xl border-8 border-gray-900"
                              priority
                            />
                  
                            {/* Bolhas decorativas */}
                            <div className="absolute -top-10 -left-12 bg-blue-100 w-40 h-40 rounded-full opacity-50 blur-3xl animate-pulse"></div>
                            <div className="absolute -bottom-16 -right-10 bg-blue-200 w-48 h-48 rounded-full opacity-40 blur-3xl"></div>
                            
                           
                          </div>
                        </div>
                  
                      </div>
                    </div>
                  </section>
        </>
    )
}