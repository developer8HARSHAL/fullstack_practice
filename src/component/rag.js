// server/rag.js
import * as dotenv from "dotenv";
dotenv.config();

import { TextLoader } from "langchain/document_loaders/fs/text";
import { RecursiveCharacterTextSplitter } from "langchain/text_splitter";
import { OpenAIEmbeddings } from "@langchain/openai";
import { Chroma } from "@langchain/community/vectorstores/chroma";
import { ChatOpenAI } from "@langchain/openai";
import { RetrievalQAChain } from "langchain/chains";

export async function runRAG(query) {
  const loader = new TextLoader("langchain/elon_musk.txt");
  const docs = await loader.load();

  const splitter = new RecursiveCharacterTextSplitter({
    chunkSize: 500,
    chunkOverlap: 50,
  });
  const chunks = await splitter.splitDocuments(docs);

  const embeddings = new OpenAIEmbeddings();
  const vectorStore = await Chroma.fromDocuments(chunks, embeddings);
  const retriever = vectorStore.asRetriever({ k: 2 });

  const model = new ChatOpenAI({
    modelName: "gpt-3.5-turbo",
    temperature: 0.2,
  });

  const chain = RetrievalQAChain.fromLLM(model, retriever);
  const response = await chain.call({ query });

  return response.text;
}
