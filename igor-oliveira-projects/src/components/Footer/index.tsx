import { LuGithub } from "react-icons/lu"
import * as s from "./styles"
import { FiLinkedin } from "react-icons/fi"
import { HiOutlineMail } from "react-icons/hi"
import { IoHeartSharp } from "react-icons/io5";

export const Footer = () => (
    <s.FooterContainer>
        <s.FooterInfos>
            <div className="d-block">
            <h3>Igor Oliveira</h3>
            <p>Desenvolvedor Front-end</p>
            </div>
            <ul>
                <a href="https://github.com/igoliveira-dev">
                <LuGithub className="icon" color="#99A1AF" size={24} />
                </a>
                <a href="https://www.linkedin.com/in/igor-oliveira-238118384" target="_blank">
                <FiLinkedin className="icon" color="#99A1AF" size={24} />
                </a>
                <a href="mailto:igor.oliveira092005@gmail.com">
                <HiOutlineMail className="icon" color="#99A1AF" size={24} />
                </a>
            </ul>
        </s.FooterInfos>
        <s.CreatedIn>
            <p>Feito com <IoHeartSharp color="#fff" size={16} /> em 2026</p>
        </s.CreatedIn>
    </s.FooterContainer>
)

export default Footer