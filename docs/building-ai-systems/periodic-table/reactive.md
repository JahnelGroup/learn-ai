---
id: reactive
title: Reactive Family
sidebar_position: 2
---

# Reactive Family (Group 1)

**These elements are "reactive" because small changes produce dramatically different outputs.**

This is the family where actions are taken, from giving instructions to autonomous operation. A single word change in a prompt can completely transform the output. An agent given slightly different goals will take entirely different actions.

| Element | Name | Row | Description |
|---------|------|-----|-------------|
| **Pr** | [Prompts](#pr--prompts) | Primitives | Instructions given to an AI model |
| **Fc** | [Function Calling](#fc--function-calling) | Compositions | When an LLM invokes external tools |
| **Ag** | [Agents](#ag--agents) | Deployment | Autonomous think-act-observe loops |
| **Ma** | [Multi-agent](#ma--multi-agent) | Emerging | Multiple agents collaborating |

---

## Pr — Prompts

**Prompts are the instructions given to an AI model.** They are the fundamental interface between human intent and AI capability. One word change can completely transform output.

### Why Prompting Matters

Prompts are the most accessible and powerful lever you have over AI behavior. Before you reach for complex solutions like fine-tuning or agents, master the act of prompting. Most AI problems are actually prompting problems in disguise.

### Prompt Anatomy

A well-structured prompt typically includes the following:

1. **Role/Persona:** Who the AI should be ("You are an expert code reviewer...")
2. **Context:** Background information the AI needs
3. **Task:** What work you want the AI to do
4. **Format:** How the output should be structured
5. **Constraints:** What to avoid or limits to respect
6. **Examples** (optional): Demonstrations of desired behavior

### Prompting Strategies

| Pattern | Description | When to Use |
|---------|-------------|-------------|
| **Zero-shot** | No examples are provided for the AI to reference | Simple, well-defined tasks where examples would be overkill |
| **Few-shot** | Include a few examples of desired behavior | Complex or ambiguous tasks where misinterpretation is likely |
| **Chain-of-thought (COT)** | Ask model to reason step by step | Math, logic, complex reasoning, counting the number of 'E's in 'seventeen' |
| **Role-based** | Assign a specific persona | Domain expertise, tone control, viewpoint simulation |

### Practical Example

**Weak prompt:**
```
Review this code.
```

**Strong prompt:**
```
You are a senior software engineer conducting a code review.

Review the following Python function for:
1. Potential bugs or edge cases
2. Performance issues
3. Readability improvements

Format your response as:
- BUGS: [list any bugs found]
- PERFORMANCE: [list any performance concerns]
- READABILITY: [list any suggestions]

If a category has no issues, write "None found."

Code to review:
[code here]
```

### Learning Tier Relevance

| Tier | Expectation |
|------|-------------|
| **Foundation** | Write effective prompts with clear structure and identify ways to improve an existing prompt |
| **Practitioner** | Design prompt templates for production systems |
| **Expert** | Optimize prompts for cost, latency, and reliability |

---

## Fc — Function Calling

**Function calling is when an LLM invokes external tools or APIs to take action.** The model decides which function to call and with what parameters, bridging AI reasoning to real-world systems.

### Why Function Calling Matters

When LLMs can invoke functions, they gain additional capabilities on top of text generation. Before, the AI was limited to understanding what you want; with functions, it can accomplish much of this on your behalf.

Defining a function for LLMs to use also provides a repeatable structure and adds a level of determinism that can save you from writing the same prompt again and again requesting the same action.

### How Function Invocation Works

1. You define available functions with schemas (name, description, parameters)
2. User submits a prompt
3. Model decides if a function should be called
4. Model outputs structured function call
5. Your code executes the function
6. Result is fed back to the model
7. Model generates final response

### Function Schema Example

```json
{
  "name": "get_weather",
  "description": "Get the current weather for a location",
  "parameters": {
    "type": "object",
    "properties": {
      "location": {
        "type": "string",
        "description": "City and state, e.g., San Francisco, CA"
      },
      "unit": {
        "type": "string",
        "enum": ["celsius", "fahrenheit"]
      }
    },
    "required": ["location"]
  }
}
```

### Key Considerations

| Aspect | Consideration |
|--------|---------------|
| **Schema design** | Clear descriptions help the model choose the right situations in which to invoke your function |
| **Error handling** | Functions can fail, so insulate function calls with fallback code |
| **Security** | Validate function parameters before execution |
| **Cost** | Each function call burns tokens and can increase latency |

### Common Patterns

- **Single function:** One tool for a specific task
- **Multiple functions:** Model chooses from several tools
  - Example: Prompted to create a diagram, AI chooses the right tool: ASCII, Mermaid, DBML, etc
- **Parallel calls:** Multiple functions called simultaneously
  - Example: Prompted to review code, AI invokes one tool to load the ticket, another to search for relevant documentation
- **Sequential chains:** Output of one function feeds the next
  - Example: Prompted to plan a trip, AI first invokes our weather tool above, and based on the output invokes a search function for relevant activities given that weather

### Learning Tier Relevance

| Tier | Expectation |
|------|-------------|
| **Foundation** | Understand the concept of calling functions and provide everyday examples |
| **Practitioner** | Implement function calling with error handling |
| **Expert** | Design function schemas for complex multi-tool systems |

---

## Ag — Agents

**Agents are autonomous AI systems that use think-act-observe loops.** Given a goal, they plan steps, execute actions (often via function calls), observe results, and iterate until complete.

### Why Agents Matter

Agents represent a shift from AI as a tool to AI as a worker. Instead of asking "help me with this step," you can say "accomplish this goal." The agent figures out what steps to take to accomplish that goal.

### The Agent Loop

```mermaid
flowchart LR
    THINK --> ACT
    ACT --> OBSERVE
    OBSERVE --> THINK
```

1. **Think:** Analyze current state, plan next action
2. **Act:** Execute a function, query, or operation
3. **Observe:** Process the result
4. **Repeat** until goal is achieved or limits reached

### Agent Components

| Component | Purpose |
|-----------|---------|
| **Goal** | What the agent is trying to achieve |
| **Tools** | Functions the agent can call |
| **Memory** | State maintained across steps |
| **Planning** | How the agent decides what to do next |
| **Termination** | When to stop (success, failure, limits) |

### Challenges

- **Runaway loops:** Agent keeps trying without meaningful progress
- **Wrong tool selection:** Agent picks inappropriate actions
- **Context accumulation:** Memory fills up over long runs
- **Cost explosion:** Many iterations = many API calls
- **Unpredictable behavior:** Hard to test all execution paths

### When to Use Agents

**Good fit:**
- Multi-step research tasks
- Tasks requiring iteration and refinement
- Workflows with branching logic
- Operations across multiple systems

**Poor fit:**
- Simple, single-step tasks
- Time-critical operations (agents add latency)
- Tasks requiring guaranteed deterministic behavior
- High-stakes operations without human oversight

### Learning Tier Relevance

| Tier | Expectation |
|------|-------------|
| **Foundation** | Understand the agent concept and workflow loop |
| **Practitioner** | Build agents with tools and termination conditions |
| **Expert** | Design robust agents with error handling and observability |

---

## Ma — Multi-agent

**Multi-agent systems involve multiple AI agents working together, debating, collaborating, and specializing.** Perhaps one agent researches, another writes, and yet another critiques. Emergent capability is able to arise from their rapid coordination and iteration.

### Why Multi-Agent Systems Matter

Some problems are too complex for a single agent with a single perspective. Multi-agent systems can:
- Divide labor among specialists
- Provide checks and balances through debate
- Scale to larger, more complex tasks
- Mirror human team dynamics
- Control context for each agent to limit scope and increase accuracy

### Multi-agent Patterns

| Pattern | Description | Example |
|---------|-------------|---------|
| **Hierarchical** | Manager agent delegates to workers | PM agent prioritizes and assigns tasks to coder and tester agents |
| **Collaborative** | Peers work together on shared goal | Research agent and writing agent co-author a report |
| **Adversarial** | Agents debate or compete | Generator agent vs. critic agent |
| **Pipeline** | Output of one feeds the next | Draft → Edit → Review → Publish |

### Coordination Mechanisms

- **Shared memory:** All agents read/write to a common state
- **Message passing:** Agents communicate directly
- **Orchestrator:** Central agent spawns, retires, and coordinates others
- **Autonomous:** Agents self-organize based on rules

### Challenges

- **Communication overhead:** Agents talking adds latency and cost, or an orchestrator passes full context when it delegates
- **Coordination failures:** Agents working on the same task or on overlapping purposes
- **Debugging complexity:** Harder to trace issues across agents
- **Consistency:** Keeping shared state synchronized
- **Termination:** Knowing when the system is "done"
- **Bloat:** Subagents are spun up for capabilities that a tool call could handle in milliseconds 

### When to Use Multi-agent systems

**Good fit:**
- Complex tasks benefiting from specialization
- Tasks requiring multiple perspectives or review
- Workflows with natural division of labor
- Creative tasks benefiting from iteration

**Poor fit:**
- Simple tasks (overkill)
- Latency-sensitive applications
- When single-agent reliability is already a challenge
- Limited budget (multiplies API costs)

### Current State (Updated November 2026)

Multi-agent systems have moved from early experimentation into pragmatic production use, with clearer consensus on tooling and when *not* to split work across agents:

- **Framework consolidation and maturity:** AutoGen was archived in October 2026 and succeeded by the **Microsoft Agent Framework** (GA since April 2026, unifying AutoGen and Semantic Kernel). **LangGraph** and **CrewAI** (with event-driven Flows) have stabilized in 1.x releases with state checkpointing and human-in-the-loop approvals, alongside provider-native kits such as **Google ADK**, the **OpenAI Agents SDK**, and the **Claude Agent SDK**.
- **Open interoperability:** The **Agent2Agent (A2A)** protocol has become the standard way for agents to discover and talk to each other across service, language, and organizational boundaries (complementing MCP for tools), while in-process agent-as-tool calls remain preferred within a single runtime.
- **Simpler defaults, targeted parallelism:** Teams increasingly fold unnecessary router or specialist subagents back into a single well-tooled agent loop, reserving multi-agent orchestration for genuinely parallel work, isolated contexts (such as separate git worktrees), and adversarial verification.
- **Production infrastructure:** Durable execution engines (e.g., Temporal, Restate) and purpose-built, isolated agent runtimes with checkpoint/restore, per-agent identity, and governance are maturing to address reliability and security—though cost, latency, and coordination overhead still demand careful measurement.

### Learning Tier Relevance

| Tier | Expectation |
|------|-------------|
| **Foundation** | Understand the concept and patterns |
| **Practitioner** | Experiment with multi-agent frameworks |
| **Expert** | Design and deploy multi-agent systems with monitoring |
