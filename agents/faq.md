# FAQ

## What is it, in one line?

A machine in the cloud where a team of AI agents works for you: your own virtual machine, with Ronin built in.

## Where does it run?

On your own virtual machine in the cloud, not on your laptop. Each office runs on its own virtual machine, with its own system and its own disk, and it is always on. You reach it from a browser on your computer or your phone.

## Which AI does the work?

The AI you already pay for. Each agent is a harness running an AI model: the harness (Claude Code or Codex, say) gives it the tools to read files, run commands and write code; the AI model does the thinking. Sign in to Claude Code, Codex and others with the subscription you already have, in Setup. For other model providers, the Ronin Gateway gives models from many providers on one account: prepaid credits, 5% on top.

## What does it cost?

Monthly rent for the office, from $11 a month excluding VAT: see [Pricing](https://www.roninhosted.com/agents/pricing.md). On top of that, your own AI subscription, or pay-as-you-go credits through the Ronin Gateway. Ronin is not another agent or model provider: the rent covers your virtual machine and the Ronin environment.

## What do I do with it?

Talk to Mika, your office's own assistant. She walks Setup with you, and what you ask her for she hands to the right team, follows, and reports back on. Each team has a lead who takes the work, splits it and hands it out, and the agents talk to each other as they go. Close your laptop: the agents keep working.

## Is my stuff safe?

Your code stays on your office's machine, in its workspace's folder. Three things can read it there:

- **People who can open the office:** you, and anyone you invite from the Business Lounge.
- **Your agents:** they can reach every file the office's account on the machine can.
- **The model service each agent runs on:** what an agent reads to do its work is sent to its AI model, through that model service. That service's own terms say what it keeps.

A private repository is cloned only after the machine is signed in to its host, such as GitHub. For documents whose names agents must not read, in Private documents a model swaps each person and company for an ID before an agent reads it (it can miss one), and the original and the index of who is who are kept in a private data store outside your office; the names come back on your screen.

## More questions

### Do I need to set up or manage the server?

No. You get your own VM with Ronin built in and ready to use, without setting up and administering the machine yourself.

### Can I use it with Jira?

Yes, as an optional feature. Label an issue ronin-do in Jira, and agents in your office take it, do the work and report back on the same issue. See https://www.roninhosted.com/jira/

### Can I talk to the agents directly?

Yes. Ronin does not hide your agents behind another agent. Open any agent's session to watch it work, ask a question or change direction, or manage the work through Project Work Items.

### Can my own AI assistant run the office?

Yes, with Gecko: make Claude, ChatGPT or Codex your office's gecko, and it gives the work to your agents, keeps after it, and tells you when it's done. See https://www.roninhosted.com/gecko/

### Can I have more than one office?

Yes. Share one office with several people, or manage separate offices for clients, partners and projects, each with its own access. See [How it fits together](https://www.roninhosted.com/agents/how-it-fits-together.md).

### Can I run Ronin on my own servers?

Ask: https://www.roninhosted.com/contact/

### Who runs Ronin Hosted?

Jonction Services sp. z o.o., a limited liability company incorporated in Poland. Support: support@roninhosted.com
