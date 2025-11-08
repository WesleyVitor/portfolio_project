
import CopyRight from "./Components/CopyRight/CopyRight";
import FeaturedWorks from "./Components/FeaturedWorks/FeaturedWorks";
import Navegation from "./Components/Navegation/Navegation";

import StartContent from "./Components/StartContent/StartContent";


export default function Home() {
  const section_name = "Featured works"
  const works = [
        {
            "id": 1,
            "title": "Software Engineer at Closeer",
            "decription": `
                I have experience in backend development with Python and Django, focusing on building and maintaining 
                robust RESTful APIs for web and mobile applications. I have worked on payment integrations, 
                implementing subscription flows via boleto, PIX, and credit card through Starkbank and Vindi. 
                My work also involves performance optimization, reducing N+1 queries and improving critical endpoints to ensure scalability. 
                I have solid experience with documentation and observability, maintaining up-to-date technical documentation and adding strategic 
                logs for efficient traceability. In terms of architecture and cloud, I have worked with microservices running on Kubernetes and Google Cloud. Additionally, 
                
            `,
            "year": "2023 - Current",
            "tecnologies": "Django | Python"
        },
        {
            "id":2,
            "title":"Entry Level Backend Developer at Bxblue",
            "decription": `
                During a project organized by Finatec called Lift Learning, I had the opportunity to work alongside academia, 
                large companies, and renowned entrepreneurs known for developing innovative solutions. As a entry level developer 
                in the program, I collaborated with a team to build a video contract product that was successfully deployed to 
                production and used by real users to solve real-world problems.
            `,
            "year":"2020",
            "tecnologies":"RubyOnRails | Ruby"
        }
    ]
  const section_name_projects = "Personal Projects"
  const personal_projects = [
        {
            "id": 1,
            "title": "Review Platform",
            "decription": `
                This platform leverages generative AI to create personalized reviews and exercises based on any uploaded PDF document. 
                It features secure authentication using JWT combined with Google OAuth. The backend is powered by FastAPI, while 
                the frontend is built with Next.js, React, and Tailwind CSS, ensuring both high performance and a modern, responsive user experience.
                
            `,
            "year": "",
            "tecnologies": "FastAPI | Python | ReactJs | NextJS | Tailwind CSS | OpenAI SDK | RAG"
        },
        {
            "id":2,
            "title":"NordesteBot",
            "decription": `
                NordesteBot is a web platform that allows the instant creation of chatbots for WhatsApp, 
                powered by LLMs and the RAG architecture. In other words, the bot responds to users using 
                Generative AI, based on a specific and reliable data source provided by you.
            `,
            "year":"",
            "tecnologies":"Flask | Python | RAG | LangChain"
        },
        {
            "id":3,
            "title":"NWC Agent",
            "decription": `
                The agent receives human speech as input and processes it to trigger different tools. By using OpenAI’s Whisper model for transcription and translation, I was able to capture the voice input and pass it to the AI agent. 

                Three tools were created: check balance, pay invoice, and generate invoice. 
            `,
            "year":"",
            "tecnologies":" Python | LangChain | Nostr | NWC | Gradio | Whisper (OpenAI) "
        }
    ]

  
  return (
    <div >
      <Navegation/>
      <StartContent/>
      <FeaturedWorks content={works} section_name={section_name}/>
      <FeaturedWorks content={personal_projects} section_name={section_name_projects}/>
      <CopyRight/>
    </div>
  );
}
