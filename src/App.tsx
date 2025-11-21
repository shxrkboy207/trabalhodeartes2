import { Droplet, Leaf, Recycle, AlertTriangle, TreePine, Fish, Heart } from 'lucide-react';
import React from 'react';

function App() {

    const textGlow: React.CSSProperties = {
    textShadow: "0 2px 8px rgba(0,150,255,0.08), 0 0 12px rgba(0,150,255,0.06)",
  };


  return (
    <div className="min-h-screen bg-gradient-to-b from-sky-50 to-green-50">
      
      <header className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-black via-cyan-950 to-blue-950 opacity-10"></div>
        <div
          className="absolute inset-0 bg-cover bg-center blur-sm"
          style={{
            // overlay escuro já controla o escurecimento da imagem
            backgroundImage: "linear-gradient(rgba(0,0,0,0.55), rgba(0,0,0,0.55)), url('https://upload.wikimedia.org/wikipedia/commons/thumb/c/c4/Iguazu_Cataratas2.jpg/330px-Iguazu_Cataratas2.jpg')",
            backgroundBlendMode: "overlay",
            backgroundPosition: "center",
            backgroundSize: "cover",
          }}
        ></div>

        <div className="relative z-10 text-center text-white px-6 max-w-5xl">
          <Droplet className="w-20 h-20 mx-auto mb-6 animate-pulse drop-shadow-2xl" />
          <h1 style={textGlow} className="text-5xl md:text-7xl font-bold mb-6">
            Cataratas de Foz do Iguaçu
          </h1>
-          <p className="text-xl md:text-3xl font-light mb-8">
            Uma Maravilha Natural Brasileira que Precisamos Proteger
          </p>
          <div className="flex items-center justify-center gap-4 mb-8">
            <span className="text-2xl">Trabalho realizado por Kauã Vinicius, Raissa Massaneiro, Victoria Santos, Giovanna Rossi, Emily Catherine, Samuel Santos, Manuela Souza</span>
          </div>
          <div className="h-1 w-32 bg-white mx-auto rounded-full shadow-2xl"></div>
        </div>
      </header>

      
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
              Um Tesouro da Natureza
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              As Cataratas do Iguaçu são uma das maiores maravilhas naturais do mundo
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-16">
            <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
              <Droplet className="w-12 h-12 text-blue-500 mb-4" />
              <h3 className="text-2xl font-bold text-gray-800 mb-3">275 Quedas d'água</h3>
              <p className="text-gray-600 leading-relaxed">
                Um conjunto impressionante de quedas que se estendem por quase 3 quilômetros, com alturas de até 80 metros.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
              <TreePine className="w-12 h-12 text-green-600 mb-4" />
              <h3 className="text-2xl font-bold text-gray-800 mb-3">Biodiversidade Rica</h3>
              <p className="text-gray-600 leading-relaxed">
                <button> <a href='https://cataratasdoiguacu.com.br/'>Visite o site oficial</a></button>
                Lar de mais de 2.000 espécies de plantas e centenas de espécies de animais, incluindo espécies ameaçadas.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
              <Heart className="w-12 h-12 text-red-500 mb-4" />
              <h3 className="text-2xl font-bold text-gray-800 mb-3">Patrimônio Mundial</h3>
              <p className="text-gray-600 leading-relaxed">
                Reconhecidas pela UNESCO como Patrimônio Natural da Humanidade em 1984 e 1986.
              </p>
            </div>
          </div>

          <div className="bg-gradient-to-r from-cyan-500 to-blue-600 rounded-3xl p-12 text-white shadow-2xl mb-12">
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div>
                <h3 className="text-3xl font-bold mb-4">Importância Ecológica</h3>
                <p className="text-lg leading-relaxed mb-4">
                  As Cataratas do Iguaçu são essenciais para o equilíbrio ecológico da região. O Parque Nacional abriga:
                </p>
                <ul className="space-y-3 text-lg">
                  <li className="flex items-start">
                    <Fish className="w-6 h-6 mr-3 mt-1 flex-shrink-0" />
                    <span>Espécies raras como onças-pintadas, antas e mais de 450 espécies de aves</span>
                  </li>
                  <li className="flex items-start">
                    <Leaf className="w-6 h-6 mr-3 mt-1 flex-shrink-0" />
                    <span>Floresta Atlântica preservada, um dos biomas mais ameaçados do planeta</span>
                  </li>
                  <li className="flex items-start">
                    <Droplet className="w-6 h-6 mr-3 mt-1 flex-shrink-0" />
                    <span>Fonte vital de água limpa para milhões de pessoas</span>
                  </li>
                </ul>
              </div>
              <div className="relative">
                <img
                  src="https://www.agricultura.pr.gov.br/sites/default/arquivos_restritos/files/imagem/2021-07/mapa_sub_foz_2.jpg"
                  alt="Natureza preservada"
                  className="rounded-2xl shadow-2xl"
                />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-3xl p-12 shadow-2xl">
            <div className="text-center mb-8">
              <div className="text-6xl mb-4">🐢</div>
              <h3 className="text-3xl font-bold text-gray-800 mb-4">Tartarugas do Rio Iguaçu</h3>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Espécies vulneráveis que dependem do ecossistema saudável das Cataratas
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8 mb-8">
              <div className="bg-gradient-to-br from-green-50 to-teal-50 rounded-2xl p-8">
                <h4 className="text-2xl font-bold text-gray-800 mb-4">Espécies Nativas</h4>
                <p className="text-gray-700 mb-4 leading-relaxed">
                  O Rio Iguaçu abriga várias espécies de tartarugas de água doce, incluindo:
                </p>
                <ul className="space-y-3 text-gray-700">
                  <li className="flex items-start">
                    <span className="mr-3 text-xl">🐢</span>
                    <span><strong>Tigre-d'água:</strong> Tartaruga semi-aquática que vive nas margens do rio</span>
                  </li>
                  <li className="flex items-start">
                    <span className="mr-3 text-xl">🐢</span>
                    <span><strong>Cágado-pescoço-de-cobra:</strong> Espécie endêmica da Bacia do Paraná</span>
                  </li>
                  <li className="flex items-start">
                    <span className="mr-3 text-xl">🐢</span>
                    <span><strong>Tartaruga-do-rio:</strong> Habita águas calmas próximas às quedas</span>
                  </li>
                </ul>
              </div>

              <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-2xl p-8">
                <h4 className="text-2xl font-bold text-gray-800 mb-4">Papel no Ecossistema</h4>
                <p className="text-gray-700 mb-4 leading-relaxed">
                  As tartarugas são indicadores vitais da saúde do rio:
                </p>
                <ul className="space-y-3 text-gray-700">
                  <li className="flex items-start">
                    <span className="mr-3 text-xl">♻️</span>
                    <span>Controlam populações de plantas aquáticas e algas</span>
                  </li>
                  <li className="flex items-start">
                    <span className="mr-3 text-xl">🔄</span>
                    <span>Contribuem para a ciclagem de nutrientes no ecossistema</span>
                  </li>
                  <li className="flex items-start">
                    <span className="mr-3 text-xl">📊</span>
                    <span>Bioindicadores da qualidade da água e saúde ambiental</span>
                  </li>
                </ul>
              </div>
            </div>

            <div className="bg-red-50 border-2 border-red-300 rounded-2xl p-8">
              <h4 className="text-2xl font-bold text-red-800 mb-4 flex items-center">
                <AlertTriangle className="w-8 h-8 mr-3" />
                Ameaças às Tartarugas
              </h4>
              <p className="text-gray-700 mb-4 leading-relaxed">
                A poluição está devastando as populações de tartarugas no Rio Iguaçu:
              </p>
              <div className="grid md:grid-cols-2 gap-6">
                <ul className="space-y-2 text-gray-700">
                  <li><strong>• Ingestão de plástico:</strong> Tartarugas confundem sacolas plásticas com águas-vivas, causando morte por obstrução intestinal</li>
                  <li><strong>• Contaminação química:</strong> Metais pesados acumulam-se nos tecidos, causando doenças e morte</li>
                  <li><strong>• Destruição de ninhos:</strong> Poluição das margens afeta locais de desova</li>
                </ul>
                <ul className="space-y-2 text-gray-700">
                  <li><strong>• Desnutrição:</strong> Peixes contaminados enfraquecem as tartarugas</li>
                  <li><strong>• Doenças:</strong> Água poluída causa infecções de pele e carapaça</li>
                  <li><strong>• Redução drástica:</strong> Populações diminuíram 60% nas últimas décadas</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Threats Section */}
      <section className="py-20 px-6 bg-gradient-to-b from-orange-50 to-red-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <AlertTriangle className="w-16 h-16 text-orange-600 mx-auto mb-4" />
            <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
              Como a Poluição Ameaça as Cataratas
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              A poluição está causando danos irreversíveis ao ecossistema das Cataratas do Iguaçu
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <div className="bg-white rounded-2xl p-8 shadow-lg border-l-4 border-orange-500">
              <h3 className="text-2xl font-bold text-gray-800 mb-4">Poluição da Água</h3>
              <p className="text-gray-600 mb-4 leading-relaxed">
                O Rio Iguaçu recebe toneladas de resíduos diariamente, incluindo:
              </p>
              <ul className="space-y-2 text-gray-600">
                <li>• Plásticos que levam centenas de anos para se decompor</li>
                <li>• Produtos químicos de indústrias e agricultura</li>
                <li>• Esgoto não tratado de áreas urbanas</li>
                <li>• Metais pesados prejudiciais à vida aquática</li>
              </ul>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-lg border-l-4 border-red-500">
              <h3 className="text-2xl font-bold text-gray-800 mb-4">Impactos Devastadores</h3>
              <p className="text-gray-600 mb-4 leading-relaxed">
                As consequências da poluição são graves:
              </p>
              <ul className="space-y-2 text-gray-600">
                <li>• Morte de peixes e outras espécies aquáticas</li>
                <li>• Destruição de habitats naturais</li>
                <li>• Contaminação da água potável</li>
                <li>• Redução da biodiversidade local</li>
              </ul>
            </div>
          </div>

          <div className="bg-gradient-to-r from-orange-600 to-red-600 rounded-3xl p-12 text-white shadow-2xl mb-12">
            <h3 className="text-3xl font-bold mb-6 text-center">Impactos Diretos nas Cataratas</h3>
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h4 className="text-2xl font-bold mb-4">Qualidade da Água</h4>
                <p className="text-lg leading-relaxed mb-4">
                  A poluição afeta diretamente a qualidade da água que cai nas Cataratas:
                </p>
                <ul className="space-y-3">
                  <li className="flex items-start">
                    <span className="mr-3 text-2xl">💧</span>
                    <span>Aumento de turbidez reduz a transparência da água, afetando a beleza natural</span>
                  </li>
                  <li className="flex items-start">
                    <span className="mr-3 text-2xl">🧪</span>
                    <span>Substâncias tóxicas acumulam-se na base das quedas, criando zonas mortas</span>
                  </li>
                  <li className="flex items-start">
                    <span className="mr-3 text-2xl">🦠</span>
                    <span>Proliferação de algas nocivas devido ao excesso de nutrientes (eutrofização)</span>
                  </li>
                  <li className="flex items-start">
                    <span className="mr-3 text-2xl">🌡️</span>
                    <span>Alteração da temperatura da água afeta o ciclo reprodutivo de espécies</span>
                  </li>
                </ul>
              </div>
              <div>
                <h4 className="text-2xl font-bold mb-4">Ecossistema em Perigo</h4>
                <p className="text-lg leading-relaxed mb-4">
                  A cadeia alimentar inteira está sendo comprometida:
                </p>
                <ul className="space-y-3">
                  <li className="flex items-start">
                    <span className="mr-3 text-2xl">🐟</span>
                    <span>Peixes nativos estão desaparecendo devido à contaminação por metais pesados</span>
                  </li>
                  <li className="flex items-start">
                    <span className="mr-3 text-2xl">🦜</span>
                    <span>Aves que dependem do rio para alimentação sofrem com intoxicação</span>
                  </li>
                  <li className="flex items-start">
                    <span className="mr-3 text-2xl">🌿</span>
                    <span>Vegetação ribeirinha morre devido ao solo contaminado</span>
                  </li>
                  <li className="flex items-start">
                    <span className="mr-3 text-2xl">🐆</span>
                    <span>Predadores como onças perdem suas fontes de alimento e água limpa</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-gray-800 to-slate-700 rounded-3xl p-12 text-white shadow-2xl mb-12">
            <h3 className="text-3xl font-bold mb-6 text-center">Como a Poluição "Sobe" até as Cataratas</h3>
            <p className="text-lg text-center mb-10 max-w-3xl mx-auto">
              A poluição não se origina nas Cataratas, ela percorre um longo caminho rio acima, acumulando contaminantes
            </p>

            <div className="grid md:grid-cols-4 gap-6 mb-10">
              <div className="bg-white bg-opacity-10 rounded-xl p-6 backdrop-blur-sm text-center">
                <div className="text-5xl mb-3">1️⃣</div>
                <h4 className="text-xl font-bold mb-3">Nascente do Rio</h4>
                <p className="text-sm">
                  O Rio Iguaçu nasce no estado do Paraná, percorrendo mais de 1.300 km até as Cataratas
                </p>
              </div>
              <div className="bg-white bg-opacity-10 rounded-xl p-6 backdrop-blur-sm text-center">
                <div className="text-5xl mb-3">2️⃣</div>
                <h4 className="text-xl font-bold mb-3">Áreas Urbanas</h4>
                <p className="text-sm">
                  Passa por cidades como Curitiba e região metropolitana, recebendo esgoto e lixo urbano
                </p>
              </div>
              <div className="bg-white bg-opacity-10 rounded-xl p-6 backdrop-blur-sm text-center">
                <div className="text-5xl mb-3">3️⃣</div>
                <h4 className="text-xl font-bold mb-3">Zonas Agrícolas</h4>
                <p className="text-sm">
                  Atravessa extensas áreas agrícolas onde pesticidas e fertilizantes escoam para o rio
                </p>
              </div>
              <div className="bg-white bg-opacity-10 rounded-xl p-6 backdrop-blur-sm text-center">
                <div className="text-5xl mb-3">4️⃣</div>
                <h4 className="text-xl font-bold mb-3">Chegada às Cataratas</h4>
                <p className="text-sm">
                  Toda a poluição acumulada ao longo do percurso chega às Cataratas, concentrando-se nas quedas
                </p>
              </div>
            </div>

            <div className="bg-orange-500 bg-opacity-20 border-2 border-orange-300 rounded-2xl p-8 mb-8">
              <h4 className="text-2xl font-bold mb-4">Efeito Acumulativo</h4>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <p className="mb-4 leading-relaxed">
                    A cada quilômetro percorrido, o rio coleta mais poluentes:
                  </p>
                  <ul className="space-y-2">
                    <li>→ Efluentes domésticos de milhões de pessoas</li>
                    <li>→ Resíduos industriais de centenas de fábricas</li>
                    <li>→ Microplásticos de produtos de higiene e cosméticos</li>
                    <li>→ Óleos e combustíveis de postos e oficinas</li>
                  </ul>
                </div>
                <div>
                  <p className="mb-4 leading-relaxed">
                    O fluxo do rio transporta toda essa contaminação:
                  </p>
                  <ul className="space-y-2">
                    <li>→ Poluentes dissolvidos viajam invisíveis na água</li>
                    <li>→ Resíduos sólidos flutuam até as quedas</li>
                    <li>→ Sedimentos contaminados depositam-se no leito</li>
                    <li>→ Concentração aumenta à medida que o rio avança</li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="bg-red-600 bg-opacity-30 border-2 border-red-400 rounded-2xl p-8">
              <h4 className="text-2xl font-bold mb-4 flex items-center justify-center">
                <AlertTriangle className="w-8 h-8 mr-3" />
                Zonas de Acúmulo nas Cataratas
              </h4>
              <p className="mb-4 leading-relaxed text-center">
                Nas quedas d'água, a poluição se concentra de formas específicas:
              </p>
              <div className="grid md:grid-cols-3 gap-4 text-center">
                <div className="bg-white bg-opacity-10 rounded-lg p-4">
                  <p className="font-bold mb-2">Base das Quedas</p>
                  <p className="text-sm">Poluentes pesados se depositam, criando camadas tóxicas no fundo</p>
                </div>
                <div className="bg-white bg-opacity-10 rounded-lg p-4">
                  <p className="font-bold mb-2">Redemoinhos</p>
                  <p className="text-sm">Lixo flutuante fica preso em círculos de água, formando "ilhas de lixo"</p>
                </div>
                <div className="bg-white bg-opacity-10 rounded-lg p-4">
                  <p className="font-bold mb-2">Névoa da Água</p>
                  <p className="text-sm">Micropartículas contaminadas são lançadas no ar, afetando vegetação próxima</p>
                </div>
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-6 mb-12">
            <div className="bg-white rounded-xl p-6 shadow-lg">
              <div className="text-4xl mb-3 text-center">🏭</div>
              <h4 className="text-xl font-bold text-gray-800 mb-2 text-center">Poluição Industrial</h4>
              <p className="text-gray-600 text-center">
                Despejos de fábricas ao longo do Rio Iguaçu contaminam a água com produtos químicos tóxicos
              </p>
            </div>
            <div className="bg-white rounded-xl p-6 shadow-lg">
              <div className="text-4xl mb-3 text-center">🌾</div>
              <h4 className="text-xl font-bold text-gray-800 mb-2 text-center">Agrotóxicos</h4>
              <p className="text-gray-600 text-center">
                Pesticidas e fertilizantes da agricultura escoam para o rio, causando eutrofização
              </p>
            </div>
            <div className="bg-white rounded-xl p-6 shadow-lg">
              <div className="text-4xl mb-3 text-center">🚮</div>
              <h4 className="text-xl font-bold text-gray-800 mb-2 text-center">Lixo Urbano</h4>
              <p className="text-gray-600 text-center">
                Resíduos sólidos e microplásticos acumulam-se nas margens e na base das quedas
              </p>
            </div>
          </div>

          <div className="bg-white rounded-3xl p-10 shadow-2xl mb-12">
            <h3 className="text-3xl font-bold text-gray-800 mb-6 text-center">Dados Alarmantes</h3>
            <div className="grid md:grid-cols-2 gap-8">
              <div className="border-l-4 border-red-500 pl-6">
                <p className="text-5xl font-bold text-red-600 mb-2">70%</p>
                <p className="text-lg text-gray-700">
                  de redução na população de algumas espécies de peixes nativos nos últimos 20 anos
                </p>
              </div>
              <div className="border-l-4 border-orange-500 pl-6">
                <p className="text-5xl font-bold text-orange-600 mb-2">40km</p>
                <p className="text-lg text-gray-700">
                  de trechos críticos do Rio Iguaçu classificados como altamente poluídos antes de chegar às Cataratas
                </p>
              </div>
              <div className="border-l-4 border-yellow-500 pl-6">
                <p className="text-5xl font-bold text-yellow-600 mb-2">15 ton</p>
                <p className="text-lg text-gray-700">
                  de resíduos plásticos são estimados a entrar no Rio Iguaçu diariamente
                </p>
              </div>
              <div className="border-l-4 border-red-700 pl-6">
                <p className="text-5xl font-bold text-red-700 mb-2">3x</p>
                <p className="text-lg text-gray-700">
                  acima do limite seguro: níveis de coliformes fecais detectados em análises da água
                </p>
              </div>
            </div>
          </div>

          <div className="bg-red-100 border-l-4 border-red-600 p-8 rounded-r-2xl">
            <h4 className="text-2xl font-bold text-red-800 mb-4">Consequências para o Turismo e Economia</h4>
            <p className="text-lg text-gray-800 mb-4">
              A poluição não afeta apenas a natureza, mas também a economia local:
            </p>
            <ul className="space-y-2 text-gray-800">
              <li><strong>• Redução do turismo:</strong> Visitantes evitam áreas poluídas, impactando milhares de empregos</li>
              <li><strong>• Custos de tratamento:</strong> Governos gastam milhões para tratar água contaminada</li>
              <li><strong>• Perda de patrimônio:</strong> As Cataratas podem perder o status de Patrimônio Mundial da UNESCO</li>
              <li><strong>• Impacto na saúde:</strong> Comunidades locais sofrem com doenças transmitidas pela água contaminada</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Recycling Solution Section */}
      <section className="py-20 px-6 bg-gradient-to-b from-green-50 to-emerald-100">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <Recycle className="w-16 h-16 text-green-600 mx-auto mb-4 animate-spin-slow" />
            <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
              A Reciclagem é a Solução
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Cada ação individual faz diferença na preservação do nosso planeta
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-12">
            <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300">
              <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mb-4">
                <span className="text-3xl font-bold text-green-700">1</span>
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-3">Redução de Resíduos</h3>
              <p className="text-gray-600">
                A reciclagem diminui drasticamente a quantidade de lixo que vai para aterros e rios,
                protegendo nossos recursos hídricos.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mb-4">
                <span className="text-3xl font-bold text-blue-700">2</span>
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-3">Economia de Recursos</h3>
              <p className="text-gray-600">
                Reciclar economiza energia, água e matérias-primas naturais, reduzindo a pressão
                sobre ecossistemas como o das Cataratas.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300">
              <div className="bg-teal-100 w-16 h-16 rounded-full flex items-center justify-center mb-4">
                <span className="text-3xl font-bold text-teal-700">3</span>
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-3">Preservação da Vida</h3>
              <p className="text-gray-600">
                Menos poluição significa mais vida selvagem prosperando. Cada item reciclado
                ajuda a proteger espécies ameaçadas.
              </p>
            </div>
          </div>

          <div className="bg-gradient-to-r from-green-600 to-emerald-600 rounded-3xl p-12 text-white shadow-2xl">
            <h3 className="text-3xl font-bold mb-6 text-center">O Que Você Pode Fazer Hoje</h3>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-white bg-opacity-10 rounded-xl p-6 backdrop-blur-sm">
                <h4 className="text-xl font-bold mb-3">Em Casa</h4>
                <ul className="space-y-2">
                  <li>✓ Separe seu lixo reciclável (papel, plástico, vidro, metal)</li>
                  <li>✓ Evite produtos descartáveis de uso único</li>
                  <li>✓ Reutilize embalagens sempre que possível</li>
                  <li>✓ Composte resíduos orgânicos</li>
                </ul>
              </div>
              <div className="bg-white bg-opacity-10 rounded-xl p-6 backdrop-blur-sm">
                <h4 className="text-xl font-bold mb-3">Na Comunidade</h4>
                <ul className="space-y-2">
                  <li>✓ Participe de programas locais de reciclagem</li>
                  <li>✓ Eduque amigos e família sobre a importância da reciclagem</li>
                  <li>✓ Apoie empresas com práticas sustentáveis</li>
                  <li>✓ Participe de mutirões de limpeza de rios e praias</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 px-6 bg-gradient-to-r from-blue-600 via-cyan-600 to-teal-600">
        <div className="max-w-4xl mx-auto text-center text-white">
          <Heart className="w-20 h-20 mx-auto mb-6" />
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Juntos Podemos Fazer a Diferença
          </h2>
          <p className="text-xl md:text-2xl mb-8 leading-relaxed">
            As Cataratas do Iguaçu são um presente da natureza para toda a humanidade.
            Preservá-las é nossa responsabilidade. Comece hoje mesmo a reciclar e a cuidar
            do meio ambiente. O futuro agradece.
          </p>
          <div className="bg-white bg-opacity-20 rounded-2xl p-8 backdrop-blur-sm">
            <p className="text-2xl font-bold mb-2">Lembre-se:</p>
            <p className="text-lg">
              "Não herdamos a Terra de nossos ancestrais, nós a tomamos emprestada de nossos filhos."
            </p>
          </div>
        </div>
      </section>



      <section className="py-12 px-6">
        <div className="max-w-6xl mx-auto">
          <h3 className="text-2xl font-bold text-gray-800 mb-6 text-center">Galeria</h3>
          {(() => {
            const filenames = [
              'WhatsApp Image 2025-10-20 at 09.21.26.jpeg',
              'WhatsApp Image 2025-10-20 at 09.21.27 (1).jpeg',
              'WhatsApp Image 2025-10-20 at 09.21.27.jpeg',
            ];
            return (
              <div className="flex flex-wrap justify-center gap-4">
                {filenames.map((name) => (
                  <img
                    key={name}
                    src={`/imagens/${name}`}
                    alt={name}
                    className="w-56 h-40 object-cover rounded-lg shadow-lg"
                  />
                ))}
              </div>
            );
          })()}
        </div>
      </section>

      <footer className="bg-gray-900 text-white py-12 px-6">
        <div className="max-w-6xl mx-auto text-center">
          <p className="text-gray-400">
            Preserve a natureza. Recicle. Proteja as Cataratas do Iguaçu.
          </p>
          
          <h3 className="text-xl font-bold mt-6 mb-4">Site Oficial</h3>
          <div className="flex justify-center space-x-4">
            <a 
              href="https://cataratasdoiguacu.com.br/" 
              className="text-blue-400 hover:underline"
            >
              Site Oficial das Cataratas do Iguaçu
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
 
export default App;
