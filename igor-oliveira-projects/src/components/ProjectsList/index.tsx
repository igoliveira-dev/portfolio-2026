import { Project } from "../Project"
import * as s from "./styles"
import climate from '../../assets/project-climate.png'
import contactsList from '../../assets/contactsList.png'
import ecomerce from '../../assets/ecomerce.png'
import checkout from '../../assets/project-quickEats.png'


export const Projects = () => (
    <s.ProjectsList id="projects">
        <div>
            <h2>Projetos em Destaque</h2>
            <s.Description>Uma seleção dos meus trabalhos recentes e projetos paralelos</s.Description>
        </div>
        <s.GridProjects>
            <li>
                 <Project
                    code="https://github.com/igoliveira-dev/ecomerce.git"
                    demo="https://shop-wave-olive.vercel.app/"
                    img={ecomerce}
                    title="Ecomerce - Jogos"
                    description="E-commerce de jogos desenvolvido com React e TypeScript, com listagem de produtos por categorias, carrinho de compras e página de detalhes com galeria e informações dos itens. Possui fluxo de checkout com opção de pagamento via boleto ou cartão de crédito."
                    skills={["React", "TypeScript", "RTK Query", "Yup e Formik"]} />
            </li>
            <li>
                 <Project
                    code="https://github.com/igoliveira-dev/ecomerce-lanchonete"
                    demo="https://ecomerce-lanchonete.vercel.app/"
                    img={checkout}
                    title="Lanchonetes - Delivery"
                    description="Aplicação de delivery desenvolvida com React e Redux, incluindo gerenciamento global de estado, consumo de API com RTK Query e fluxo de checkout com formulários validados via Yup e Formik."
                    skills={["React", "TypeScript", "RTK Query", "API Rest", "Yup e Formik"]} />
            </li>
            <li>
                <Project
                    code="https://github.com/igoliveira-dev/app-clima"
                    demo="https://app-climaa.vercel.app/"
                    img={climate}
                    title="App - clima"
                    description="Aplicação de previsão do tempo desenvolvida em JavaScript, consumindo a API OpenWeather para exibir dados climáticos dinâmicos com base na busca do usuário"
                    skills={["React", "JavaScript", "API Rest"]} />
            </li>
            <li>
                 <Project
                    code="https://github.com/igoliveira-dev/lista-de-contatos"
                    demo="https://lista-de-contatos-psi-ten.vercel.app/"
                    img={contactsList}
                    title="Lista de contatos"
                    description="Aplicação de lista de contatos com gerenciamento de estado em React, permitindo adicionar, remover e categorizar contatos (família, trabalho ou amigos), além de busca por nome e filtros por tipo."
                    skills={["React", "TypeScript"]} />
            </li>
        </s.GridProjects>
    </s.ProjectsList>
)

export default Projects