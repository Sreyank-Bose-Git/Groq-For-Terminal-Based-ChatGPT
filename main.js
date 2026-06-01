import Groq from "groq-sdk";
import readline from "readline";

const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });
const readLineInterface = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

let chatCompletion;
let prompts = [];
let responses = [];

export async function main() {

  readLineInterface.question("Enter Your Prompt: ", async (prompt) => {
    if(prompt.toLowerCase() === "exit") {
      console.log("Exiting...");
      readLineInterface.close();
      process.exit(0);
    }
    chatCompletion = await getGroqChatCompletion(prompt);
    console.log(chatCompletion.choices[0]?.message?.content);
    prompts.push(prompt);
    responses.push(chatCompletion.choices[0]?.message?.content);

    main();
  });
  
}

export async function getGroqChatCompletion(prompt) {
  return groq.chat.completions.create({
    messages: [
      {
        role: "user",
        content: "Previous Prompts: " + prompts.join("\n") + "\n\n" + "Previous Responses: " + responses.join("\n") + "\n\n" + "Current Prompt: " + prompt,
      },
    ],
    model: "openai/gpt-oss-20b",
  });
}

main();