import { OpenAI } from 'openai';

/**
 * Call AI API to generate text
 */
export async function callAI(prompt: string, model?: string): Promise<string> {
  const apiKey = process.env.OPENAI_API_KEY || process.env.GITAI_API_KEY;
  
  if (!apiKey) {
    throw new Error(
      'No API key found. Please set OPENAI_API_KEY or GITAI_API_KEY environment variable.\n' +
      'You can also create a config file: gitai config set aiApiKey <your-key>'
    );
  }
  
  const client = new OpenAI({
    apiKey: apiKey,
  });
  
  try {
    const completion = await client.chat.completions.create({
      model: model || 'gpt-3.5-turbo',
      messages: [
        {
          role: 'system',
          content: 'You are a helpful assistant that helps developers with Git-related tasks.'
        },
        {
          role: 'user',
          content: prompt
        }
      ],
      temperature: 0.7,
      max_tokens: 500,
    });
    
    return completion.choices[0].message.content || '';
  } catch (error: any) {
    if (error.status === 401) {
      throw new Error('Invalid API key. Please check your API key and try again.');
    }
    if (error.status === 429) {
      throw new Error('Rate limit exceeded. Please try again later.');
    }
    throw new Error(`AI API error: ${error.message}`);
  }
}

/**
 * Test AI connection
 */
export async function testAIConnection(model?: string): Promise<boolean> {
  try {
    await callAI('Say "Hello"', model);
    return true;
  } catch (error) {
    return false;
  }
}
