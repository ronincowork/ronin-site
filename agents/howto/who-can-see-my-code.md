# Who can see my code?

Your code stays on your office's machine, in its Workspace's folder. Three things can read it there.

- **People who can open the office.** That is you, and anyone you invite from the Business Lounge. **Appliance Access**, in Settings, chooses which workbenches an invited person is shown. It hides the rest; it is not a lock on the files.
- **Your Agents.** A Workspace's folders tell its Agents where to work. They do not fence them in: an Agent can reach every file the office's account on the machine can.
- **The model service each Agent runs on.** What an Agent reads to do its work is sent to its AI model, through the model service that Agent uses. That service's own terms say what it keeps.

A private repository is cloned only after the machine is signed in to its host, such as GitHub. Whatever an Agent pushes goes to that host.

**Stats**, when it is on, sends numbers only: no code, no file names, no messages, and no Agent, Team or Workspace names.

From Ronin's own how-to guide. More: https://www.roninhosted.com/llms.txt
