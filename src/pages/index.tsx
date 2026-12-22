import React, { useState } from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';

export default function Home(): JSX.Element {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const [showResult, setShowResult] = useState(false);

  const quizQuestions = [
    {
      question: 'Qual é seu objetivo principal com robótica humanoide?',
      options: [
        { text: 'Entender conceitos gerais de humanoides', tier: 1.0 },
        { text: 'Conhecer especificamente o Unitree G1', tier: 1.1 },
        { text: 'Operar robôs humanoides', tier: 2.0 },
        { text: 'Operar o Unitree G1', tier: 2.1 },
        { text: 'Programar humanoides em geral', tier: 3.0 },
        { text: 'Programar o Unitree G1', tier: 3.1 },
        { text: 'Dar voz, skills e IA ao G1', tier: 4.0 },
      ],
    },
  ];

  const handleAnswer = (tierScore: number) => {
    const newAnswers = [...answers, tierScore];
    setAnswers(newAnswers);

    if (currentQuestion < quizQuestions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      setShowResult(true);
    }
  };

  const getRecommendedTier = () => {
    return answers[0] || 1.0;
  };

  const resetQuiz = () => {
    setCurrentQuestion(0);
    setAnswers([]);
    setShowResult(false);
  };

  const tierInfo = {
    '1.0': {
      title: 'Tier 1.0: Conhecendo Humanoides',
      color: '#3B82F6',
      link: '/docs/tier1/introducao',
      slogan: '"Descubra o futuro da robótica"',
      benefits: [
        'História e evolução dos humanoides',
        'Principais modelos (Unitree, Tesla, Figure)',
        'Sensores, atuadores e computação',
        'Aplicações práticas no mundo real'
      ],
    },
    '1.1': {
      title: 'Tier 1.1: Conhecendo Unitree G1',
      color: '#2563EB',
      link: '/docs/tier1.1/introducao-g1',
      slogan: '"Mergulhe no G1"',
      benefits: [
        'Hardware detalhado do G1',
        'Especificações técnicas completas',
        'Anatomia e componentes',
        'G1 vs competidores'
      ],
    },
    '2.0': {
      title: 'Tier 2.0: Operando Humanoides',
      color: '#9b59b6',
      link: '/docs/tier2/introducao-operacao',
      slogan: '"Do controle à maestria"',
      benefits: [
        'Interfaces de controle',
        'Segurança e melhores práticas',
        'Calibração e manutenção',
        'Simuladores (Gazebo, Isaac Sim)'
      ],
    },
    '2.1': {
      title: 'Tier 2.1: Operando Unitree G1',
      color: '#8B5CF6',
      link: '/docs/tier2.1/startup-primeiros-passos',
      slogan: '"Domine o G1 na prática"',
      benefits: [
        'Startup e primeiros passos',
        'Controle remoto e app móvel',
        'Caminhada e manipulação',
        'Troubleshooting específico'
      ],
    },
    '4.0': {
      title: 'Tier 4: IA, voz e skills no G1',
      color: '#F59E0B',
      link: '/docs/tier4/introducao-mindon',
      slogan: '"O que existe de verdade em 2026"',
      benefits: [
        'Voz com o SDK oficial (G1 EDU)',
        'Skills para agentes de IA (Unitree RobotSkills)',
        'Aprender por teleoperação e RL',
        'Limites, segurança e privacidade'
      ],
    },
    '3.0': {
      title: 'Tier 3.0: Programando Humanoides',
      color: '#10B981',
      link: '/docs/tier3/introducao-programacao',
      slogan: '"Code o futuro"',
      benefits: [
        'Python e ROS2 avançado',
        'Visão computacional e IA',
        'Navegação autônoma (Nav2)',
        'Manipulação (MoveIt)'
      ],
    },
    '3.1': {
      title: 'Tier 3.1: Programando Unitree G1',
      color: '#059669',
      link: '/docs/tier3.1/introducao-sdk-g1',
      slogan: '"Desenvolva para o G1"',
      benefits: [
        'SDK e API do G1',
        'Controle de baixo nível',
        'Integração ROS2',
        'Projetos customizados'
      ],
    },
  };

  const getTierKey = (tier: number): string => {
    if (tier === 1.0) return '1.0';
    if (tier === 1.1) return '1.1';
    if (tier === 2.0) return '2.0';
    if (tier === 2.1) return '2.1';
    if (tier === 3.0) return '3.0';
    if (tier === 3.1) return '3.1';
    return '4.0';
  };

  return (
    <Layout
      title="Academia de Humanoides"
      description="Democratizando o conhecimento sobre robôs humanoides"
    >
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 via-purple-600 to-orange-500 py-20 text-white">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold mb-4">
            🤖 Academia de Humanoides
          </h1>
          <p className="text-2xl mb-2 text-white/90">
            Domine Robôs Humanoides do Zero ao Avançado
          </p>
          <p className="text-xl mb-8 text-white/80">
            7 Tiers Progressivos • 70+ Módulos • 100% Gratuito
          </p>
          <div className="flex justify-center gap-4 flex-wrap">
            <a
              href="#quiz"
              className="px-8 py-4 bg-white text-blue-600 rounded-lg font-semibold hover:bg-blue-50 transition-all"
            >
              Descobrir Meu Tier
            </a>
            <a
              href="#tiers"
              className="px-8 py-4 bg-transparent border-2 border-white text-white rounded-lg font-semibold hover:bg-white/10 transition-all"
            >
              Ver Todos os Tiers
            </a>
          </div>
        </div>
      </section>

      {/* Atualização dez/2026 */}
      <section id="atualizacao-2026" className="py-12 bg-amber-50 dark:bg-neutral-900 border-y border-amber-200 dark:border-neutral-700">
        <div className="container mx-auto px-4 max-w-4xl">
          <p className="text-sm font-semibold uppercase tracking-wide text-amber-800 dark:text-amber-400 mb-2">
            Atualização · dezembro de 2026
          </p>
          <h2 className="text-3xl font-bold mb-3 text-neutral-900 dark:text-white">
            O curso inteiro passou por revisão em dezembro de 2026
          </h2>
          <p className="text-lg mb-6 text-neutral-700 dark:text-neutral-300">
            Modelos e mercado foram reescritos com referências datadas, e os tutoriais passaram por revisão documental contra os
            manuais e os repositórios oficiais da Unitree, do ROS 2 e da NVIDIA; os exemplos não foram validados num G1 físico. Programar o G1 exige a versão EDU. Para treinar e operar
            humanoides com as ferramentas dos cursos de 2026, siga estas trilhas do INEMA.
            Nunca programou um robô? Comece pelo FTH 0 e siga os cursos na ordem.
          </p>
          <ul className="space-y-2 text-lg">
            <li><a href="https://inematds.github.io/formacao-fth-anatomia-v72/">FTH 0 · O corpo do humanoide: do atuador ao modelo de simulação</a></li>
            <li><a href="https://inematds.github.io/formacao-fth-locomocao-v72/">FTH 1 · Ensinar a andar: locomoção por RL em simulação</a></li>
            <li><a href="https://inematds.github.io/formacao-fth-sim2real-v72/">FTH 2 · Do simulador ao chão: sim-to-real em humanoides</a></li>
            <li><a href="https://inematds.github.io/formacao-fth-corpo-inteiro-v72/">FTH 3 · Corpo inteiro: imitar, teleoperar e obedecer</a></li>
            <li><a href="https://inematds.github.io/formacao-fth-operar-v72/">FTH 4 · Operar um humanoide real: SDK, ROS 2 e segurança</a></li>
            <li><a href="https://inematds.github.io/vla-mastery/">VLA Mastery: a IA que vê, entende e age</a></li>
            <li><a href="https://inematds.github.io/robotica-real2sim/guia/">Real2Sim: da foto da mesa ao gêmeo de simulação</a></li>
            <li><a href="https://inematds.github.io/roadmap2027/guia/#h2032">Roadmap INEMA: quando os robôs chegam ao trabalho físico (2032+)</a></li>
          </ul>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 bg-neutral-50 dark:bg-neutral-900">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-6 text-center max-w-5xl mx-auto">
            <div>
              <div className="text-4xl font-bold text-blue-600 mb-2">7</div>
              <div className="text-neutral-600 dark:text-neutral-400">Tiers Completos</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-purple-600 mb-2">70+</div>
              <div className="text-neutral-600 dark:text-neutral-400">Módulos</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-green-600 mb-2">100%</div>
              <div className="text-neutral-600 dark:text-neutral-400">Gratuito</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-orange-600 mb-2">Open</div>
              <div className="text-neutral-600 dark:text-neutral-400">Código Aberto</div>
            </div>
          </div>
        </div>
      </section>

      {/* Quiz Section */}
      <section id="quiz" className="py-16 bg-white dark:bg-neutral-800">
        <div className="container mx-auto px-4 max-w-3xl">
          <h2 className="text-3xl font-bold text-center mb-8">
            Qual tier é ideal para você?
          </h2>

          {!showResult ? (
            <div className="bg-neutral-50 dark:bg-neutral-900 rounded-2xl p-8">
              <h3 className="text-xl font-bold mb-6">
                {quizQuestions[currentQuestion].question}
              </h3>

              <div className="space-y-3">
                {quizQuestions[currentQuestion].options.map((option, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleAnswer(option.tier)}
                    className="w-full text-left px-6 py-4 bg-white dark:bg-neutral-800 border-2 border-neutral-200 dark:border-neutral-700 rounded-lg hover:border-blue-600 hover:shadow-lg transition-all transform hover:-translate-y-1"
                  >
                    {option.text}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-8 text-white text-center">
              <div className="text-6xl mb-4">🎉</div>
              <h3 className="text-2xl font-bold mb-4">
                Recomendamos: {tierInfo[getTierKey(getRecommendedTier())].title}
              </h3>
              <p className="text-xl mb-6 text-white/90">
                {tierInfo[getTierKey(getRecommendedTier())].slogan}
              </p>
              <div className="flex justify-center gap-4 flex-wrap">
                <Link
                  to={tierInfo[getTierKey(getRecommendedTier())].link}
                  className="px-8 py-4 bg-white text-blue-600 rounded-lg font-semibold hover:bg-blue-50 transition-all"
                >
                  Começar Agora →
                </Link>
                <button
                  onClick={resetQuiz}
                  className="px-8 py-4 bg-transparent border-2 border-white text-white rounded-lg font-semibold hover:bg-white/10 transition-all"
                >
                  Refazer Quiz
                </button>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Tiers Section */}
      <section id="tiers" className="py-16 bg-neutral-50 dark:bg-neutral-900">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-4">
            7 Tiers Progressivos
          </h2>
          <p className="text-center text-neutral-600 dark:text-neutral-400 mb-12 max-w-2xl mx-auto">
            Do conhecimento teórico até IA, voz e skills no G1
          </p>

          {/* Linha 1: Tier 1.0, 2.0, 3.0 */}
          <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto mb-6">
            {['1.0', '2.0', '3.0'].map((tier) => {
              const info = tierInfo[tier];
              const icon = tier === '1.0' ? '🤖' : tier === '2.0' ? '🎮' : '💻';
              return (
                <div
                  key={tier}
                  className="bg-white dark:bg-neutral-800 rounded-xl p-6 shadow-lg border-2 border-transparent hover:border-current transition-all"
                  style={{ color: info.color }}
                >
                  <div className="flex items-center mb-4">
                    <div
                      className="w-12 h-12 rounded-full flex items-center justify-center text-2xl mr-3"
                      style={{ backgroundColor: `${info.color}20` }}
                    >
                      {icon}
                    </div>
                    <div className="text-sm font-bold text-neutral-500 dark:text-neutral-400">
                      Tier {tier}
                    </div>
                  </div>
                  <h3 className="text-lg font-bold mb-2 text-neutral-900 dark:text-neutral-100">
                    {info.title.replace(`Tier ${tier}: `, '')}
                  </h3>
                  <p className="text-sm italic text-neutral-600 dark:text-neutral-400 mb-4">
                    {info.slogan}
                  </p>
                  <ul className="space-y-2 mb-6 text-sm">
                    {info.benefits.map((benefit, idx) => (
                      <li key={idx} className="flex items-start">
                        <span className="mr-2 mt-0.5" style={{ color: info.color }}>✓</span>
                        <span className="text-neutral-700 dark:text-neutral-300">{benefit}</span>
                      </li>
                    ))}
                  </ul>
                  <Link
                    to={info.link}
                    className="block w-full text-center px-4 py-2.5 rounded-lg font-semibold transition-all text-white text-sm"
                    style={{ backgroundColor: info.color }}
                  >
                    {info.link === '#' ? 'Em Breve' : 'Começar →'}
                  </Link>
                </div>
              );
            })}
          </div>

          {/* Linha 2: Tier 1.1, 2.1, 3.1 */}
          <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto mb-6">
            {['1.1', '2.1', '3.1'].map((tier) => {
              const info = tierInfo[tier];
              const icon = tier === '1.1' ? '🤖' : tier === '2.1' ? '🎮' : '💻';
              return (
                <div
                  key={tier}
                  className="bg-white dark:bg-neutral-800 rounded-xl p-6 shadow-lg border-2 border-transparent hover:border-current transition-all"
                  style={{ color: info.color }}
                >
                  <div className="flex items-center mb-4">
                    <div
                      className="w-12 h-12 rounded-full flex items-center justify-center text-2xl mr-3"
                      style={{ backgroundColor: `${info.color}20` }}
                    >
                      {icon}
                    </div>
                    <div className="text-sm font-bold text-neutral-500 dark:text-neutral-400">
                      Tier {tier}
                    </div>
                  </div>
                  <h3 className="text-lg font-bold mb-2 text-neutral-900 dark:text-neutral-100">
                    {info.title.replace(`Tier ${tier}: `, '')}
                  </h3>
                  <p className="text-sm italic text-neutral-600 dark:text-neutral-400 mb-4">
                    {info.slogan}
                  </p>
                  <ul className="space-y-2 mb-6 text-sm">
                    {info.benefits.map((benefit, idx) => (
                      <li key={idx} className="flex items-start">
                        <span className="mr-2 mt-0.5" style={{ color: info.color }}>✓</span>
                        <span className="text-neutral-700 dark:text-neutral-300">{benefit}</span>
                      </li>
                    ))}
                  </ul>
                  <Link
                    to={info.link}
                    className="block w-full text-center px-4 py-2.5 rounded-lg font-semibold transition-all text-white text-sm"
                    style={{ backgroundColor: info.color }}
                  >
                    {info.link === '#' ? 'Em Breve' : 'Começar →'}
                  </Link>
                </div>
              );
            })}
          </div>

          {/* Linha 3: Tier 4.0 - CENTRALIZADO */}
          <div className="flex justify-center mb-6">
            <div
              className="bg-white dark:bg-neutral-800 rounded-xl p-6 shadow-lg border-2 border-transparent hover:border-current transition-all w-full max-w-md"
              style={{ color: tierInfo['4.0'].color }}
            >
              <div className="flex items-center mb-4">
                <div
                  className="w-12 h-12 rounded-full flex items-center justify-center text-2xl mr-3"
                  style={{ backgroundColor: `${tierInfo['4.0'].color}20` }}
                >
                  🧠
                </div>
                <div className="text-sm font-bold text-neutral-500 dark:text-neutral-400">
                  Tier 4.0
                </div>
              </div>
              <h3 className="text-lg font-bold mb-2 text-neutral-900 dark:text-neutral-100">
                {tierInfo['4.0'].title.replace('Tier 4: ', '')}
              </h3>
              <p className="text-sm italic text-neutral-600 dark:text-neutral-400 mb-4">
                {tierInfo['4.0'].slogan}
              </p>
              <ul className="space-y-2 mb-6 text-sm">
                {tierInfo['4.0'].benefits.map((benefit, idx) => (
                  <li key={idx} className="flex items-start">
                    <span className="mr-2 mt-0.5" style={{ color: tierInfo['4.0'].color }}>✓</span>
                    <span className="text-neutral-700 dark:text-neutral-300">{benefit}</span>
                  </li>
                ))}
              </ul>
              <Link
                to={tierInfo['4.0'].link}
                className="block w-full text-center px-4 py-2.5 rounded-lg font-semibold transition-all text-white text-sm"
                style={{ backgroundColor: tierInfo['4.0'].color }}
              >
                {tierInfo['4.0'].link === '#' ? 'Em Breve' : 'Começar →'}
              </Link>
            </div>
          </div>

        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-white dark:bg-neutral-800">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8 max-w-6xl mx-auto">
            <div className="text-center">
              <div className="text-4xl mb-4">🎯</div>
              <h3 className="text-xl font-bold mb-2">100% Gratuito</h3>
              <p className="text-neutral-600 dark:text-neutral-400">
                Todo conteúdo livre e acessível
              </p>
            </div>
            <div className="text-center">
              <div className="text-4xl mb-4">🚀</div>
              <h3 className="text-xl font-bold mb-2">Open Source</h3>
              <p className="text-neutral-600 dark:text-neutral-400">
                Código aberto no GitHub
              </p>
            </div>
            <div className="text-center">
              <div className="text-4xl mb-4">📚</div>
              <h3 className="text-xl font-bold mb-2">Progressivo</h3>
              <p className="text-neutral-600 dark:text-neutral-400">
                Do básico ao avançado, passo a passo
              </p>
            </div>
            <div className="text-center">
              <div className="text-4xl mb-4">🛠️</div>
              <h3 className="text-xl font-bold mb-2">Prático</h3>
              <p className="text-neutral-600 dark:text-neutral-400">
                Aplicações reais e simuladores
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-blue-600 to-purple-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">
            Comece Sua Jornada Hoje
          </h2>
          <p className="text-xl mb-8 text-white/90 max-w-2xl mx-auto">
            De conceitos básicos até IA, voz e skills no G1. 7 tiers completos esperando por você.
          </p>
          <a
            href="#quiz"
            className="inline-block px-8 py-4 bg-white text-blue-600 rounded-lg font-semibold hover:bg-blue-50 transition-all"
          >
            Descobrir Meu Tier →
          </a>
        </div>
      </section>
    </Layout>
  );
}
