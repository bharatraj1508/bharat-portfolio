"use client";

import { TracingBeam } from "../ui/tracing-beam";
import visualai from "../../assets/Projects/visualai.png";
import yoho from "../../assets/Projects/yoho.png";
import cortex from "../../assets/Projects/cortex.png";
import p1 from "../../assets/Projects/p1.png";
import p2 from "../../assets/Projects/p2.png";

export function projects() {
  return (
    <div className="w-full dark:bg-black dark:bg-dot-white/[0.2] bg-dot-black/[0.2]">
      <div className="absolute pointer-events-none inset-0 flex items-center justify-center dark:bg-black  [mask-image:radial-gradient(ellipse_at_center,transparent_20%,black)]"></div>
      <TracingBeam className="px-10 md:px-6">
        <div className="max-w-2xl mx-auto antialiased pt-4 relative">
          {dummyContent.map((item, index) => (
            <div
              key={`content-${index}`}
              className="mb-12 rounded-2xl border border-neutral-200 bg-white/60 p-6 shadow-sm backdrop-blur-sm dark:border-white/[0.12] dark:bg-neutral-950/60 md:p-8"
            >
              <h2 className="bg-black text-white rounded-full text-sm w-fit px-4 py-1 mb-4">
                {item.badge}
              </h2>

              <div className="flex flex-row items-center space-x-4 mb-4">
                <p className="text-xl">{item.title}</p>
                {item.url && (
                  <a href={item.url} target="_blank">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="lucide lucide-paperclip hover:text-blue-500"
                    >
                      <path d="m21.44 11.05-9.19 9.19a6 6 0 0 1-8.49-8.49l8.57-8.57A4 4 0 1 1 18 8.84l-8.59 8.57a2 2 0 0 1-2.83-2.83l8.49-8.48" />
                    </svg>
                  </a>
                )}
              </div>

              <div className="text-sm  prose prose-sm dark:prose-invert">
                {item?.image && (
                  <img
                    src={item.image}
                    alt="project thumbnail"
                    height="1000"
                    width="1000"
                    className="rounded-lg mb-10 object-cover border border-gray-200 shadow-lg"
                  />
                )}
                {item.description}
              </div>
            </div>
          ))}
        </div>
      </TracingBeam>
    </div>
  );
}

const dummyContent = [
  {
    title: "Visual AI",
    description: (
      <>
        <p>
          <strong>Visual AI</strong> turns raw data into finished reports.
          Upload a CSV and it automatically scopes the handful of reports worth
          running, then writes each one with findings, a clear narrative, and
          interactive charts — no prompts, and no chat window.
        </p>
        <br />
        <p>
          Under the hood, a LangChain / LangGraph agent pipeline plans and
          executes the analysis over a FastAPI backend, with Pandas and NumPy
          crunching the data and PostgreSQL for storage. Reports export to PDF
          and ZIP, and every run is fully interactive.
        </p>
      </>
    ),
    badge: "LangChain LangGraph Python Pandas Numpy FastAPI PostgreSQL",
    image: visualai,
    url: "https://visualai.bharatrajverma.dev/",
  },
  {
    title: "Yoho",
    description: (
      <>
        <p>
          <strong>Yoho</strong> is the Creative Ops platform for DTC brands
          winning on Meta. It unifies planning, content briefing, asset
          management, ad launching, and creative analytics in a single
          workspace — plus a built-in creator marketplace — so teams can scale
          content velocity without the tool sprawl of Drive, Notion, and Ads
          Manager.
        </p>
        <br />
        <p>
          Built with Next.js and a Node / Express backend on MongoDB, with
          Stripe billing, direct Meta Ads integration, Postmark for
          transactional email, Shopify app development, and deployments across
          Render and Vercel.
        </p>
      </>
    ),
    badge:
      "Next.js Node.js Express MongoDB Stripe MetaAds Postmark Render Vercel ShopifyDev",
    image: yoho,
    url: "https://joinyoho.com/",
  },
  {
    title: "Cortex",
    description: (
      <>
        <p>
          <strong>Cortex</strong> is an AI creative-intelligence engine that
          analyzes ad creatives at scale. It transcribes and embeds creatives,
          classifies hooks and messaging angles, and generates company intel,
          customer personas, and creative briefs — all while tracking token
          usage and cost per analysis across bulk runs.
        </p>
        <br />
        <p>
          It runs on a Python / FastAPI backend powered by the Gemini LLM, a
          vector database with embeddings for semantic search, and LangChain /
          LangGraph orchestration with LangSmith for observability.
        </p>
      </>
    ),
    badge:
      "Python FastAPI GeminiLLM VectorDB Embeddings LangChain LangGraph LangSmith",
    image: cortex,
    url: "",
  },
  {
    title: "NEMSCAF",
    description: (
      <>
        <p>
          NEMSCAF (Node Express MongoDB) is a Command Line Interface (CLI) tool
          designed to scaffold Node.js, Express, and MongoDB projects
          efficiently. This tool allows developers to generate a boilerplate
          project with customizable features like authentication and data
          validation, ensuring a faster and standardized development process.
        </p>
        <br />

        <div className="bg-gray-100 p-4 rounded-lg shadow-md">
          <h3 className="text-lg font-semibold mb-2">Key Features:</h3>
          <ul className="list-disc list-inside space-y-2">
            <li className="text-gray-700">
              Quick Setup: Generate a fully functional project with just one
              command.
            </li>
            <li className="text-gray-700">
              Customizable Authentication: Choose between JWT (default) or
              PassportJS for user authentication.
            </li>
            <li className="text-gray-700">
              Validation Options: Integrate Joi for request data validation to
              sanitize and structure user input.
            </li>
            <li className="text-gray-700">
              Modular and Scalable Codebase: The boilerplate is designed with
              clean, modular, and scalable architecture.
            </li>
          </ul>
        </div>
      </>
    ),
    badge: "NPM PACKAGE: Node CommanderJs FileSystem(fs) Child_Process",
    image: p1,
    url: "https://www.npmjs.com/package/nemscaf",
  },
  {
    title: "Plan My Trip",
    description: (
      <>
        <p className="text-gray-600 mb-4">
          <strong>Plant My Trip</strong> is a React.js-based web application
          designed to assist users in planning journeys to unfamiliar
          destinations. It provides practical guidance for travelers facing
          challenges like limited knowledge of the area or finding
          accommodations.
        </p>
        <p className="text-gray-600 mb-4">
          The app collects user inputs, such as:
        </p>
        <ul className="list-disc list-inside text-gray-600 mb-4">
          <li>Travel destination</li>
          <li>Duration of stay</li>
          <li>Budget</li>
          <li>Number of travelers</li>
        </ul>
        <p className="text-gray-600 mb-4">
          Based on this information, it generates a tailored travel plan,
          including:
        </p>
        <ul className="list-disc list-inside text-gray-600 mb-4">
          <li>Hotel recommendations that fit the budget</li>
          <li>Day-by-day itineraries for the duration of the stay</li>
        </ul>
        <p className="text-gray-600">
          This app simplifies trip planning by offering personalized travel
          solutions.
        </p>
      </>
    ),
    badge:
      "ReactJs GoogglePlaceAPi GoogleOAuth GoogleGenerativeAI ShadcdnUI AcertinityUI",
    image: p2,
    url: "https://planmytrip-demo.netlify.app/",
  },
];

export default projects;
