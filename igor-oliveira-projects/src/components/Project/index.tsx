import { FaExternalLinkAlt } from "react-icons/fa";
import { LuGithub } from "react-icons/lu";

import * as s from "./styles"

type Props = {
    img: string
    title: string
    description: string
    skills: string[]
    code: string
    demo: string
}

export const Project = ({ img, title, description, skills, code, demo }: Props) => (
    <s.ContainerProject>
        <img src={img} alt="Clique para acessar o projeto" />
        <s.CardContent>
            <h3>{title}</h3>
        <p>{description}</p>
        <ul>
            {skills && skills.map((skill, index) => (
            <s.ProjectSkills key={`${skill}-${index}`}>{skill}</s.ProjectSkills>
            ))}
        </ul>
        <s.ButtonsProject>
            <s.ButtonCard href={code} $black={false}><LuGithub fontSize={16} /> <p>Código</p></s.ButtonCard>
            <s.ButtonCard href={demo} $black={true}><FaExternalLinkAlt fontSize={14} /> <p>Demo</p></s.ButtonCard>
        </s.ButtonsProject>
        </s.CardContent>
        
    </s.ContainerProject>
)