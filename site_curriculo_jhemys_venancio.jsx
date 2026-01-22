import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Phone, Mail, MapPin, Truck, BarChart, MessageCircle } from "lucide-react";
import { motion } from "framer-motion";

export default function CurriculoJhemys() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 to-blue-900 text-white p-6 md:p-12">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <header className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold">Jhemys Venâncio</h1>
          <p className="text-xl mt-2 text-blue-200">Auxiliar de Tráfego | Operacional & Controle Logístico</p>
          <div className="flex justify-center gap-6 mt-4 text-blue-300 flex-wrap">
            <span className="flex items-center gap-2"><Phone size={18}/> (99) 98439-4613</span>
            <span className="flex items-center gap-2"><Mail size={18}/> jhemysvn@gmail.com</span>
            <span className="flex items-center gap-2"><MapPin size={18}/> Imperatriz - MA</span>
          </div>
        </header>

        <section className="grid md:grid-cols-3 gap-6 mb-12">
          <Card className="bg-white/10 backdrop-blur rounded-2xl shadow-xl">
            <CardContent className="p-6">
              <h2 className="text-2xl font-semibold mb-3">Objetivo</h2>
              <p className="text-blue-100">
                Atuar como Auxiliar de Tráfego, contribuindo com organização, comunicação eficiente,
                controle operacional e acompanhamento de frota, garantindo fluidez e segurança nos processos.
              </p>
            </CardContent>
          </Card>

          <Card className="bg-white/10 backdrop-blur rounded-2xl shadow-xl">
            <CardContent className="p-6">
              <h2 className="text-2xl font-semibold mb-3">Formação</h2>
              <ul className="space-y-2 text-blue-100">
                <li>🎓 Técnico em Eletromecânica – SENAI (2022–2024)</li>
                <li>⚖️ Bacharelado em Direito – FEST (2021–2026)</li>
              </ul>
            </CardContent>
          </Card>

          <Card className="bg-white/10 backdrop-blur rounded-2xl shadow-xl">
            <CardContent className="p-6">
              <h2 className="text-2xl font-semibold mb-3">Diferenciais</h2>
              <ul className="space-y-2 text-blue-100">
                <li>✔ Comunicação clara com equipes e público</li>
                <li>✔ Experiência com relatórios e controle</li>
                <li>✔ Perfil disciplinado e organizado</li>
              </ul>
            </CardContent>
          </Card>
        </section>

        <section className="mb-12">
          <h2 className="text-3xl font-bold mb-6 text-center">Experiência Profissional</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <Card className="bg-white/10 rounded-2xl shadow-xl">
              <CardContent className="p-6">
                <h3 className="text-xl font-semibold">Aço Bom Preço (2024 - Atual)</h3>
                <p className="text-blue-200 mb-2">Técnico em Eletromecânica / Conferente de Produção</p>
                <p className="text-blue-100">
                  Controle de entrada e saída de materiais, emissão de relatórios operacionais,
                  comunicação com setores logísticos, organização de estoque e apoio à gestão.
                </p>
              </CardContent>
            </Card>

            <Card className="bg-white/10 rounded-2xl shadow-xl">
              <CardContent className="p-6">
                <h3 className="text-xl font-semibold">Exército Brasileiro (2022 - 2024)</h3>
                <p className="text-blue-200 mb-2">Soldado Temporário</p>
                <p className="text-blue-100">
                  Organização documental, elaboração de escalas, controle de materiais,
                  atendimento interno e cumprimento rigoroso de normas e procedimentos.
                </p>
              </CardContent>
            </Card>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-3xl font-bold mb-6 text-center">Habilidades-Chave para Auxiliar de Tráfego</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <Card className="bg-white/10 rounded-2xl">
              <CardContent className="p-6 flex flex-col items-center text-center">
                <Truck size={36} className="mb-3" />
                <p>Acompanhamento de Frota (GPS)</p>
              </CardContent>
            </Card>
            <Card className="bg-white/10 rounded-2xl">
              <CardContent className="p-6 flex flex-col items-center text-center">
                <BarChart size={36} className="mb-3" />
                <p>Relatórios de Controle Operacional</p>
              </CardContent>
            </Card>
            <Card className="bg-white/10 rounded-2xl">
              <CardContent className="p-6 flex flex-col items-center text-center">
                <MessageCircle size={36} className="mb-3" />
                <p>Atendimento ao Público (WhatsApp)</p>
              </CardContent>
            </Card>
          </div>
        </section>

        <footer className="text-center">
          <h2 className="text-2xl font-semibold mb-4">Vamos conversar?</h2>
          <p className="text-blue-200 mb-6">Estou pronto para contribuir com sua operação e crescer junto com a empresa.</p>
          <Button className="rounded-2xl text-lg px-8 py-4">Entrar em Contato</Button>
        </footer>
      </motion.div>
    </div>
  );
}
