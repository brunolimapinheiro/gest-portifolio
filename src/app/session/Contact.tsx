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


import { useState } from 'react';
import { SectionProps } from "../interfaces/SectionProps"


export default function Contact({id}:{id?:string}) {

     const [email, setEmail] = useState('');
       const [emailStatus, setEmailStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
       const [emailMessage, setEmailMessage] = useState('');
    
    
        const handleEmailSubmit = async (e: React.FormEvent) => {
          e.preventDefault();
          if(!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            setEmailStatus('error');
            setEmailMessage('Por favor, insira um e-mail válido.');
            return;
          }
          setEmailStatus('loading');
          
          try {
            const response = await fetch('/api/subscribe', {
              method: 'POST',
              headers: {
                'Content-Type': 'application/json',
              },
              body: JSON.stringify({ email }),
            });
            
            if (response.ok) {
              setEmailStatus('success');
              setEmailMessage('Obrigado por se inscrever! Fique de olho na sua caixa de entrada.');
              setEmail('');
            }
          }
          catch (error) {
            setEmailStatus('error');
            setEmailMessage('Ocorreu um erro ao enviar seu e-mail. Tente novamente mais tarde.');
          }
        }

    return(
        <>
            <section id={id} className="py-24 bg-white">
              <div className="max-w-7xl mx-auto px-6">
                <div className="text-center mb-16">
                  <h2 className="text-4xl lg:text-5xl font-bold text-gray-900">
                    Vamos conversar sobre o seu negócio
                  </h2>
                  <p className="text-xl text-gray-600 mt-4 max-w-3xl mx-auto">
                    Tem dúvidas? Quer uma demonstração personalizada? Precisa de ajuda com integração de impressora?
                    <br className="hidden sm:block" />
                    Fala com a gente agora mesmo — respondemos em minutos.
                  </p>
                </div>
            
                <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-start">
                  {/* Formulário */}
                  <div className="bg-gray-50 rounded-3xl p-8 lg:p-10 shadow-lg border border-gray-100">
                    <h3 className="text-2xl font-bold text-gray-900 mb-6">Envie sua mensagem</h3>
                    
                    <form onSubmit={handleEmailSubmit} className="space-y-6">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Nome completo</label>
                        <input
                          type="text"
                          required
                          className="w-full px-5 py-4 rounded-xl border border-gray-300 focus:border-blue-500 focus:outline-none transition text-gray-900"
                          placeholder="João Silva"
                        />
                      </div>
            
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">E-mail ou WhatsApp</label>
                        <input
                          type="text"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          required
                          className="w-full px-5 py-4 rounded-xl border border-gray-300 focus:border-blue-500 focus:outline-none transition text-gray-900"
                          placeholder="seu@email.com ou (11) 98765-4321"
                        />
                      </div>
            
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Mensagem</label>
                        <textarea
                          rows={5}
                          required
                          className="w-full px-5 py-4 rounded-xl border border-gray-300 focus:border-blue-500 focus:outline-none transition text-gray-900 resize-none"
                          placeholder="Oi! Gostaria de saber mais sobre integração com impressoras Bluetooth..."
                        />
                      </div>
            
                      <button
                        type="submit"
                        disabled={emailStatus === 'loading'}
                        className="w-full bg-blue-500 hover:bg-blue-600 disabled:opacity-70 text-white font-bold text-lg py-5 rounded-xl transition flex items-center justify-center gap-3 shadow-lg"
                      >
                        {emailStatus === 'loading' ? (
                          <>Enviando mensagem...</>
                        ) : (
                          <>
                            Enviar mensagem
                            <ArrowRight className="w-5 h-5" />
                          </>
                        )}
                      </button>
            
                      {/* Feedback */}
                      {emailStatus === 'success' && (
                        <p className="text-green-600 font-medium text-center bg-green-50 py-3 rounded-lg">
                          {emailMessage || 'Mensagem enviada com sucesso! Em breve entraremos em contato 🚀'}
                        </p>
                      )}
                      {emailStatus === 'error' && (
                        <p className="text-red-600 font-medium text-center bg-red-50 py-3 rounded-lg">
                          {emailMessage}
                        </p>
                      )}
                    </form>
                  </div>
            
                  {/* Contato direto + canais */}
                  <div className="space-y-10">
                    <div>
                      <h3 className="text-2xl font-bold text-gray-900 mb-8">Fale direto com a gente</h3>
                      
                      <div className="space-y-6">
                        {/* WhatsApp */}
                        <a
                          href="https://wa.me/5511999999999?text=Oi!%20Vim%20pelo%20site%20do%20Gest%20e%20gostaria%20de%20conversar%20😊"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group flex items-center gap-5 p-6 bg-green-50 hover:bg-green-100 rounded-2xl transition-all duration-300 border border-green-100"
                        >
                          <div className="bg-green-500 text-white w-14 h-14 rounded-full flex items-center justify-center group-hover:scale-110 transition">
                            <Smartphone className="w-8 h-8" />
                          </div>
                          <div>
                            <p className="font-bold text-gray-900 text-lg">WhatsApp</p>
                            <p className="text-green-600 font-medium">(11) 99999-9999</p>
                            <p className="text-sm text-gray-600">Resposta em até 2 minutos (9h–22h)</p>
                          </div>
                          <ArrowRight className="ml-auto w-6 h-6 text-green-600 group-hover:translate-x-2 transition" />
                        </a>
            
                        {/* E-mail */}
                        <a
                          href="mailto:contato@gest.app"
                          className="group flex items-center gap-5 p-6 bg-blue-50 hover:bg-blue-100 rounded-2xl transition-all duration-300 border border-blue-100"
                        >
                          <div className="bg-blue-500 text-white w-14 h-14 rounded-full flex items-center justify-center group-hover:scale-110 transition">
                            <Mail className="w-8 h-8" />
                          </div>
                          <div>
                            <p className="font-bold text-gray-900 text-lg">E-mail</p>
                            <p className="text-blue-600 font-medium">contato@gest.app</p>
                            <p className="text-sm text-gray-600">Respondemos em até 24h</p>
                          </div>
                          <ArrowRight className="ml-auto w-6 h-6 text-blue-600 group-hover:translate-x-2 transition" />
                        </a>
                      </div>
                    </div>
            
                  </div>
                </div>
              </div>
            </section>
        </>
    )
}