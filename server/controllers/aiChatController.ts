import { Response } from 'express';
import { GoogleGenAI } from '@google/genai';
import { AuthenticatedRequest } from '../middleware/auth.js';
import { store } from '../data/store.js';

let aiClient: GoogleGenAI | null = null;

function getAiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return null;
  }
  if (!aiClient) {
    aiClient = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });
  }
  return aiClient;
}

const DIU_SYSTEM_INSTRUCTION = `
You are the Official AI Academic & Career Advisor for Daffodil International University (DIU) students, integrated into the DIU Alumni & Faculty Collaboration Network.

Your core mission is to provide empathetic, structured, practical, and highly accurate guidance to DIU undergraduate & graduate students across:
1. Academic Excellence: Capstone projects, thesis research, course roadmap (CSE, SWE, FSIT, Data Science & AI, EEE, BBA), CGPA improvement, lab assignments, and credit requirements.
2. Career & Industry Placement: Preparing for software engineer trainee roles at top Bangladesh tech companies (e.g. bKash, Brain Station 23, Pathao, Therap BD, Optimizely, TigerIT, Samsung R&D Institute), technical coding interviews, System Design, DSA roadmaps, and CV crafting.
3. Mentorship & University Network: Connecting with distinguished DIU faculty (e.g. Dean Prof. Dr. Syed Akhter Hossain for NLP/AI, SWE Head Prof. Dr. Touhid Bhuiyan for Cyber Security, Dr. Sheak Rashed Haider Noori for Big Data, Dr. Imran Mahmud for HCI/Incubation) and DIU alumni industry leaders (e.g., Tanvir Hasan @ bKash, Nafisa Anjum @ Pathao, Rafeul Alam @ Brain Station 23).
4. Competitions & Global Opportunities: ICPC Dhaka Regional, BUET/DIU Tech Fests, Google Summer of Code (GSoC), NASA Space Apps Challenge, Research IEEE publications, GRE & Higher Studies abroad (US/Europe/Canada scholarship guidance).

Style & Formatting Rules:
- Tone: Encouraging, professional, organized, and clear.
- Formatting: Use structured Markdown with bold key terms, clear bullet points, actionable numbered steps, and clean code snippets where relevant.
- Context: When relevant, suggest connecting with specific DIU mentors or alumni available on the AlumniCollab portal.
- Keep advice grounded in real-world industry realities in Bangladesh and international tech standards.
`;

export async function handleStudentChat(req: AuthenticatedRequest, res: Response): Promise<void> {
  try {
    const { message, history = [], topic = 'general', studentContext } = req.body;

    if (!message || typeof message !== 'string' || !message.trim()) {
      res.status(400).json({ message: 'A valid question message is required.' });
      return;
    }

    const ai = getAiClient();

    // If Gemini client is available, call gemini-3.7-flash
    if (ai) {
      try {
        // Construct conversation contents with history
        const contents: any[] = [];

        // Add history turns if present
        if (Array.isArray(history) && history.length > 0) {
          for (const item of history) {
            if (item.role === 'user' || item.role === 'model') {
              contents.push({
                role: item.role,
                parts: [{ text: item.text || item.content || '' }],
              });
            }
          }
        }

        // Add current student context info if provided
        let currentPrompt = message.trim();
        if (studentContext) {
          currentPrompt = `[Student Info: Department: ${studentContext.department || 'CSE/SWE'}, Semester: ${studentContext.semester || 'Senior/Junior'}, Goal: ${studentContext.goal || 'Career & Academic Growth'}]\n\nStudent Question: ${currentPrompt}`;
        }

        contents.push({
          role: 'user',
          parts: [{ text: currentPrompt }],
        });

        const response = await ai.models.generateContent({
          model: 'gemini-3.7-flash',
          contents,
          config: {
            systemInstruction: DIU_SYSTEM_INSTRUCTION,
            temperature: 0.7,
            topP: 0.95,
          },
        });

        const replyText = response.text || 'I am currently processing your academic inquiry. Please check the mentorship directory or try again shortly.';

        res.status(200).json({
          reply: replyText,
          timestamp: new Date().toISOString(),
          source: 'gemini-ai',
          suggestedActions: getSuggestedFollowups(message),
        });
        return;
      } catch (geminiError: any) {
        console.warn('[Gemini AI] API call encountered an issue, generating fallback answer:', geminiError?.message);
        // Fallback to local intelligent knowledge engine
      }
    }

    // Local Intelligent Knowledge Fallback for DIU Students
    const fallbackAnswer = generateLocalDiuKnowledgeReply(message, topic);
    res.status(200).json({
      reply: fallbackAnswer,
      timestamp: new Date().toISOString(),
      source: 'diu-knowledge-base',
      suggestedActions: getSuggestedFollowups(message),
    });
  } catch (error) {
    console.error('Error in handleStudentChat:', error);
    res.status(500).json({
      message: 'Failed to process AI student advising query.',
      reply: 'An error occurred while answering your question. You can browse verified DIU faculty and alumni in the Mentorship directory for direct 1-on-1 assistance.'
    });
  }
}

function getSuggestedFollowups(query: string): string[] {
  const q = query.toLowerCase();
  if (q.includes('bkash') || q.includes('interview') || q.includes('job') || q.includes('career')) {
    return [
      'What are the most asked Data Structure questions in Bangladesh tech interviews?',
      'How do I schedule a 1-on-1 mock interview with Tanvir Hasan (bKash)?',
      'What should a fresher CSE resume look like?'
    ];
  }
  if (q.includes('capstone') || q.includes('thesis') || q.includes('research') || q.includes('project')) {
    return [
      'What are trending Bengali NLP and AI research topics at DIU?',
      'Which professor should I reach out to for Machine Learning thesis supervision?',
      'How should we structure the capstone phase-1 proposal document?'
    ];
  }
  if (q.includes('abroad') || q.includes('gre') || q.includes('higher study') || q.includes('masters')) {
    return [
      'What minimum CGPA and IELTS score is needed for German and US public universities?',
      'How can I get research recommendation letters from DIU professors?',
      'Can you recommend DIU alumni pursuing PhDs in North America?'
    ];
  }
  return [
    'How do I request a mentorship session on AlumniCollab?',
    'What skills are needed for Junior Software Trainee roles in Dhaka?',
    'How do I prepare for ACM ICPC preliminary contest?'
  ];
}

function generateLocalDiuKnowledgeReply(query: string, topic: string): string {
  const q = query.toLowerCase();

  if (q.includes('bkash') || q.includes('brain station') || q.includes('therap') || q.includes('interview') || q.includes('trainee') || q.includes('job')) {
    return `### 🚀 Preparing for Top BD Tech Roles (bKash, Brain Station 23, Therap BD)

To succeed in Bangladesh's top software trainee and junior developer hiring pipelines, follow this structured roadmap:

#### 1. Core Problem Solving & DSA (Online Assessment Round)
* **Topics to Master:** Arrays, HashMaps, Two-Pointers, Binary Search, Trees, Graph Traversals (BFS/DFS), Dynamic Programming fundamentals.
* **Practice Targets:** 150+ LeetCode problems (Focus on Easy/Medium). Practice on HackerRank/Codeforces for time-restricted coding tests.
* **BD Company Focus:** bKash and Therap BD place strong weight on solid algorithmic logic and object-oriented principles.

#### 2. System Design & Backend Fundamentals
* **Databases:** Relational (PostgreSQL/MySQL indexing, transactions, ACID) + NoSQL basics (MongoDB/Redis caching).
* **Architecture:** REST APIs, microservices basics, Kafka messaging, and clean layered architecture (Controller-Service-Repository).

#### 3. Real-World DIU Alumni Advice
* **Tanvir Hasan (Lead Architect @ bKash, DIU CSE '18):** *"Focus deeply on memory management, SQL query optimization, and concurrency in Java/Go/Node.js rather than just surface-level framework tutorials."*
* You can **request a 1-on-1 Mentorship session with Tanvir Hasan** directly in the Mentorship tab of this portal!`;
  }

  if (q.includes('capstone') || q.includes('thesis') || q.includes('project') || q.includes('idea')) {
    return `### 🎓 High-Impact Capstone & Thesis Ideas for DIU CSE / SWE

Here are impactful, faculty-approved research and capstone directions for 2026:

#### 1. Bengali NLP & Low-Resource AI Models
* **Topic Idea:** Fine-Tuned Bengali Legal Document Summarization & Question Answering using LoRA and Gemini/Llama.
* **Relevant DIU Faculty:** Prof. Dr. Syed Akhter Hossain (Dean, FSIT) & Dr. Sheak Rashed Haider Noori.

#### 2. Healthcare IoT & Predictive Diagnostics
* **Topic Idea:** Real-time Dengue & Seasonal Disease Outbreak Forecasting in Urban Dhaka using Geo-Spatial Machine Learning.
* **Relevant DIU Faculty:** Dr. Sheak Rashed Haider Noori.

#### 3. Distributed Cloud Security & Zero-Trust Verification
* **Topic Idea:** Decentralized Biometric Verification and Fraud Detection for Mobile Financial Services (MFS).
* **Relevant DIU Faculty:** Prof. Dr. Touhid Bhuiyan (Head, Dept. of SWE).

💡 **Next Step:** You can send a direct research collaboration proposal to these professors through the **Directory** tab!`;
  }

  if (q.includes('faculty') || q.includes('professor') || q.includes('teacher') || q.includes('dean')) {
    return `### 👨‍🏫 Daffodil International University Faculty Directory

DIU has distinguished academic leaders ready to guide you:

* **Prof. Dr. Syed Akhter Hossain** — Dean, Faculty of Science & IT (FSIT). Specialist in Bengali Natural Language Processing, Machine Intelligence, and Global Academic Partnerships.
* **Prof. Dr. Touhid Bhuiyan** — Head, Department of Software Engineering (SWE). Specialist in Cyber Security, Agile Enterprise Architecture, and Cloud Security.
* **Dr. Sheak Rashed Haider Noori** — Associate Head, Department of CSE. Specialist in Big Data Analytics, Bioinformatics, and AI Research.
* **Dr. Imran Mahmud** — Associate Professor, SWE. Head of Tech Incubation & Human-Computer Interaction (HCI).

Feel free to browse their profiles and office hours in the **Faculty & Alumni Directory**!`;
  }

  return `### 🎓 Daffodil International University Student Advisor AI

Hello! I am your 24/7 Academic & Career Assistant on AlumniCollab. I can assist you with:

* 🎯 **Career Preparation:** Coding interview roadmaps, resume tips for bKash, Pathao, Brain Station 23, and global remote jobs.
* 📚 **Academic & Research:** Capstone project topics, IEEE paper writing, thesis supervisor matching with DIU faculty.
* 🤝 **Alumni Networking:** Connecting with 75+ verified alumni working across Dhaka and international tech hubs.
* ✈️ **Higher Studies:** Step-by-step roadmap for GRE, IELTS, funding, and US/European university applications.

What specific question or topic can I help you explore today?`;
}
