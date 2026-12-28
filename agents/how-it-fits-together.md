# How it fits together

Ronin Hosted has two places: the Business Lounge, where you manage your account, and your offices, where the work happens.

## The Business Lounge

The Business Lounge is the members' website, at https://hq.roninhosted.com/. Your Top Account and your offices are managed there: renting offices, billing, subscriptions, credits, and add-ons such as Email and Website. No work happens there.

It lists every office you have, each with **Launch** to open it. Each office's page there shows its usage, lease, subscription, size, the people who may sign in to it, its models, and its AI agent manager. An office's size is changed there.

## An office

An office is your own separate machine, where the work happens: your Workspaces, Teams and Agents, Mika, your repositories and files. It runs on a virtual machine of its own, walled off from every other office. It is always on: it keeps working when you close the browser, and you reach it in a browser on your computer or your phone.

You can have one office or several: for example, separate offices for clients, partners and projects, each with its own access.

The office itself holds only how the office works: its Settings.

## A developer's office and an operator's office

A developer builds an application in their own office, with their Agents. It runs on other offices: each client business has an office of its own with the application on it (the operator's office). An office runs one application.

- **Each client office runs on its own.** The application does the work there, with nobody who built it present.
- **Updates come from the developer.** The developer publishes a new version from their own office, then puts it on each client office from the Business Lounge. An office that is not updated stays on its version.
- **The developer's office can open a client office, one way only,** once both sides allow it: under **Office Linkages**, at the foot of the Business Lounge's **Offices** tab, the developer picks their office as **Parent** and the client's as **Child** and presses **Add Linkage** (one way only); and the client office lets offices in with **Incoming Offices** in its Settings (until it does, the linkage says so). It opens within a minute. The section shows when you have two offices or more. The developer can then see, fix and change things there; fixes go into a new version of the application.
- **Clients never see each other's offices,** or the developer's office.
- **Rent for each office is billed from the Business Lounge.**

More on building for clients: [Applications](https://www.roninhosted.com/agents/applications.md).
