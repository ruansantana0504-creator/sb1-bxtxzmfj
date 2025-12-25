import { TrendingUp, Clock, Users, Shield, Zap, Check, Star, MessageCircle } from 'lucide-react';

function App() {
  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-gradient-to-r from-green-600 to-emerald-700 text-white py-4 px-6 fixed w-full top-0 z-50 shadow-lg">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-2">
            <TrendingUp size={32} />
            <span className="text-2xl font-bold">SinaisVIP</span>
          </div>
          <button className="bg-white text-green-600 px-6 py-2 rounded-full font-semibold hover:bg-gray-100 transition">
            Garantir Vaga
          </button>
        </div>
      </header>

      <section className="pt-32 pb-20 px-6 bg-gradient-to-br from-green-600 via-emerald-700 to-green-800 text-white">
        <div className="max-w-7xl mx-auto text-center">
          <div className="inline-block bg-yellow-400 text-green-900 px-4 py-2 rounded-full text-sm font-bold mb-6 animate-pulse">
            🔥 ACESSO VITALÍCIO - PAGAMENTO ÚNICO
          </div>
          <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
            Entre no Grupo VIP de<br />Sinais de Apostas 24h
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-green-100 max-w-3xl mx-auto">
            Receba sinais profissionais em tempo real e transforme suas apostas em lucro consistente
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <button className="bg-yellow-400 text-green-900 px-8 py-4 rounded-full text-xl font-bold hover:bg-yellow-300 transition transform hover:scale-105 shadow-xl">
              Começar Agora - Acesso Vitalício
            </button>
          </div>
          <div className="flex flex-wrap justify-center gap-8 text-center">
            <div>
              <div className="text-4xl font-bold">24/7</div>
              <div className="text-green-100">Sinais Diários</div>
            </div>
            <div>
              <div className="text-4xl font-bold">+5.000</div>
              <div className="text-green-100">Membros Ativos</div>
            </div>
            <div>
              <div className="text-4xl font-bold">78%</div>
              <div className="text-green-100">Taxa de Acerto</div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-16 text-gray-800">
            Por Que Escolher o SinaisVIP?
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-gradient-to-br from-green-50 to-emerald-50 p-8 rounded-2xl shadow-lg hover:shadow-xl transition">
              <div className="bg-green-600 w-16 h-16 rounded-full flex items-center justify-center mb-4">
                <Clock className="text-white" size={32} />
              </div>
              <h3 className="text-2xl font-bold mb-4 text-gray-800">Sinais 24h</h3>
              <p className="text-gray-600 leading-relaxed">
                Receba sinais a qualquer hora do dia ou da noite. Nossa equipe trabalha 24/7 para encontrar as melhores oportunidades.
              </p>
            </div>

            <div className="bg-gradient-to-br from-green-50 to-emerald-50 p-8 rounded-2xl shadow-lg hover:shadow-xl transition">
              <div className="bg-green-600 w-16 h-16 rounded-full flex items-center justify-center mb-4">
                <Zap className="text-white" size={32} />
              </div>
              <h3 className="text-2xl font-bold mb-4 text-gray-800">Análises em Tempo Real</h3>
              <p className="text-gray-600 leading-relaxed">
                Análises detalhadas e fundamentadas com estatísticas e dados atualizados para cada sinal enviado.
              </p>
            </div>

            <div className="bg-gradient-to-br from-green-50 to-emerald-50 p-8 rounded-2xl shadow-lg hover:shadow-xl transition">
              <div className="bg-green-600 w-16 h-16 rounded-full flex items-center justify-center mb-4">
                <Shield className="text-white" size={32} />
              </div>
              <h3 className="text-2xl font-bold mb-4 text-gray-800">Gestão de Banca</h3>
              <p className="text-gray-600 leading-relaxed">
                Aprenda estratégias profissionais de gestão de banca para maximizar lucros e minimizar riscos.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 px-6 bg-gray-100">
        <div className="max-w-7xl mx-auto">
          <div className="bg-white rounded-3xl shadow-2xl overflow-hidden">
            <div className="grid md:grid-cols-2">
              <div className="bg-gradient-to-br from-green-600 to-emerald-700 p-12 text-white flex flex-col justify-center">
                <h2 className="text-4xl font-bold mb-6">O Que Você Recebe</h2>
                <ul className="space-y-4">
                  <li className="flex items-start gap-3">
                    <Check className="text-yellow-400 flex-shrink-0 mt-1" size={24} />
                    <span className="text-lg">Acesso vitalício ao grupo VIP no Telegram</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Check className="text-yellow-400 flex-shrink-0 mt-1" size={24} />
                    <span className="text-lg">Sinais diários 24/7 com análise completa</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Check className="text-yellow-400 flex-shrink-0 mt-1" size={24} />
                    <span className="text-lg">Suporte direto com especialistas</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Check className="text-yellow-400 flex-shrink-0 mt-1" size={24} />
                    <span className="text-lg">Material educativo exclusivo</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Check className="text-yellow-400 flex-shrink-0 mt-1" size={24} />
                    <span className="text-lg">Comunidade ativa de apostadores</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Check className="text-yellow-400 flex-shrink-0 mt-1" size={24} />
                    <span className="text-lg">Atualizações e melhorias gratuitas</span>
                  </li>
                </ul>
              </div>
              <div className="p-12 flex flex-col justify-center bg-gradient-to-br from-gray-50 to-white">
                <div className="text-center mb-8">
                  <div className="text-gray-500 text-xl line-through mb-2">R$ 997,00</div>
                  <div className="text-6xl font-bold text-green-600 mb-2">R$ 297</div>
                  <div className="text-gray-600 text-lg">Pagamento único - Acesso Vitalício</div>
                </div>
                <button className="bg-gradient-to-r from-green-600 to-emerald-700 text-white px-8 py-6 rounded-2xl text-xl font-bold hover:shadow-xl transition transform hover:scale-105 mb-4">
                  Garantir Meu Acesso Agora
                </button>
                <div className="flex items-center justify-center gap-2 text-gray-600 text-sm">
                  <Shield size={16} />
                  <span>Pagamento 100% Seguro</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-4 text-gray-800">
            Depoimentos de Membros
          </h2>
          <p className="text-center text-gray-600 mb-16 text-lg">Veja o que nossos membros estão dizendo</p>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-gray-50 p-8 rounded-2xl shadow-lg">
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="text-yellow-400 fill-current" size={20} />
                ))}
              </div>
              <p className="text-gray-700 mb-6 leading-relaxed">
                "Melhor investimento que fiz! Em 2 meses já recuperei o valor e estou tendo lucros consistentes todos os dias."
              </p>
              <div className="flex items-center gap-3">
                <div className="bg-green-600 w-12 h-12 rounded-full flex items-center justify-center text-white font-bold">
                  RC
                </div>
                <div>
                  <div className="font-bold text-gray-800">Ricardo C.</div>
                  <div className="text-gray-500 text-sm">Membro há 3 meses</div>
                </div>
              </div>
            </div>

            <div className="bg-gray-50 p-8 rounded-2xl shadow-lg">
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="text-yellow-400 fill-current" size={20} />
                ))}
              </div>
              <p className="text-gray-700 mb-6 leading-relaxed">
                "Os sinais são muito assertivos e as análises ajudam muito a entender as apostas. Suporte sempre presente!"
              </p>
              <div className="flex items-center gap-3">
                <div className="bg-green-600 w-12 h-12 rounded-full flex items-center justify-center text-white font-bold">
                  MS
                </div>
                <div>
                  <div className="font-bold text-gray-800">Mariana S.</div>
                  <div className="text-gray-500 text-sm">Membro há 5 meses</div>
                </div>
              </div>
            </div>

            <div className="bg-gray-50 p-8 rounded-2xl shadow-lg">
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="text-yellow-400 fill-current" size={20} />
                ))}
              </div>
              <p className="text-gray-700 mb-6 leading-relaxed">
                "Pagamento único e acesso para sempre foi o que me convenceu. Não me arrependo, grupo profissional de verdade!"
              </p>
              <div className="flex items-center gap-3">
                <div className="bg-green-600 w-12 h-12 rounded-full flex items-center justify-center text-white font-bold">
                  PL
                </div>
                <div>
                  <div className="font-bold text-gray-800">Paulo L.</div>
                  <div className="text-gray-500 text-sm">Membro há 8 meses</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 px-6 bg-gray-100">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-16 text-gray-800">
            Perguntas Frequentes
          </h2>
          <div className="space-y-6">
            <div className="bg-white p-8 rounded-2xl shadow-lg">
              <h3 className="text-xl font-bold mb-3 text-gray-800">Como funciona o acesso vitalício?</h3>
              <p className="text-gray-600 leading-relaxed">
                Você paga apenas uma vez e tem acesso ilimitado ao grupo para sempre, sem mensalidades ou taxas adicionais. É seu para toda a vida!
              </p>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-lg">
              <h3 className="text-xl font-bold mb-3 text-gray-800">Quantos sinais recebo por dia?</h3>
              <p className="text-gray-600 leading-relaxed">
                Em média, enviamos de 5 a 10 sinais por dia, distribuídos ao longo de 24 horas. A quantidade varia conforme as oportunidades de qualidade identificadas.
              </p>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-lg">
              <h3 className="text-xl font-bold mb-3 text-gray-800">Preciso ter experiência em apostas?</h3>
              <p className="text-gray-600 leading-relaxed">
                Não! Fornecemos todo o material educativo e suporte necessário para iniciantes. Nossos sinais incluem análises detalhadas para você aprender enquanto aposta.
              </p>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-lg">
              <h3 className="text-xl font-bold mb-3 text-gray-800">Qual é a garantia?</h3>
              <p className="text-gray-600 leading-relaxed">
                Oferecemos garantia de 7 dias. Se não estiver satisfeito, devolvemos 100% do seu dinheiro, sem perguntas.
              </p>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-lg">
              <h3 className="text-xl font-bold mb-3 text-gray-800">Como recebo os sinais?</h3>
              <p className="text-gray-600 leading-relaxed">
                Todos os sinais são enviados diretamente no grupo VIP do Telegram. Após o pagamento, você recebe imediatamente o link de acesso.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 px-6 bg-gradient-to-r from-green-600 to-emerald-700 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <MessageCircle size={64} className="mx-auto mb-6" />
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Pronto Para Transformar Suas Apostas?
          </h2>
          <p className="text-xl md:text-2xl mb-8 text-green-100">
            Junte-se a mais de 5.000 membros que já estão lucrando com nossos sinais
          </p>
          <button className="bg-yellow-400 text-green-900 px-12 py-6 rounded-full text-2xl font-bold hover:bg-yellow-300 transition transform hover:scale-105 shadow-2xl">
            Garantir Acesso Vitalício Agora
          </button>
          <p className="mt-6 text-green-100">
            ⚡ Acesso imediato após pagamento • 🔒 Pagamento 100% seguro
          </p>
        </div>
      </section>

      <footer className="bg-gray-900 text-gray-400 py-12 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <div className="flex items-center justify-center gap-2 mb-4">
            <TrendingUp size={28} className="text-green-500" />
            <span className="text-2xl font-bold text-white">SinaisVIP</span>
          </div>
          <p className="mb-4">Sinais profissionais de apostas 24h • Acesso vitalício</p>
          <p className="text-sm">© 2024 SinaisVIP. Todos os direitos reservados.</p>
          <p className="text-xs mt-4 max-w-2xl mx-auto">
            Aviso: Apostas envolvem risco. Aposte com responsabilidade e apenas o que pode perder. Este serviço é educacional e não garante lucros.
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
