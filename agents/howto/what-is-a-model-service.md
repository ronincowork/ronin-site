# What is a model service?

**Where:** Home › Settings › Model services.

A model service is where a harness gets its AI models from. A harness can use more than one.

- **Native**: the harness's own sign-in, by **Subscription** or **API key**. The models are the ones the harness itself lists.
- **Ronin Gateway**: Ronin's own models. Comes configured.
- **OpenRouter**: your own OpenRouter key, for models from many makers.
- **API key in Ronin key vault**: your own key for a service such as OpenAI or Mistral, or any OpenAI-compatible API.

The page has a tab each for **Ronin Gateway**, **API key in Ronin key vault** and **OpenRouter**. On the last two, **Configure** saves the key and **Model entries** names the models you want offered.

A harness's own page shows the services it can use as stones under **Model services**, each **Connected** or **Not connected**. A harness is offered only the services it can work with.

Keys are saved in the Ronin key vault. Type them only into the form, never into a message to an Agent.

From Ronin's own how-to guide. More: https://www.roninhosted.com/llms.txt
