import avatar from '../../assets/imgPerfil.jpeg'
import { LinkButton } from '../Link'
import * as s from './styles'
import { LuGithub } from "react-icons/lu";
import { FiLinkedin } from "react-icons/fi";
import { HiOutlineMail } from "react-icons/hi";

const Hero = () => {
    return(
        <>
    <div className='container' id='hero'>
        <s.Avatar src={avatar} alt="" />
        <s.Title><span>Olá, eu sou </span>Igor Oliveira</s.Title>
        <s.Subtitle>Desenvolvedor front-end, React & UI design.</s.Subtitle>
        <s.Description>Desenvolvedor frontend focado em construir aplicações web modernas, performáticas e bem estruturadas. Experiência com React, integração de APIs e gerenciamento de estado, sempre priorizando código limpo, organização e boas práticas. Comprometido em transformar ideias em interfaces funcionais e intuitivas.</s.Description>
    </div>
    <div>
        <s.Buttons>
            <LinkButton destination='#projects' >Ver projetos</LinkButton>
            <LinkButton destination='#contacts'>Entre em contato</LinkButton>
        </s.Buttons>
        <s.Links>
            <a href="https://github.com/igoliveira-dev">
            <LuGithub />
            </a>
            <a href="https://www.linkedin.com/in/igor-oliveira-238118384" target="_blank">
            <FiLinkedin/>
            </a>
            <a href="mailto:igor.oliveira092005@gmail.com">
            <HiOutlineMail />
            </a>
        </s.Links>
    </div>
    </>
    )
}

export default Hero