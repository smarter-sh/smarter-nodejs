/**
 * The manifest of an LLMClient: an AI application, made of an LLM, its instructions and its tools.
 *
 * See [LLMClient](https://docs.smarter.sh/smarter-resources/smarter-llmclient.html) in the Smarter documentation.
 */

/**
 * The manifest of an LLMClient: an AI application, made of an LLM, its instructions and its tools.
 */
export interface SAMLLMClient {
  /**
   * The version of the manifest's format: smarter.sh/v1.
   */
  apiVersion: string;
  /**
   * The kind of resource that the manifest declares.
   */
  kind: string;
  metadata: SAMLLMClientMetadata;
  spec: SAMLLMClientSpec;
  /**
   * What Smarter reports about the LLMClient. Read only: it is ignored when a manifest is applied.
   */
  status?: SAMLLMClientStatus | null;
  [k: string]: unknown | undefined;
}
/**
 * The name, description, version, tags and annotations of the LLMClient.
 */
export interface SAMLLMClientMetadata {
  /**
   * Annotations, as in Kubernetes: a map of keys to string values that clients and integrations attach to a resource for their own purposes, e.g. to associate it with a resource in another system. A key is an optional DNS-subdomain prefix that names its owner, then a slash and a name of one or more slash-separated segments, e.g. 'acme.com/crm-account-id'. The prefix 'smarter.sh' and its subdomains are reserved for the Smarter Project. Values are strings: unquoted YAML scalars such as true, 42 or dates are converted to strings, and structured data belongs in a JSON string. All annotations together are limited to 256 KiB. The list of one-key maps of older manifests, e.g. [{'acme.com/crm-account-id': 'A-10042'}], is also accepted.
   */
  annotations?: {
    [k: string]: string | undefined;
  } | null;
  /**
   * The purpose of the resource, in fewer than 255 characters.
   */
  description: string | null;
  /**
   * The name of the resource, in snake case, e.g. support_bot. At most 50 characters.
   */
  name: string;
  /**
   * Labels for categorizing and finding resources. Example: ['support', 'english'].
   */
  tags?: string[] | null;
  /**
   * The author's own version of the manifest, as a semantic version, e.g. 0.1.0.
   */
  version: string | null;
  [k: string]: unknown | undefined;
}
/**
 * The settings of the LLMClient.
 */
export interface SAMLLMClientSpec {
  /**
   * The name of the API key that this llmclient uses for authentication. Example: 'my_api_key'. API keys are only necessary for llmclients that are not public facing. This is the name of the API key that is used to authenticate the llmclient with the Smarter API. API keys are issued by an administrator of the Smarter installation and are used to authenticate the llmclient with the Smarter API.
   */
  apiKey?: string | null;
  config: SAMLLMClientSpecConfig;
  /**
   * The slugs of the Extensions whose tools the LLMClient offers the LLM. Example: ['weather', 'calculator']. Extensions are Python packages that a platform administrator installs; each must be installed, enabled and available to your account. See https://docs.smarter.sh/ for more information.
   */
  extensions?: string[] | null;
  /**
   * The names of the Guardrails that protect the LLMClient's prompts. Example: ['pii_redaction_input', 'prompt_injection_keyword_input']. Each must be a Guardrail that you own, or that is shared with you, such as Smarter's built-in guardrails. Input guardrails run on the user's message before it is sent to the LLM, and output guardrails on the LLM's reply before it is returned to the user, in order of their priority. Experimental.
   */
  guardrails?: string[] | null;
  /**
   * The names of the MCPClients whose MCP servers' tools the LLMClient offers the LLM. Example: ['deepwiki']. Each must be an MCPClient that you own, or that is shared with you. Experimental.
   */
  mcpClients?: string[] | null;
  /**
   * The names of existing plugins (Plugin, ApiPlugin, SqlPlugin, WebsearchPlugin, ImageSearchPlugin, SkillPlugin) whose tools the LLMClient offers the LLM. Example: ['image_search']. Each must be a plugin that you own, or that is shared with you. Plugins are a proprietary extensibility model for tool calling and are not the same as OpenAI plugins. See https://docs.smarter.sh/smarter-resources/smarter-llmtool.html for more information.
   */
  plugins?: string[] | null;
  /**
   * Who may see the resource: private or shared. A private resource is visible to its owner only, not even to the admins of the owner's account. A shared resource is also visible to the members of the owner's account, and of the accounts that it shares its resources with. Optional. The default is private, so applying a manifest without it makes the resource private. Only the Smarter account's own resources default to shared. Example: shared.
   */
  sharing?: ("private" | "shared") | null;
  /**
   * The names of the Vectorsearches that the LLMClient offers the LLM, each as a tool that searches the documents of its Vectorstore. Example: ['stackademy_handbook']. Each must be a Vectorsearch that you own, or that is shared with you. The LLM calls one with a search query of its own, and answers from the passages that it returns.
   */
  vectorsearches?: string[] | null;
  [k: string]: unknown | undefined;
}
/**
 * The LLMClient's prompt, look, authentication and optional features.
 */
export interface SAMLLMClientSpecConfig {
  /**
   * Things that the LLM may do outside the chat, through the channels that the platform's operator set up, e.g. send an email to the addresses that the manifest gives. The LLM writes only what each one says. Without it, the LLM takes no actions.
   */
  actions?: SAMLLMClientSpecConfigActions | null;
  /**
   * Other LLMClients that the LLM may ask a question, each as a tool, e.g. a department's assistant. Each answers as its owner, with its own tools, guardrails and budgets, and is charged for its answer. Without it, the LLM asks no other LLMClient.
   */
  agents?: SAMLLMClientSpecConfigAgents | null;
  /**
   * Tool calls that an approver of the account must allow before they run, and who the approvers are. The prompt waits for the decision, and finishes when it comes. Without it, the account's admins approve the calls that the tools' own resources require them to.
   */
  approval?: SAMLLMClientSpecConfigApproval | null;
  /**
   * How the deployed LLMClient recognizes the users of the application that embeds its chat, so that each has chat sessions of their own. Without it, every chat session is anonymous.
   */
  authentication?: SAMLLMClientSpecConfigAuthentication | null;
  /**
   * How a long conversation is kept within what the LLM may read: the results of old tool calls are cleared, then the older turns are summarized, and the requests send the summary in their place, with the latest turns word for word. Without it, compaction is on, with its defaults and the platform's budget of tokens.
   */
  compaction?: SAMLLMClientSpecConfigCompaction | null;
  /**
   * An A/B test of the LLMClient: its prompt settings, the control, against variants that change some of them, side by side or split between chat sessions. Smarter reports which people liked better, and never applies the winner itself.
   */
  experiment?: SAMLLMClientSpecConfigExperiment | null;
  /**
   * How the people who chat with the LLMClient say whether they like an answer. Without it, the chat doesn't ask.
   */
  feedback?: SAMLLMClientSpecConfigFeedback | null;
  /**
   * The name of an Interview, a survey or a quiz, that the chat holds with each person before it chats freely. Smarter asks its steps, and the LLM chats once it is over.
   */
  interview?: string | null;
  /**
   * Images, speech, transcription and attachments: lets the LLM create or edit an image and read a text aloud, and adds a microphone and file attachments to the chat. The manifest chooses each one's settings. Without it, the LLM makes no media, and the chat takes no recordings or files.
   */
  media?: SAMLLMClientSpecConfigMedia | null;
  /**
   * Facts that a visitor tells the LLMClient, which it remembers in their later chat sessions. Only visitors whose page says that they agreed to it are remembered. Without it, Smarter remembers nothing between chat sessions.
   */
  memory?: SAMLLMClientSpecConfigMemory | null;
  /**
   * A profile of each visitor's tastes, learned from their likes and dislikes, that the LLMClient uses to choose what it shows them next. Only visitors whose page says that they agreed to it are profiled. Without it, Smarter keeps no profiles.
   */
  profile?: SAMLLMClientSpecConfigProfile | null;
  prompt: SAMLLMClientSpecConfigPrompt;
  /**
   * The look of the LLMClient's chat, in the Smarter workbench and on every page that embeds it: its logo, background image, fonts and colors. See https://docs.smarter.sh/smarter-resources/llmclient/styles.html
   */
  styles?: SAMLLMClientSpecConfigStyles | null;
  [k: string]: unknown | undefined;
}
/**
 * The actions that the LLM may take on its own: sending an email, or posting to Slack.
 *
 * Example:
 *
 * ```
 * actions:
 *   email:
 *     to:
 *       - registrar@example.com
 *     subjectPrefix: "[Stackademy]"
 *   slack:
 *     channel: registrar
 *   maxPerConversation: 3
 * ```
 */
export interface SAMLLMClientSpecConfigActions {
  /**
   * Lets the LLM send an email, whose subject and text it writes, to the addresses that the manifest gives, through the platform's email service.
   */
  email?: SAMLLMClientSpecConfigActionsEmail | null;
  /**
   * How many actions the LLM may take in one conversation, of every kind together. A call past it is refused. 3 by default, at most 20. Example: 1.
   */
  maxPerConversation?: number;
  /**
   * Lets the LLM post a message, whose text it writes, to the Slack channel that the manifest gives, one of those that the platform's operator allows.
   */
  slack?: SAMLLMClientSpecConfigActionsSlack | null;
  [k: string]: unknown | undefined;
}
/**
 * The recipients of the emails that the LLM may send.
 *
 * Example:
 *
 * ```
 * email:
 *   to:
 *     - registrar@example.com
 *   subjectPrefix: "[Stackademy]"
 * ```
 */
export interface SAMLLMClientSpecConfigActionsEmail {
  /**
   * Text that starts the subject of every email, before the LLM's, at most 60 characters. Example: '[Stackademy]'.
   */
  subjectPrefix?: string;
  /**
   * The addresses that every email goes to. The LLM can't change them. Example: ['registrar@example.com'].
   *
   * @minItems 1
   */
  to: [string, ...string[]];
  [k: string]: unknown | undefined;
}
/**
 * The Slack channel to which the LLM may post.
 *
 * The channel must be one of the platform's `SMARTER_SUBSYSTEM_SLACK_ACTION_CHANNELS`, which the operator lists:
 * the bot token is the platform's, so a manifest can't choose where it posts.
 *
 * Example:
 *
 * ```
 * slack:
 *   channel: registrar
 * ```
 */
export interface SAMLLMClientSpecConfigActionsSlack {
  /**
   * The Slack channel, by name, with or without its #, that every message goes to. It must be one of the channels that the platform's operator allows. The LLM can't change it. Example: 'registrar'.
   */
  channel: string;
  [k: string]: unknown | undefined;
}
/**
 * The LLMClients that this one can call as tools, and how often.
 *
 * Example:
 *
 * ```
 * agents:
 *   llmClients:
 *     - name: stackademy_registrar
 *   maxPerConversation: 3
 * ```
 */
export interface SAMLLMClientSpecConfigAgents {
  /**
   * The LLMClients that the LLM may ask, each as a tool, at most 10. Each answers with its own tools, guardrails and budgets, and is charged for its answer.
   *
   * @minItems 1
   * @maxItems 10
   */
  llmClients:
    | [SAMLLMClientSpecConfigAgentsLLMClient]
    | [SAMLLMClientSpecConfigAgentsLLMClient, SAMLLMClientSpecConfigAgentsLLMClient]
    | [
        SAMLLMClientSpecConfigAgentsLLMClient,
        SAMLLMClientSpecConfigAgentsLLMClient,
        SAMLLMClientSpecConfigAgentsLLMClient,
      ]
    | [
        SAMLLMClientSpecConfigAgentsLLMClient,
        SAMLLMClientSpecConfigAgentsLLMClient,
        SAMLLMClientSpecConfigAgentsLLMClient,
        SAMLLMClientSpecConfigAgentsLLMClient,
      ]
    | [
        SAMLLMClientSpecConfigAgentsLLMClient,
        SAMLLMClientSpecConfigAgentsLLMClient,
        SAMLLMClientSpecConfigAgentsLLMClient,
        SAMLLMClientSpecConfigAgentsLLMClient,
        SAMLLMClientSpecConfigAgentsLLMClient,
      ]
    | [
        SAMLLMClientSpecConfigAgentsLLMClient,
        SAMLLMClientSpecConfigAgentsLLMClient,
        SAMLLMClientSpecConfigAgentsLLMClient,
        SAMLLMClientSpecConfigAgentsLLMClient,
        SAMLLMClientSpecConfigAgentsLLMClient,
        SAMLLMClientSpecConfigAgentsLLMClient,
      ]
    | [
        SAMLLMClientSpecConfigAgentsLLMClient,
        SAMLLMClientSpecConfigAgentsLLMClient,
        SAMLLMClientSpecConfigAgentsLLMClient,
        SAMLLMClientSpecConfigAgentsLLMClient,
        SAMLLMClientSpecConfigAgentsLLMClient,
        SAMLLMClientSpecConfigAgentsLLMClient,
        SAMLLMClientSpecConfigAgentsLLMClient,
      ]
    | [
        SAMLLMClientSpecConfigAgentsLLMClient,
        SAMLLMClientSpecConfigAgentsLLMClient,
        SAMLLMClientSpecConfigAgentsLLMClient,
        SAMLLMClientSpecConfigAgentsLLMClient,
        SAMLLMClientSpecConfigAgentsLLMClient,
        SAMLLMClientSpecConfigAgentsLLMClient,
        SAMLLMClientSpecConfigAgentsLLMClient,
        SAMLLMClientSpecConfigAgentsLLMClient,
      ]
    | [
        SAMLLMClientSpecConfigAgentsLLMClient,
        SAMLLMClientSpecConfigAgentsLLMClient,
        SAMLLMClientSpecConfigAgentsLLMClient,
        SAMLLMClientSpecConfigAgentsLLMClient,
        SAMLLMClientSpecConfigAgentsLLMClient,
        SAMLLMClientSpecConfigAgentsLLMClient,
        SAMLLMClientSpecConfigAgentsLLMClient,
        SAMLLMClientSpecConfigAgentsLLMClient,
        SAMLLMClientSpecConfigAgentsLLMClient,
      ]
    | [
        SAMLLMClientSpecConfigAgentsLLMClient,
        SAMLLMClientSpecConfigAgentsLLMClient,
        SAMLLMClientSpecConfigAgentsLLMClient,
        SAMLLMClientSpecConfigAgentsLLMClient,
        SAMLLMClientSpecConfigAgentsLLMClient,
        SAMLLMClientSpecConfigAgentsLLMClient,
        SAMLLMClientSpecConfigAgentsLLMClient,
        SAMLLMClientSpecConfigAgentsLLMClient,
        SAMLLMClientSpecConfigAgentsLLMClient,
        SAMLLMClientSpecConfigAgentsLLMClient,
      ];
  /**
   * How many questions the LLM may ask the LLMClients in one conversation, all of them together. A question past it is refused. 3 by default, at most 20. Example: 5.
   */
  maxPerConversation?: number;
  [k: string]: unknown | undefined;
}
/**
 * Another LLMClient, which this one can call as a tool.
 *
 * Example:
 *
 * ```
 * - name: stackademy_registrar
 *   description: Knows the course catalog, and which courses have seats left.
 * ```
 */
export interface SAMLLMClientSpecConfigAgentsLLMClient {
  /**
   * The account that the LLMClient belongs to, e.g. a department's, which this LLMClient's owner must be able to read. Example: '2718-2818-0002'.
   */
  accountNumber?: string | null;
  /**
   * What the LLM reads about the LLMClient, to decide when to ask it. The LLMClient's own description by default. Example: 'Knows which courses have seats left.'
   */
  description?: string | null;
  /**
   * The name of the LLMClient that the LLM may ask. Without accountNumber, the nearest LLMClient of that name in the owner's account tree. Example: 'stackademy_registrar'.
   */
  name: string;
  [k: string]: unknown | undefined;
}
/**
 * The tool calls that wait for a person's approval, and who can give it.
 *
 * Example:
 *
 * ```
 * approval:
 *   tools:
 *     - issue_refund
 *     - send_*
 *   approvers:
 *     - jane_doe
 *   expiresAfterHours: 24
 * ```
 */
export interface SAMLLMClientSpecConfigApproval {
  /**
   * The usernames of the users of the LLMClient's account who may approve or deny its calls. Without them, the account's admins may. Nobody approves their own request. Example: ['jane_doe'].
   */
  approvers?: string[];
  /**
   * How long a request waits for an approver before it expires, and its call is denied. 24 by default, at most 720. Example: 4.
   */
  expiresAfterHours?: number;
  /**
   * Glob patterns of the names of the tools whose every call waits for an approver, whatever resource offers them: a plugin's name, an Extension's or an MCP server's tool. Example: ['issue_refund', 'send_*'].
   */
  tools?: string[];
  [k: string]: unknown | undefined;
}
/**
 * How an LLMClient identifies the people who chat with it.
 *
 * Example:
 *
 * ```
 * authentication:
 *   mode: optional
 *   secret: my_chat_signing_secret
 * ```
 *
 * or, with an identity provider:
 *
 * ```
 * authentication:
 *   mode: required
 *   issuer: https://login.example.com/
 *   audience: my-application
 * ```
 */
export interface SAMLLMClientSpecConfigAuthentication {
  /**
   * The audience of your users' tokens, their aud claim, e.g. your application's client id with the identity provider. A token for anyone else is refused. Required with issuer. Example: my-application.
   */
  audience?: string | null;
  /**
   * The https url of the identity provider that issues your users' tokens, exactly as it is in their iss claim. Smarter reads the provider's public keys from its OpenID Connect configuration. Requires audience. Example: https://login.example.com/.
   */
  issuer?: string | null;
  /**
   * How the chat treats people who are not signed in. anonymous, the default: every chat session is anonymous. optional: a session is authenticated if the page that embeds the chat says who its user is, and anonymous otherwise. required: the chat answers only users whom the page identifies. Example: optional.
   */
  mode?: "anonymous" | "optional" | "required";
  /**
   * The name of the Secret that your application's backend signs its users' tokens with, with the HS256 algorithm. Its value is at least 32 characters. Set either secret or issuer, unless mode is anonymous. Example: my_chat_signing_secret.
   */
  secret?: string | null;
  [k: string]: unknown | undefined;
}
/**
 * When the earlier turns of a long conversation are summarized, and by which model.
 *
 * Example:
 *
 * ```
 * compaction:
 *   maxContextTokens: 64000
 *   threshold: 0.8
 *   keepRecentTurns: 2
 *   model: gpt-5-mini
 *   instructions: Keep every course code and price that the student asked about.
 * ```
 */
export interface SAMLLMClientSpecConfigCompaction {
  /**
   * Clears the results of old tool calls before anything is summarized: the LLM reads that the result was cleared, and may call the tool again. False keeps them until their turns are summarized. True by default. Example: false.
   */
  clearToolResults?: boolean;
  /**
   * Compacts a long conversation before it passes the budget: the results of old tool calls are cleared, then the older turns are summarized. False cuts the oldest turns instead, without a summary. True by default. Example: false.
   */
  enabled?: boolean;
  /**
   * What the summaries must keep, in addition to what every summary keeps: the person's goals, the facts and numbers they gave, the decisions, and what is still open. Example: 'Keep every course code and price that the student asked about.'
   */
  instructions?: string | null;
  /**
   * How many of the latest turns (a person's message, and everything that answers it) a compaction keeps word for word, with their tool results. Fewer are kept when they alone pass the budget. 2 by default, at most 20. Example: 3.
   */
  keepRecentTurns?: number;
  /**
   * The most tokens of the conversation that one request sends the LLM. More keeps more of a long chat word for word, and costs more per prompt. The model's context window, less its answer's tokens, is the most that it can be. The platform's SMARTER_LLM_MAX_CONTEXT_TOKENS by default. At least 2000. Example: 64000.
   */
  maxContextTokens?: number | null;
  /**
   * The model that writes the summaries, one of the LLMClient's Provider's models, e.g. a smaller and cheaper one. The LLMClient's own model by default. Example: 'gpt-5-mini'.
   */
  model?: string | null;
  /**
   * The share of maxContextTokens at which the conversation is compacted. 0.8 by default, from 0.5 to 0.95. Example: 0.75.
   */
  threshold?: number;
  [k: string]: unknown | undefined;
}
/**
 * An A/B test, which compares variants of the LLMClient's prompt settings.
 *
 * Example:
 *
 * ```
 * experiment:
 *   name: luna_vs_sol
 *   mode: split
 *   variants:
 *     - name: b
 *       weight: 50
 *       prompt:
 *         defaultModel: gpt-6-sol
 *         defaultTemperature: 0.3
 * ```
 */
export interface SAMLLMClientSpecConfigExperiment {
  /**
   * 'sideBySide': a share of the person's messages get two answers, the control's and a variant's, unnamed and in random order, and the person picks the better one. 'split': each new chat session is answered by the control or one variant, chosen by the variants' weights, and keeps it.
   */
  mode: "sideBySide" | "split";
  /**
   * The experiment's name. A new name starts a new experiment, whose results are counted from the start, and the old experiment's results stay readable. Example: luna_vs_sol.
   */
  name: string;
  /**
   * How many messages are answered twice. Only with a side-by-side experiment.
   */
  sideBySide?: SAMLLMClientSpecConfigExperimentSideBySide | null;
  /**
   * The variants that the control is compared with. Side by side, each sampled message compares the control with one of them, chosen at random.
   *
   * @minItems 1
   */
  variants: [SAMLLMClientSpecConfigExperimentVariant, ...SAMLLMClientSpecConfigExperimentVariant[]];
  [k: string]: unknown | undefined;
}
/**
 * How many messages of a side-by-side experiment are answered twice.
 *
 * Example:
 *
 * ```
 * sideBySide:
 *   percent: 10
 * ```
 */
export interface SAMLLMClientSpecConfigExperimentSideBySide {
  /**
   * The share of a person's messages, in percent, that get two answers to choose from. Each of them costs about twice as much as a message with one answer. 10 by default. Example: 10.
   */
  percent?: number;
  [k: string]: unknown | undefined;
}
/**
 * One variant of an experiment, and its share of the conversations.
 *
 * Example:
 *
 * ```
 * - name: b
 *   weight: 50
 *   prompt:
 *     defaultModel: gpt-6-sol
 * ```
 */
export interface SAMLLMClientSpecConfigExperimentVariant {
  /**
   * The variant's name, which the report shows. Any name but 'a', the control's. Example: b.
   */
  name: string;
  prompt: SAMLLMClientSpecConfigExperimentPrompt;
  /**
   * The percentage of new chat sessions that the variant answers. The control answers the rest. Only in a split experiment. Example: 50.
   */
  weight?: number | null;
  [k: string]: unknown | undefined;
}
/**
 * The settings of spec.config.prompt that the variant changes: provider, defaultModel, defaultSystemRole, defaultTemperature and defaultMaxTokens.
 */
export interface SAMLLMClientSpecConfigExperimentPrompt {
  /**
   * The most tokens of the variant's answers. Example: 1024.
   */
  defaultMaxTokens?: number | null;
  /**
   * The variant's model. Example: gpt-6-sol.
   */
  defaultModel?: string | null;
  /**
   * The variant's system prompt, in place of the control's whole system prompt.
   */
  defaultSystemRole?: string | null;
  /**
   * The variant's temperature. Example: 0.3.
   */
  defaultTemperature?: number | null;
  /**
   * The variant's LLM provider. Example: openai.
   */
  provider?: string | null;
  [k: string]: unknown | undefined;
}
/**
 * How a person rates the LLM's answers.
 *
 * Example:
 *
 * ```
 * feedback:
 *   buttons: true
 *   swipe: true
 * ```
 */
export interface SAMLLMClientSpecConfigFeedback {
  /**
   * Shows a like and a dislike button beneath each of the LLM's answers. False by default. Example: true.
   */
  buttons?: boolean;
  /**
   * Lets people drag one of the LLM's answers to the right to like it, or to the left to dislike it, with a finger or a pen. A mouse's drag selects text, so a device whose main pointer is a mouse shows the buttons instead. Turn on buttons too, for the people who use a screen reader on a phone. False by default. Example: true.
   */
  swipe?: boolean;
  [k: string]: unknown | undefined;
}
/**
 * The images, speech, transcription and attachments of a chat.
 *
 * Example:
 *
 * ```
 * media:
 *   images:
 *     size: 1024x1024
 *     quality: low
 *   speech:
 *     voice: alloy
 *   transcription: {}
 *   attachments: {}
 *   maxPerConversation: 3
 * ```
 */
export interface SAMLLMClientSpecConfigMedia {
  /**
   * Lets the person attach files to their messages: images, which the LLM sees, and documents and recordings, whose text it reads.
   */
  attachments?: SAMLLMClientSpecConfigMediaAttachments | null;
  /**
   * Lets the LLM create an image, or edit an image that the person uploaded or that it created, from a description that it writes.
   */
  images?: SAMLLMClientSpecConfigMediaImages | null;
  /**
   * How many images and recordings the LLM may make in one conversation, of every kind together. A call past it is refused. Transcriptions and attachments don't count. 3 by default, at most 20. Example: 5.
   */
  maxPerConversation?: number;
  /**
   * Lets the LLM read a text that it writes aloud, as a recording that the chat plays.
   */
  speech?: SAMLLMClientSpecConfigMediaSpeech | null;
  /**
   * Adds a microphone to the chat, whose recording becomes the text of the person's message.
   */
  transcription?: SAMLLMClientSpecConfigMediaTranscription | null;
  [k: string]: unknown | undefined;
}
/**
 * The files that a person can attach to a message.
 *
 * It lets the person attach files to their messages. The LLM sees an image, which takes a model that reads images, and
 * reads the text of a document: a PDF, an office document, an email, or any file of text, e.g. a CSV, SQL or Python
 * file. With `transcription`, it also reads what is said in a recording.
 *
 * Example:
 *
 * ```
 * attachments:
 *   maxPerConversation: 50
 * ```
 */
export interface SAMLLMClientSpecConfigMediaAttachments {
  /**
   * How many files the person may attach in one conversation. 50 by default, at most 200. Example: 50.
   */
  maxPerConversation?: number;
  [k: string]: unknown | undefined;
}
/**
 * The model, size and quality of the images that the LLM creates.
 *
 * Example:
 *
 * ```
 * images:
 *   model: gpt-image-2
 *   size: 1024x1024
 *   quality: low
 * ```
 */
export interface SAMLLMClientSpecConfigMediaImages {
  /**
   * The image model, one that the provider lists. Example: 'gpt-image-2'.
   */
  model?: string;
  /**
   * The Provider that creates the images, one that speaks OpenAI's api. The LLMClient's own provider by default. Example: 'openai'.
   */
  provider?: string | null;
  /**
   * The quality of every image: low, medium, high, or auto. A higher quality takes longer, and costs more. Example: 'low'.
   */
  quality?: "auto" | "low" | "medium" | "high";
  /**
   * The size of every image: 1024x1024, 1536x1024 (landscape), 1024x1536 (portrait), or auto, the model's choice. Example: '1024x1024'.
   */
  size?: "auto" | "1024x1024" | "1536x1024" | "1024x1536";
  [k: string]: unknown | undefined;
}
/**
 * The model and voice that read a text aloud.
 *
 * Example:
 *
 * ```
 * speech:
 *   model: gpt-audio-mini
 *   voice: alloy
 * ```
 */
export interface SAMLLMClientSpecConfigMediaSpeech {
  /**
   * A chat model that answers with audio, one that the provider lists. Example: 'gpt-audio-mini'.
   */
  model?: string;
  /**
   * The Provider that reads the texts aloud, one that speaks OpenAI's api. The LLMClient's own provider by default. Example: 'openai'.
   */
  provider?: string | null;
  /**
   * The voice, one of the model's. Example: 'alloy'.
   */
  voice?: string;
  [k: string]: unknown | undefined;
}
/**
 * The model that converts a person's speech to text.
 *
 * It adds a microphone to the chat. The person's recording is turned into text, which they can read and change
 * before they send it.
 *
 * Example:
 *
 * ```
 * transcription:
 *   model: gpt-transcribe
 * ```
 */
export interface SAMLLMClientSpecConfigMediaTranscription {
  /**
   * The transcription model, one that the provider lists. Example: 'gpt-transcribe'.
   */
  model?: string;
  /**
   * The Provider that transcribes the recordings, one that speaks OpenAI's api. The LLMClient's own provider by default. Example: 'openai'.
   */
  provider?: string | null;
  [k: string]: unknown | undefined;
}
/**
 * What an LLMClient remembers about a person between conversations.
 *
 * Example:
 *
 * ```
 * memory:
 *   enabled: true
 *   maxMemories: 50
 * ```
 */
export interface SAMLLMClientSpecConfigMemory {
  /**
   * Lets the LLM remember facts that a visitor tells it, and read them in the visitor's later chat sessions. Smarter remembers a visitor only when the page that embeds the chat says that they agreed to it. False by default. Example: true.
   */
  enabled?: boolean;
  /**
   * How many of a visitor's facts, the newest, the LLM reads in each prompt. Older facts are deleted when a new one is saved. 50 by default, at most 200. Example: 20.
   */
  maxMemories?: number;
  [k: string]: unknown | undefined;
}
/**
 * What an LLMClient learns about each person's preferences, and for how long it keeps it.
 *
 * Example:
 *
 * ```
 * profile:
 *   enabled: true
 *   retentionDays: 90
 *   rankedTools:
 *     - generate_image
 * ```
 */
export interface SAMLLMClientSpecConfigProfile {
  /**
   * Builds a profile of each visitor's tastes from their likes and dislikes, and uses it to choose what the LLMClient shows them next. Smarter profiles a visitor only when the page that embeds the chat says that they agreed to it. Needs spec.config.feedback's buttons or swipe. False by default. Example: true.
   */
  enabled?: boolean;
  /**
   * The names of tools whose parameters the profile ranks, in addition to the tools that only read, e.g. an MCP tool that creates an image. The LLM is told which values a visitor liked, and chooses for itself. Example: ['generate_image'].
   *
   * @maxItems 20
   */
  rankedTools?:
    | []
    | [string]
    | [string, string]
    | [string, string, string]
    | [string, string, string, string]
    | [string, string, string, string, string]
    | [string, string, string, string, string, string]
    | [string, string, string, string, string, string, string]
    | [string, string, string, string, string, string, string, string]
    | [string, string, string, string, string, string, string, string, string]
    | [string, string, string, string, string, string, string, string, string, string]
    | [string, string, string, string, string, string, string, string, string, string, string]
    | [string, string, string, string, string, string, string, string, string, string, string, string]
    | [string, string, string, string, string, string, string, string, string, string, string, string, string]
    | [string, string, string, string, string, string, string, string, string, string, string, string, string, string]
    | [
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
      ]
    | [
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
      ]
    | [
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
      ]
    | [
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
      ]
    | [
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
      ]
    | [
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
      ];
  /**
   * How many days after a visitor's last visit Smarter keeps their profile. 90 by default, at most 730. Example: 30.
   */
  retentionDays?: number;
  [k: string]: unknown | undefined;
}
/**
 * The LLMClient's LLM provider, model and system prompt, the text of its chat, and where it is published.
 */
export interface SAMLLMClientSpecConfigPrompt {
  /**
   * The origins of the web pages that may call this llmclient from a browser, with the @smarter.sh/ui-chat React component, in addition to those that the Smarter installation allows. An origin is a scheme, a host and an optional port, without a path or a wildcard. Example: ['https://www.example.com', 'http://localhost:5173'].
   */
  allowedOrigins?: string[] | null;
  /**
   * The name of the assistant, which the chat shows beside its answers. Example: 'Joe'.
   */
  appAssistant?: string | null;
  /**
   * A few short prompts that the chat suggests at the start of a conversation, to show what the LLMClient can do. Example: ['How do I get a refund?', 'What is the return policy?'].
   */
  appExamplePrompts?: string[] | null;
  /**
   * Whether the LLMClient accepts file attachments, for clients that read this setting. Smarter Chat reads config.media.attachments instead. Defaults to true.
   */
  appFileAttachment?: boolean | null;
  /**
   * The URL of a page about the LLMClient, for clients that show a link to one.
   */
  appInfoUrl?: string | null;
  /**
   * The name of the application, which the chat shows. Example: 'Sales Support'.
   */
  appName?: string | null;
  /**
   * The text that the message box shows while it is empty. Example: 'Ask me anything...'
   */
  appPlaceholder?: string | null;
  /**
   * The message with which the chat greets the person. Example: 'Hello! How can I help you with your order?'
   */
  appWelcomeMessage?: string | null;
  /**
   * The custom domain on which the LLMClient is published, e.g. example.com.
   */
  customDomain?: SAMLLMClientCustomDomain | null;
  /**
   * The largest number of tokens in each of the LLM's answers. The most that a model accepts is in its provider's documentation. Defaults to 2048.
   */
  defaultMaxTokens?: number | null;
  /**
   * The model that answers. Defaults to gpt-6-luna.
   */
  defaultModel?: string | null;
  /**
   * How much a reasoning model reasons before it answers: none, minimal, low, medium, high or xhigh. When it is not set, the model reasons at its own default effort. Each model supports some of these values, and models that don't reason, e.g. gpt-4o, support none of them: an effort that the model doesn't support is left out, with a warning in the chat's sandbox mode. Some models use function tools only with none, e.g. gpt-6-luna, so the requests that offer the llmclient's tools use none, and the final answer uses this effort. A reasoning model ignores defaultTemperature at any effort but none. Example: high.
   */
  defaultReasoningEffort?: ("none" | "minimal" | "low" | "medium" | "high" | "xhigh") | null;
  /**
   * The system prompt: the instructions that tell the LLM who it is and how to answer. It is sent with every message, so its tokens count towards the cost of each one. At most 32768 characters. Defaults to:
   * You are a helpful llmclient. When given the opportunity to utilize function calling, you should always do so. This will allow you to provide the best possible responses to the user. If you are unable to provide a response, you should prompt the user for more information. If you are still unable to provide a response, you should inform the user that you are unable to help them at this time.
   */
  defaultSystemRole?: string | null;
  /**
   * How much the LLM's answers vary, from 0 to 1. Low values suit factual answers, and high values suit creative ones. Defaults to 1.0.
   */
  defaultTemperature?: number | null;
  /**
   * Whether the llmclient is deployed. Deployed means that the llmclient is available for use outside the Smarter Prompt Engineer Workbench, at its own url. true deploys it and false undeploys it, as smarter deploy and smarter undeploy do. Leave it out to keep the llmclient's deployed state as it is, e.g. when a deployed llmclient's manifest is applied again.
   */
  deployed?: boolean | null;
  /**
   * The name of the Provider whose LLM answers, e.g. openai.
   */
  provider?: string | null;
  /**
   * Whether only the platform's own staff may see and use the llmclient: the staff users of the Smarter account that runs the platform, not the admins of other accounts. Defaults to False. A staff-only llmclient is in no other user's lists, workbench or apis, including at its deployed url, and only the platform's staff may apply one. Use it for an llmclient whose tools read what only staff may see, e.g. one with the smarter_operations MCPClient, of the MCPServer's staff-only tools.
   */
  staffOnly?: boolean;
  /**
   * The first label of the hostname at which the LLMClient is published. Example: support, in https://support.3141-5926-5359.api.example.com.
   */
  subdomain?: string | null;
  [k: string]: unknown | undefined;
}
/**
 * The custom domain on which an LLMClient is served.
 */
export interface SAMLLMClientCustomDomain {
  /**
   * The id of the domain's AWS Route53 hosted zone, e.g. Z0123456789ABCDEFGHIJ.
   */
  aws_hosted_zone_id: string;
  /**
   * The domain name, e.g. example.com.
   */
  domain_name: string;
  [k: string]: unknown | undefined;
}
/**
 * The colors, fonts and spacing of an LLMClient's chat.
 *
 * The look of Smarter Chat for this LLMClient. Every setting is optional. See the module's docstring.
 */
export interface SAMLLMClientSpecConfigStyles {
  /**
   * How the background image fills the conversation: 'cover' (the default) fills it and crops the image's edges, 'contain' shows the whole image, and 'auto' shows the image at its own size, repeated like tiles.
   */
  appBackgroundImageSize?: ("cover" | "contain" | "auto") | null;
  /**
   * The url of an image that is displayed behind the conversation. Choose a quiet image, so that the messages stay readable, or tint it with a semi-transparent messageList.backgroundColor. Example: 'https://cdn.example.com/images/background.png'.
   */
  appBackgroundImageUrl?: string | null;
  /**
   * The url of the LLMClient's logo, a square image that is displayed in a circle at the left of the chat's header, and on the LLMClient's card in the web console. chatscope's Avatar. Example: 'https://cdn.example.com/images/logo.png'.
   */
  appLogoUrl?: string | null;
  /**
   * The url of a small square picture, displayed in a circle beside each of the assistant's messages. chatscope's Message Avatar. Example: 'https://cdn.example.com/images/assistant.png'.
   */
  assistantAvatarUrl?: string | null;
  /**
   * How round the corners of the message bubbles and of the message input box are. '0' is square. chatscope's $default-border-radius. Example: '0.7em' (the default) or '18px'.
   */
  borderRadius?: string | null;
  /**
   * The chat's buttons.
   */
  buttons?: SAMLLMClientStylesButtons | null;
  /**
   * The bar at the top of the chat.
   */
  conversationHeader?: SAMLLMClientStylesConversationHeader | null;
  /**
   * The chat's fonts, the first that the visitor's browser has, in order. chatscope's $default-font-family. Example: '"Fredoka", system-ui, sans-serif'.
   */
  fontFamily?: string | null;
  /**
   * The size of the chat's text, of which every other size is a proportion. chatscope's $main-container-font-size. Example: '16px' or '1.1rem'.
   */
  fontSize?: string | null;
  /**
   * The name of a font from https://fonts.google.com, which the chat downloads. When fontFamily is not set, the chat uses this font. Example: 'Fredoka'.
   */
  googleFont?: string | null;
  /**
   * The assistant's message bubbles, on the left.
   */
  incomingMessage?: SAMLLMClientStylesMessage | null;
  /**
   * The frame around the whole chat.
   */
  mainContainer?: SAMLLMClientStylesMainContainer | null;
  /**
   * The box in which the user types.
   */
  messageInput?: SAMLLMClientStylesMessageInput | null;
  /**
   * The area that holds the conversation.
   */
  messageList?: SAMLLMClientStylesMessageList | null;
  /**
   * The user's message bubbles, on the right.
   */
  outgoingMessage?: SAMLLMClientStylesMessage | null;
  /**
   * The indicator that the assistant is answering.
   */
  typingIndicator?: SAMLLMClientStylesTypingIndicator | null;
  /**
   * The url of a small square picture, displayed in a circle beside each of the user's messages. chatscope's Message Avatar. Example: 'https://cdn.example.com/images/user.png'.
   */
  userAvatarUrl?: string | null;
  [k: string]: unknown | undefined;
}
/**
 * `spec.config.styles.buttons`: the send and attach buttons, on the message input.
 *
 * The header's buttons take the header's text color, `conversationHeader.color`, so that
 * they contrast with the header, whose background is usually the opposite of the input's.
 *
 * chatscope's `Button`, class `.cs-button`.
 */
export interface SAMLLMClientStylesButtons {
  /**
   * The color of the send and attach buttons' icons, on the message input. The header's buttons use conversationHeader.color, or this color if it is not set. chatscope's $button-color. Example: '#6ea9d7'.
   */
  color?: string | null;
  [k: string]: unknown | undefined;
}
/**
 * `spec.config.styles.conversationHeader`: the bar at the top of the chat.
 *
 * It holds the logo, the LLMClient's name, its model, and the buttons. chatscope's
 * `ConversationHeader`, class `.cs-conversation-header`.
 */
export interface SAMLLMClientStylesConversationHeader {
  /**
   * The header's background color. chatscope's $conversation-header-bg-color. Example: '#1b1f3b'.
   */
  backgroundColor?: string | null;
  /**
   * The color of the line under the header. chatscope's $conversation-header-border-bottom. Example: '#ff5733'.
   */
  borderColor?: string | null;
  /**
   * The color of the LLMClient's name, and of the header's buttons: new chat, show or hide the Console, sandbox or production, and Docs. Choose a color that contrasts with backgroundColor. chatscope's $conversation-header-user-name-color. Example: '#ffffff'.
   */
  color?: string | null;
  /**
   * The color of the line under the name, which names the LLM provider and model. chatscope's $conversation-header-info-color. Example: '#c0c4e0'.
   */
  infoColor?: string | null;
  [k: string]: unknown | undefined;
}
/**
 * `spec.config.styles.incomingMessage` and `outgoingMessage`: the message bubbles.
 *
 * Incoming messages are the assistant's, on the left. Outgoing messages are the user's, on the
 * right. chatscope's `Message`, classes `.cs-message--incoming` and `.cs-message--outgoing`.
 */
export interface SAMLLMClientStylesMessage {
  /**
   * The bubble's color. chatscope's $message-content-incoming-bg-color and $message-content-outgoing-bg-color. Example: '#c6e3fa'.
   */
  backgroundColor?: string | null;
  /**
   * The color of a thin line around the bubble, which has none by default. Example: '#6ea9d7'.
   */
  borderColor?: string | null;
  /**
   * The color of the text in the bubble. chatscope's $message-content-incoming-color and $message-content-outgoing-color. Example: '#212121'.
   */
  color?: string | null;
  /**
   * The color of links in the bubble. Example: '#0b57d0'.
   */
  linkColor?: string | null;
  [k: string]: unknown | undefined;
}
/**
 * `spec.config.styles.mainContainer`: the frame around the whole chat.
 *
 * chatscope's `MainContainer`, class `.cs-main-container`.
 */
export interface SAMLLMClientStylesMainContainer {
  /**
   * The color behind the whole chat. chatscope's $main-container-bg-color. Example: '#ffffff'.
   */
  backgroundColor?: string | null;
  /**
   * The color of the line around the chat. chatscope's $main-container-border. Example: '#ff5733'.
   */
  borderColor?: string | null;
  /**
   * The default text color of the chat. chatscope's $main-container-color. Example: '#212121'.
   */
  color?: string | null;
  [k: string]: unknown | undefined;
}
/**
 * `spec.config.styles.messageInput`: the box at the bottom, in which the user types.
 *
 * chatscope's `MessageInput`, class `.cs-message-input`.
 */
export interface SAMLLMClientStylesMessageInput {
  /**
   * The color of the strip around the box. chatscope's $message-input-bg-color. Example: '#ffffff'.
   */
  backgroundColor?: string | null;
  /**
   * The color of the line above the box. chatscope's $chat-container-message-input-border-top. Example: '#d1dbe3'.
   */
  borderColor?: string | null;
  /**
   * The color of the text that the user types. chatscope's $message-input-content-editor-color. Example: '#212121'.
   */
  color?: string | null;
  /**
   * The color of the box itself. chatscope's $message-input-content-editor-wrapper-bg-color. Example: '#c6e3fa'.
   */
  editorBackgroundColor?: string | null;
  /**
   * The color of the placeholder, the hint in the empty box (spec.config.prompt.appPlaceholder). chatscope's $message-input-placeholder-color. Example: '#9e9e9e'.
   */
  placeholderColor?: string | null;
  [k: string]: unknown | undefined;
}
/**
 * `spec.config.styles.messageList`: the scrolling area that holds the conversation.
 *
 * It is painted over `appBackgroundImageUrl`, so a semi-transparent `backgroundColor` tints the
 * image. chatscope's `MessageList`, class `.cs-message-list`.
 */
export interface SAMLLMClientStylesMessageList {
  /**
   * The color of the conversation's background. Over a background image, use a semi-transparent color, such as 'rgba(255, 255, 255, 0.6)', which tints the image. chatscope's $message-list-bg-color. Example: '#f6fbff'.
   */
  backgroundColor?: string | null;
  /**
   * The color of text in the conversation outside of the messages, such as the typing indicator's. chatscope's $message-list-color. Example: '#212121'.
   */
  color?: string | null;
  [k: string]: unknown | undefined;
}
/**
 * `spec.config.styles.typingIndicator`: "Assistant is typing", and its dots, while the LLM answers.
 *
 * chatscope's `TypingIndicator`, class `.cs-typing-indicator`.
 */
export interface SAMLLMClientStylesTypingIndicator {
  /**
   * The color of the text and of the animated dots. chatscope's $typing-indicator-text-color and $typing-indicator-dot-bg-color. Example: '#6ea9d7'.
   */
  color?: string | null;
  [k: string]: unknown | undefined;
}
/**
 * The owner of an LLMClient, whether it is deployed, and the URLs at which it answers.
 */
export interface SAMLLMClientStatus {
  /**
   * The account number of the LLMClient's owner. Read only.
   */
  accountNumber: string;
  /**
   * When the resource was created. Read only.
   */
  created: string;
  /**
   * The URL at which the LLMClient answers on its custom domain, if it has a verified one. Read only.
   */
  customUrl: string | null;
  /**
   * The hostname of the LLMClient on the platform's own domain. Read only.
   */
  defaultHost: string;
  /**
   * The URL at which the LLMClient answers on the platform's own domain once it is deployed. Read only.
   */
  defaultUrl: string;
  /**
   * The resources that refer to this one. It can't be deleted until each of them is deleted, or no longer refers to it. Lists only the resources that you can read. Read only.
   */
  dependencies?: SAMDependency[] | null;
  /**
   * Whether the LLMClient is deployed. Read only.
   */
  deployed: boolean;
  /**
   * Whether the DNS records of the LLMClient's hostname have been verified. Read only.
   */
  dnsVerificationStatus: string;
  /**
   * The hostname in use: that of the custom domain or defaultHost when the LLMClient is deployed, and otherwise sandboxHost. Read only.
   */
  hostname: string;
  /**
   * When the resource was last changed. Read only.
   */
  modified: string;
  /**
   * The resource's unique identifier in Smarter's reports and logs. Read only.
   */
  recordLocator: string;
  /**
   * The hostname of the web console, where the LLMClient can be tested before it is deployed. Read only.
   */
  sandboxHost: string;
  /**
   * The URL of the LLMClient's test page in the web console. Read only.
   */
  sandboxUrl: string;
  /**
   * The URL in use: customUrl or defaultUrl when the LLMClient is deployed, and otherwise sandboxUrl. Read only.
   */
  url: string;
  /**
   * The URL of the API from which the chat reads its configuration. Read only.
   */
  urlChatConfig: string;
  /**
   * Deprecated. The URL of the LLMClient's chat page in the web console. Read only.
   */
  urlChatapp: string;
  /**
   * The URL of the API to which the chat sends prompts. Read only.
   */
  urlLLMClient: string;
  /**
   * The username of the LLMClient's owner. Read only.
   */
  username: string;
  [k: string]: unknown | undefined;
}
/**
 * A reference to a dependent resource, in the `status.dependencies` of a manifest.
 *
 * A resource can't be deleted while other resources refer to it. `status.dependencies` lists them. For example, if
 * the LLMClient `support_bot` lists the Guardrail `pii_redactor` in its `spec.guardrails`, then `describe`
 * returns the Guardrail with the dependency `{"kind": "LLMClient", "name": "support_bot"}`. To delete the Guardrail,
 * first remove it from the LLMClient's manifest, or delete the LLMClient.
 *
 * The list contains only the resources that the caller may read. A deletion can therefore fail although the list is
 * empty, because a resource in another account refers to this one.
 *
 * **Fields**
 *
 * - `kind`: the dependent resource's SAM kind.
 * - `name`: the dependent resource's name.
 */
export interface SAMDependency {
  /**
   * The dependent resource's SAM kind, e.g. LLMClient. Read only.
   */
  kind: string;
  /**
   * The dependent resource's name, e.g. support_bot. Read only.
   */
  name: string;
  [k: string]: unknown | undefined;
}
