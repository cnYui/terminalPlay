import { GoogleGenerativeAI } from '@google/generative-ai';

const API_KEY = import.meta.env.VITE_GOOGLE_API_KEY || '';

if (!API_KEY) {
  console.warn('Gemini API key not found. AI guidance features will be disabled.');
}

const genAI = API_KEY ? new GoogleGenerativeAI(API_KEY) : null;

export interface AIGuidanceRequest {
  challengeId: string;
  userCode: string;
  errorMessage?: string;
  language: string;
}

export interface AIGuidanceResponse {
  suggestion: string;
  hints: string[];
  codeExample?: string;
  explanation: string;
}

class GeminiService {
  private model = genAI?.getGenerativeModel({ model: 'gemini-pro' });

  async getCodeGuidance(challengeId: string, language: string, userCode?: string, errorMessage?: string): Promise<string> {
    if (!this.model) {
      throw new Error('Gemini API not configured');
    }

    const request: AIGuidanceRequest = {
      challengeId,
      userCode: userCode || '',
      errorMessage,
      language
    };

    const prompt = this.buildGuidancePrompt(request);
    
    try {
      const result = await this.model.generateContent(prompt);
      const response = await result.response;
      const text = response.text();
      
      const guidance = this.parseGuidanceResponse(text);
      return `${guidance.suggestion}\n\n提示:\n${guidance.hints.map(h => `• ${h}`).join('\n')}\n\n${guidance.explanation}`;
    } catch (error) {
      console.error('Gemini API error:', error);
      throw new Error('Failed to get AI guidance');
    }
  }

  async getHint(challengeId: string, userCode?: string, language?: string): Promise<string> {
    if (!this.model) {
      throw new Error('Gemini API not configured');
    }

    const prompt = `
作为一个编程导师，为以下挑战提供一个简短的提示（不要直接给出答案）：

挑战ID: ${challengeId}
${userCode ? `用户代码: ${userCode}` : ''}
${language ? `编程语言: ${language}` : ''}

请提供一个简短的提示来帮助用户思考正确的方向，但不要直接给出完整的解决方案。
`;

    try {
      const result = await this.model.generateContent(prompt);
      const response = await result.response;
      return response.text().trim();
    } catch (error) {
      console.error('Gemini API error:', error);
      throw new Error('Failed to get hint');
    }
  }

  async explainError(errorMessage: string, userCode?: string, language?: string): Promise<string> {
    if (!this.model) {
      throw new Error('Gemini API not configured');
    }

    const prompt = `
作为一个编程导师，请解释以下错误并提供修复建议：

错误信息: ${errorMessage}
${userCode ? `用户代码: ${userCode}` : ''}
${language ? `编程语言: ${language}` : ''}

请用简洁明了的中文解释错误原因，并提供具体的修复建议。
`;

    try {
      const result = await this.model.generateContent(prompt);
      const response = await result.response;
      return response.text().trim();
    } catch (error) {
      console.error('Gemini API error:', error);
      throw new Error('Failed to explain error');
    }
  }

  private buildGuidancePrompt(request: AIGuidanceRequest): string {
    return `
作为一个专业的编程导师，请为以下编程挑战提供指导：

挑战ID: ${request.challengeId}
编程语言: ${request.language}
用户代码:
\`\`\`${request.language}
${request.userCode}
\`\`\`

${request.errorMessage ? `错误信息: ${request.errorMessage}` : ''}

请以JSON格式返回指导信息，包含以下字段：
{
  "suggestion": "主要建议（简洁明了）",
  "hints": ["提示1", "提示2", "提示3"],
  "codeExample": "代码示例（可选）",
  "explanation": "详细解释"
}

要求：
1. 使用中文回复
2. 不要直接给出完整答案，而是引导用户思考
3. 提供具体的改进建议
4. 如果有错误，解释错误原因
5. 代码示例应该是部分代码片段，不是完整解决方案
`;
  }

  private parseGuidanceResponse(text: string): AIGuidanceResponse {
    try {
      // 尝试解析JSON响应
      const jsonMatch = text.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        const parsed = JSON.parse(jsonMatch[0]);
        return {
          suggestion: parsed.suggestion || '暂无建议',
          hints: Array.isArray(parsed.hints) ? parsed.hints : [],
          codeExample: parsed.codeExample,
          explanation: parsed.explanation || '暂无详细解释'
        };
      }
    } catch (error) {
      console.warn('Failed to parse JSON response, using fallback');
    }

    // 如果JSON解析失败，返回基本响应
    return {
      suggestion: text.substring(0, 200) + '...',
      hints: ['请检查代码逻辑', '注意边界条件', '考虑算法效率'],
      explanation: text
    };
  }

  isConfigured(): boolean {
    return !!this.model;
  }
}

export const geminiService = new GeminiService();
export default geminiService;