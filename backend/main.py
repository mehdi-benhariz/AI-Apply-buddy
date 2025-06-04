from crewai import Agent, Task, LLM
from crewai_tools import SerperDevTool
import os
from dotenv import load_dotenv
import yaml

load_dotenv()


my_llm = LLM(
    model='gemini/gemini-1.5-flash',
    api_key=os.getenv('GOOGLE_API_KEY')
)

os.environ['SERPER_API_KEY'] = os.getenv('SERPER_API_KEY')
serper_tool = SerperDevTool()

base_dir = os.path.dirname(os.path.abspath(__file__))

agent_config_path = os.path.join(base_dir, "agents.yml")
with open(agent_config_path, "r") as f:
    config = yaml.safe_load(f)


search_agent_config = config['agents']['search_agent']
email_writer_agent_config = config['agents']['email_writer']
cover_letter_writer_agent_config = config['agents']['cover_letter_writer']

tools = []
if "serper_tool" in search_agent_config.get("tools", []):
    tools.append(serper_tool)

search_agent = Agent(
    role=search_agent_config["role"],
    goal=search_agent_config["goal"],
    backstory=search_agent_config["backstory"],
    instructions=search_agent_config["instructions"],
    tools=tools,
    llm=my_llm,
    Markdown=search_agent_config.get("markdown", True),
    allow_delegation=search_agent_config.get("allow_delegation", False),
    verbose=search_agent_config.get("verbose", False),
)




# %%
email_writer = Agent(
    role=email_writer_agent_config["role"],
    goal=email_writer_agent_config["goal"],
    backstory=email_writer_agent_config["backstory"],
    instructions=email_writer_agent_config["instructions"],
    llm=my_llm,
    Markdown=email_writer_agent_config.get("markdown", False),
    allow_delegation=email_writer_agent_config.get("allow_delegation", False),
    verbose=email_writer_agent_config.get("verbose", False),
)

cover_letter_writer = Agent(
    role=cover_letter_writer_agent_config["role"],
    goal=cover_letter_writer_agent_config["goal"],
    backstory=cover_letter_writer_agent_config["backstory"],
    instructions=cover_letter_writer_agent_config["instructions"],
    llm=my_llm,
    Markdown=cover_letter_writer_agent_config.get("markdown", False),
    allow_delegation=cover_letter_writer_agent_config.get("allow_delegation", False),
    verbose=cover_letter_writer_agent_config.get("verbose", False),
)


# %%

def get_search_task(company_name, company_url):
    search_task = Task(
        name="company_research",
        description=(
            f"Find key information about {company_name} to help personalize a summer internship application.\n"
            f"Primary source: the company's official website : {company_url}.\n"
            "Focus on extracting:\n"
            "- Company overview\n"
            "- AI-related projects\n"
            "- Cultural or mission-related insights relevant to AI applicants"
        ),
        agent=search_agent,
        expected_output="Structured findings including company overview, AI initiatives and application-specific insights."
)

     
    return search_task
def get_email(company_name, company_url,template):
    
    search_task = get_search_task(company_name, company_url)
    email_writing_task = Task(
    name="email_writing",
    description=(
        f"Using the research findings and the provided email template : {template}, write a personalized internship application email to {company_name}.\n"
        "Do not alter the template or existing text. Only fill in the placeholders with relevant info.\n"
        "Important: Keep each placeholder under 300 characters."
    ),
    agent=email_writer,
    expected_output="A concise, personalized internship application email",
    context_from=[search_task]
)


    search_result = search_agent.execute_task(
        task=search_task,  
    )
    generated_email = email_writer.execute_task(
        task=email_writing_task,
        context={"informations": search_result}
        )
    return generated_email


def get_cover_letter(company_name, company_url, template):
    search_task = get_search_task(company_name, company_url)
    cover_letter_writing_task = Task(
    name="cover_letter_writing",
    description=(
        f"Using the research findings and the provided cover letter template: {template}, write a personalized internship application cover letter to {company_name}.\n"
        "Do not modify the template or existing text. Only fill the placeholders with relevant information.\n"
        "Important: Keep each placeholder under 300 characters."
    ),
    agent=cover_letter_writer,
    expected_output="A concise, personalized internship application cover letter.",
    context_from=[search_task]
)


    search_result = search_agent.execute_task(
        task=search_task,  
    )
    generated_cover_letter = cover_letter_writer.execute_task(
        task=cover_letter_writing_task,
        context={"informations": search_result}
        )
    return generated_cover_letter