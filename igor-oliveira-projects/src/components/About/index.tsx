import { colors } from "../../styles";
import { About, Skill, Skills, SkillsGrid } from "./styles"
import { MdOutlineColorLens } from "react-icons/md";
import { FaCode } from "react-icons/fa6";
import { PiRocketLaunch } from "react-icons/pi";

export const Section = () => (
    <>
    <About id="about">
        <h2>Sobre Mim</h2>
        <p>Sou um desenvolvedor frontend com mais de 1 ano de experiência criando aplicações web modernas. Trabalho principalmente com React e TypeScript, focado em construir interfaces performáticas, bem estruturadas e com ótima experiência para o usuário.</p>
    </About>
    <About>
        <ul>
            <li>
                <FaCode color={colors.principal} size={32} />
                <h3>Código Limpo</h3>
                <p>Escrevendo código sustentável e escalável seguindo as melhores práticas e padrões modernos.</p>
            </li>
            <li>
                <MdOutlineColorLens color={colors.principal} size={32} />
                <h3>Foco em Design</h3>
                <p>Criando interfaces intuitivas e bonitas que os usuários adoram interagir.</p>
            </li>
            <li>
                <PiRocketLaunch color={colors.principal} size={32} />
                <h3>Performance</h3>
                <p>Construindo aplicações rápidas e otimizadas que entregam experiências excepcionais.</p>
            </li>
        </ul>
    </About>
    <Skills>
            <h2>Habilidades & Tecnologias</h2> 
            <SkillsGrid>
                <div>
                <h3>Frontend Principal</h3>
            <ul>
                <Skill $type="frontend">React</Skill>
                <Skill $type="frontend">Typescript</Skill>
                <Skill $type="frontend">CSS</Skill>
                <Skill $type="frontend">JavaScript</Skill>
                <Skill $type="frontend">Vue.js</Skill>
                <Skill $type="frontend">JQuery</Skill>
            </ul>
            </div>
            <div>
                 <h3>Ferramentas & outros</h3>
            <ul>
                <Skill $type="technology">Git</Skill>
                <Skill $type="technology">Cypress</Skill>
                <Skill $type="technology">Jest</Skill>
                <Skill $type="technology">Figma</Skill>
                <Skill $type="technology">Redux</Skill>
                <Skill $type="technology">React Query</Skill>
            </ul>
            </div>
            </SkillsGrid>
    </Skills>
    </>
)

export default Section