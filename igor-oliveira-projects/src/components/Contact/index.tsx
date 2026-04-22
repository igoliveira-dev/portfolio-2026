import * as s from "./styles"
import { FiLinkedin } from "react-icons/fi"
import { HiOutlineMail } from "react-icons/hi"
import { LuGithub } from "react-icons/lu"
import { FaWhatsapp } from "react-icons/fa";
import { colors } from "../../styles"

export const Contact = () => (
    <s.Contacts id="contacts">
        <h2>Entre em Contato</h2>
        <p>Vamos nos conectar e discutir seu próximo projeto</p>
        <ul>
            <li>
                <HiOutlineMail size={32} color={colors.principal} />
                <div>
                    <s.IconName>Email</s.IconName>
                    <s.ContactInfo>igor.oliveira092005@gmail.com</s.ContactInfo>
                </div>
            </li>
             <li>
                <LuGithub size={32} color={colors.principal} />
                <div>
                    <s.IconName>Github</s.IconName>
                    <s.ContactInfo>@igoliveira-dev</s.ContactInfo>
                </div>
            </li>
             <li>
                <FiLinkedin size={32} color={colors.principal} />
                <div>
                    <s.IconName>LinkedIn</s.IconName>
                    <s.ContactInfo>www.linkedin.com/in/igor-oliveira-238118384</s.ContactInfo>
                </div>
            </li>
            <li>
                <FaWhatsapp size={32} color={colors.principal} />
                <div>
                    <s.IconName>Telefone</s.IconName>
                    <s.ContactInfo>+55 (13) 98875-0750</s.ContactInfo>
                </div>
            </li>
        </ul>
    </s.Contacts>
)

export default Contact