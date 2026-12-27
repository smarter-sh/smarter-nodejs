/**
 * Models of the Smarter Chat api contract, version 2: an LLMClient's configuration, its prompt api's request and response, and the prompt's progress events.
 *
 * These mirror `smarter.apps.backoffice.prompt.contract.models` in the Smarter Project, whose JSON Schema is
 * `chat-contract.schema.json`, as the Python SDK's `smarter.models.chat` does. The SDK always asks for
 * version 2 of the contract (with the `X-Smarter-Capabilities: chat-contract-v2` request header), so
 * the deprecated version 1 models are not mirrored.
 *
 * Two deliberate differences from the platform's models, both so that an SDK keeps working when the
 * platform is upgraded:
 *
 * - every schema keeps extra fields, including the models of Django rows, whose platform models
 *   forbid them, and
 * - values that the platform may add to, such as a plugin's class or a progress event's type, are
 *   strings rather than enums. Their known values are listed in the fields' comments.
 *
 * The SDK's tests validate the platform's published example of every contract model against these
 * schemas. See `scripts/sync-contracts.sh`.
 */

import { z } from "zod";

import { JsonObject, JsonValue } from "../core/typing.ts";
import { Annotations } from "./base.ts";

/** The version of the Smarter Chat api contract that the SDK reads. */
export const CHAT_CONTRACT_V2 = 2;

/** The `X-Smarter-Capabilities` value with which the SDK asks for version 2 of the contract. */
export const CHAT_CONTRACT_V2_CAPABILITY = "chat-contract-v2";

/** The message roles that the LLM providers accept. Smarter's own roles, `smarter` and `smarter_error`, are informational. */
export const LLM_MESSAGE_ROLES: readonly string[] = ["system", "assistant", "user", "tool"];

// ------------------------------------------------------------------------------
// messages
// ------------------------------------------------------------------------------

/** A text part of a message's content. */
export const PromptChatApiTextPart = z.looseObject({ type: z.literal("text"), text: z.string() });
export type PromptChatApiTextPart = z.infer<typeof PromptChatApiTextPart>;

/** An image, by its url or as a data url. */
export const PromptChatApiImageUrl = z.looseObject({
  url: z.string(),
  detail: z.enum(["auto", "low", "high"]).nullish(),
});
export type PromptChatApiImageUrl = z.infer<typeof PromptChatApiImageUrl>;

/** An image part of a message's content. */
export const PromptChatApiImagePart = z.looseObject({ type: z.literal("image_url"), image_url: PromptChatApiImageUrl });
export type PromptChatApiImagePart = z.infer<typeof PromptChatApiImagePart>;

/** Audio, base64 encoded. */
export const PromptChatApiInputAudio = z.looseObject({ data: z.string(), format: z.enum(["wav", "mp3"]) });
export type PromptChatApiInputAudio = z.infer<typeof PromptChatApiInputAudio>;

/** An audio part of a message's content. */
export const PromptChatApiAudioPart = z.looseObject({
  type: z.literal("input_audio"),
  input_audio: PromptChatApiInputAudio,
});
export type PromptChatApiAudioPart = z.infer<typeof PromptChatApiAudioPart>;

/** A file, base64 encoded, or by the provider's file id. */
export const PromptChatApiFileRef = z.looseObject({
  file_data: z.string().nullish(),
  file_id: z.string().nullish(),
  filename: z.string().nullish(),
});
export type PromptChatApiFileRef = z.infer<typeof PromptChatApiFileRef>;

/** A file part of a message's content. */
export const PromptChatApiFilePart = z.looseObject({ type: z.literal("file"), file: PromptChatApiFileRef });
export type PromptChatApiFilePart = z.infer<typeof PromptChatApiFilePart>;

/** The LLM's refusal, as a part of a message's content. */
export const PromptChatApiRefusalPart = z.looseObject({ type: z.literal("refusal"), refusal: z.string() });
export type PromptChatApiRefusalPart = z.infer<typeof PromptChatApiRefusalPart>;

/** A part of a message whose content is a list of parts, by its `type`. */
export const PromptChatApiContentPart = z.discriminatedUnion("type", [
  PromptChatApiTextPart,
  PromptChatApiImagePart,
  PromptChatApiAudioPart,
  PromptChatApiFilePart,
  PromptChatApiRefusalPart,
]);
export type PromptChatApiContentPart = z.infer<typeof PromptChatApiContentPart>;

/** The function that a tool call calls. */
export const PromptChatApiFunctionCall = z.looseObject({
  name: z.string(),
  /** The function's arguments, as a JSON string. */
  arguments: z.string(),
});
export type PromptChatApiFunctionCall = z.infer<typeof PromptChatApiFunctionCall>;

/** A tool call of an assistant message. */
export const PromptChatApiToolCall = z.looseObject({
  id: z.string(),
  type: z.string().default("function"),
  function: PromptChatApiFunctionCall,
});
export type PromptChatApiToolCall = z.infer<typeof PromptChatApiToolCall>;

/** A file that the person attached to a message, as Smarter Chat shows it. */
export const PromptChatApiAttachment = z.looseObject({
  /** The file's token, by which the chat names it. */
  token: z.string(),
  /** The file's name, e.g. budget.xlsx. */
  name: z.string().nullish(),
  /** image or document: whether the LLM sees the file, or reads its text. null until it is ready. */
  kind: z.string().nullish(),
  /** processing, ready or failed. */
  status: z.string().default("ready"),
  /** Why the file can't be read, in words for the person. */
  error: z.string().nullish(),
  /** The file's size, in bytes. */
  size: z.number().int().nullish(),
  /** An image's width, in pixels. */
  width: z.number().int().nullish(),
  /** An image's height, in pixels. */
  height: z.number().int().nullish(),
  /** The file's number in the conversation, once it is sent, counting from 1. */
  number: z.number().int().nullish(),
  /** The link that shows the image, or downloads the document. */
  url: z.string().nullish(),
});
export type PromptChatApiAttachment = z.infer<typeof PromptChatApiAttachment>;

/**
 * A message of a chat thread, in the format of the OpenAI api.
 *
 * Smarter adds its own roles: `smarter` for informational messages (e.g. the prompt's
 * configuration, the tools presented to the LLM, and its token charges), and `smarter_error`. These
 * are saved in the session's history, and are never sent to the LLM.
 */
export const PromptChatApiMessage = z.looseObject({
  /** system, assistant, user, tool, smarter or smarter_error. */
  role: z.string(),
  /** The message's text, or a list of content parts. */
  content: z.union([z.string(), z.array(PromptChatApiContentPart)]).nullish(),
  /** An assistant message's tool calls. */
  tool_calls: z.array(PromptChatApiToolCall).nullish(),
  /** The tool call that a tool message answers. */
  tool_call_id: z.string().nullish(),
  /** The name of a tool message's function. */
  name: z.string().nullish(),
  /** The id that Smarter gave the LLM's message, which the feedback api takes. */
  smarter_message_id: z.string().nullish(),
  /** When the message was added to the conversation, in ISO 8601. */
  smarter_sent_at: z.string().nullish(),
  /** What wrote a smarter note: interview or team. The platform's own notes have none. */
  smarter_source: z.string().nullish(),
  /** The files that the person attached to the message. */
  smarter_attachments: z.array(PromptChatApiAttachment).nullish(),
});
export type PromptChatApiMessage = z.infer<typeof PromptChatApiMessage>;

/**
 * A message's text: its content, or the text of its text parts, joined by blank lines.
 *
 * @param message - The message.
 * @returns The text, or an empty string.
 */
export function messageText(message: PromptChatApiMessage): string {
  if (typeof message.content === "string") return message.content;
  if (!message.content) return "";
  return message.content
    .filter((part): part is PromptChatApiTextPart => part.type === "text")
    .map((part) => part.text)
    .join("\n\n");
}

/** The `metadata` of a chat response. */
export const PromptChatApiJournalMetadata = z.looseObject({
  /** The journal's command, e.g. `prompt`. */
  command: z.string().nullish(),
  /** The journal's thing, e.g. `LLMClient`. */
  thing: z.string().nullish(),
  key: z.string().nullish(),
});
export type PromptChatApiJournalMetadata = z.infer<typeof PromptChatApiJournalMetadata>;

/** The `error` of a chat error response. */
export const PromptChatApiErrorBody = z.looseObject({
  /** The name of the error's class, e.g. `NotFound` or `LLMProviderError`. */
  errorClass: z.string(),
  /** A human-readable description. */
  description: z.string(),
  /** The http status. */
  status: z.number().int(),
});
export type PromptChatApiErrorBody = z.infer<typeof PromptChatApiErrorBody>;

/** A chat error response. */
export const PromptChatApiErrorResponse = z.looseObject({
  error: PromptChatApiErrorBody,
  api: z.string().nullish(),
  metadata: PromptChatApiJournalMetadata.nullish(),
});
export type PromptChatApiErrorResponse = z.infer<typeof PromptChatApiErrorResponse>;

/** The fields that every chat response adds beside `data`. */
export const PromptChatApiEnvelope = z.looseObject({
  /** The api version, e.g. `smarter.sh/v1`. */
  api: z.string(),
  metadata: PromptChatApiJournalMetadata.default({}),
});
export type PromptChatApiEnvelope = z.infer<typeof PromptChatApiEnvelope>;

// ------------------------------------------------------------------------------
// the configuration api
// ------------------------------------------------------------------------------

/** The colors of one section of the chat ui. */
export const PromptChatApiStyleSection = z.looseObject({
  background_color: z.string().nullish(),
  color: z.string().nullish(),
  border_color: z.string().nullish(),
  info_color: z.string().nullish(),
  link_color: z.string().nullish(),
  editor_background_color: z.string().nullish(),
  placeholder_color: z.string().nullish(),
});
export type PromptChatApiStyleSection = z.infer<typeof PromptChatApiStyleSection>;

/** The LLMClient's chat ui styles. */
export const PromptChatApiStyles = z.looseObject({
  app_logo_url: z.string().nullish(),
  app_background_image_url: z.string().nullish(),
  app_background_image_size: z.string().nullish(),
  assistant_avatar_url: z.string().nullish(),
  user_avatar_url: z.string().nullish(),
  font_family: z.string().nullish(),
  google_font: z.string().nullish(),
  font_size: z.string().nullish(),
  border_radius: z.string().nullish(),
  main_container: PromptChatApiStyleSection.nullish(),
  conversation_header: PromptChatApiStyleSection.nullish(),
  message_list: PromptChatApiStyleSection.nullish(),
  incoming_message: PromptChatApiStyleSection.nullish(),
  outgoing_message: PromptChatApiStyleSection.nullish(),
  message_input: PromptChatApiStyleSection.nullish(),
  buttons: PromptChatApiStyleSection.nullish(),
  typing_indicator: PromptChatApiStyleSection.nullish(),
});
export type PromptChatApiStyles = z.infer<typeof PromptChatApiStyles>;

/** How people say whether they like one of the LLM's messages: the manifest's `spec.config.feedback`. */
export const PromptChatApiFeedbackSettings = z.looseObject({
  /** Show a like and a dislike button beneath each of them. */
  buttons: z.boolean().default(false),
  /** Dragging one to the right likes it, and to the left dislikes it. */
  swipe: z.boolean().default(false),
  /** The LLMClient remembers something about the visitors who agree to it, and can forget them. */
  profile: z.boolean().default(false),
});
export type PromptChatApiFeedbackSettings = z.infer<typeof PromptChatApiFeedbackSettings>;

/** The LLMClient, as its configuration describes it. */
export const PromptChatApiLLMClient = z.looseObject({
  id: z.number().int(),
  name: z.string(),
  /** The url of the LLMClient's prompt api. */
  url_llmclient: z.string().nullish(),
  version: z.string().nullish(),
  deployed: z.boolean().nullish(),
  provider: z.string().nullish(),
  default_model: z.string().nullish(),
  /** The system prompt of a new chat session. */
  default_system_role: z.string().nullish(),
  app_name: z.string().nullish(),
  app_assistant: z.string().nullish(),
  app_welcome_message: z.string().nullish(),
  app_example_prompts: z.array(z.string()).nullish(),
  app_placeholder: z.string().nullish(),
  app_info_url: z.string().nullish(),
  app_file_attachment: z.boolean().nullish(),
  /** Whether the person can attach files: the manifest's spec.config.media.attachments. */
  app_attachments: z.boolean().nullish(),
  /** Whether the chat shows a microphone: the manifest's spec.config.media.transcription. */
  app_microphone: z.boolean().nullish(),
  /** Whether, and how, the chat asks people if they like the LLM's messages. */
  feedback: PromptChatApiFeedbackSettings.nullish(),
  styles: PromptChatApiStyles.nullish(),
  /** The number of the LLMClient's extensions, plugins and MCPClients. */
  total_tools: z.number().int().nullish(),
});
export type PromptChatApiLLMClient = z.infer<typeof PromptChatApiLLMClient>;

/** The fields of a Django row that the contract returns. */
export const PromptChatApiOrmModel = z.looseObject({
  id: z.number().int(),
  created_at: z.string().nullish(),
  updated_at: z.string().nullish(),
});
export type PromptChatApiOrmModel = z.infer<typeof PromptChatApiOrmModel>;

/** A plugin's metadata. */
export const PromptChatApiPluginMeta = PromptChatApiOrmModel.extend({
  name: z.string(),
  description: z.string().nullish(),
  version: z.string().nullish(),
  tags: z.array(z.string()).default([]),
  /** The plugin's annotations: a map of keys to string values. See {@link Annotations}. */
  annotations: Annotations.nullish(),
  /** api, skill, sql, static, websearch or imagesearch. */
  plugin_class: z.string(),
});
export type PromptChatApiPluginMeta = z.infer<typeof PromptChatApiPluginMeta>;

/** A plugin of the LLMClient. */
export const PromptChatApiLLMClientPlugin = PromptChatApiOrmModel.extend({
  llmclient: z.number().int(),
  plugin_meta: PromptChatApiPluginMeta,
});
export type PromptChatApiLLMClientPlugin = z.infer<typeof PromptChatApiLLMClientPlugin>;

/** An extension of the LLMClient, whose tools it offers the LLM. */
export const PromptChatApiLLMClientExtension = PromptChatApiOrmModel.extend({
  llmclient: z.number().int(),
  /** The Extension's id. */
  extension: z.number().int(),
  /** The Extension's slug, e.g. `weather`. */
  name: z.string(),
  /** The Extension's installed version, e.g. `1.0.0`. */
  version: z.string().nullish(),
  /** Whether the Extension is enabled, so that its tools are offered. */
  enabled: z.boolean(),
});
export type PromptChatApiLLMClientExtension = z.infer<typeof PromptChatApiLLMClientExtension>;

/**
 * The user's answer to the tool call that a prompt paused for, sent with the session's next prompt.
 *
 * The call is that of the last result's `confirmation`.
 */
export const PromptChatApiToolDecision = z.looseObject({
  /** The id of the tool call that waits: the confirmation's toolCallId. */
  toolCallId: z.string(),
  /** allow runs the call. deny tells the LLM that the user declined it. */
  decision: z.enum(["allow", "deny"]),
  /** With allow, whether the user agrees to this call for good, if its canAlwaysAllow is true. */
  always: z.boolean().default(false),
});
export type PromptChatApiToolDecision = z.infer<typeof PromptChatApiToolDecision>;

/**
 * A tool call that waits to be allowed or denied, before it runs.
 *
 * A call that waits for the user is answered with a {@link PromptChatApiToolDecision}, in the session's next prompt. A
 * call that waits for an approver is decided in the web console: until then, the only answer that the session accepts
 * is a deny, which cancels the call.
 */
export const PromptChatApiToolConfirmation = z.looseObject({
  /** The id of the LLM's tool call. */
  toolCallId: z.string(),
  /** The name of the resource whose tool it is, e.g. its MCPClient's. */
  server: z.string(),
  /** The tool's name. */
  tool: z.string(),
  /** The arguments that the LLM called it with. */
  arguments: JsonValue.nullish(),
  /** Whether the user may allow the call for good. */
  canAlwaysAllow: z.boolean().default(false),
  /** Who decides: user, or approver, one of the LLMClient's approvers. */
  waitsFor: z.string().default("user"),
  /** When a request for an approver expires, which denies it. null while it waits for the user. */
  expiresAt: z.string().nullish(),
});
export type PromptChatApiToolConfirmation = z.infer<typeof PromptChatApiToolConfirmation>;

/** One of the options of a question that the LLM asks. */
export const PromptChatApiContentChoiceOption = z.looseObject({
  /** The option's short name. */
  title: z.string(),
  /** One of a pair, in full, in Markdown. Empty for a multiple choice question. */
  content: z.string().default(""),
  /** What one of it costs, for an order's item. */
  price: z.number().nullish(),
  /** The ISO 4217 code of the price's currency, e.g. USD. */
  currency: z.string().nullish(),
  /** How many of it the person may pick, by picking its number that many times. null for 1. */
  max_quantity: z.number().int().nullish(),
});
export type PromptChatApiContentChoiceOption = z.infer<typeof PromptChatApiContentChoiceOption>;

/** A person's answer to a question that the LLM asked: a `smarter_content_choice_answer`. */
export const PromptChatApiContentChoiceAnswer = z.looseObject({
  /** The id of the LLM's message that asked the question. */
  smarter_message_id: z.string(),
  /** The numbers of the options that the person picked, from 1. Empty for neither of a pair. */
  picks: z.array(z.number().int()),
  /** The answer that the person wrote themselves. The prompt's message must contain it too. */
  other: z.string().default(""),
  /** The person has no opinion about a pair that allows none. */
  no_opinion: z.boolean().default(false),
});
export type PromptChatApiContentChoiceAnswer = z.infer<typeof PromptChatApiContentChoiceAnswer>;

/**
 * A question that the LLM or an Interview asks: a `smarter_content_choice`.
 *
 * Answer it with a {@link PromptChatApiContentChoiceAnswer}, in the session's next prompt.
 */
export const PromptChatApiContentChoice = z.looseObject({
  /** The id of the LLM's message that asked it. */
  smarter_message_id: z.string(),
  /** pair, multiple_choice, rating, text, content or check. */
  kind: z.string(),
  question: z.string(),
  /** The options, numbered from 1. */
  options: z.array(PromptChatApiContentChoiceOption),
  /** The fewest options that the person may pick. */
  min_picks: z.number().int(),
  /** The most options that the person may pick. An answer of their own counts as one. */
  max_picks: z.number().int(),
  /** Whether the person may write an answer of their own. */
  allow_other: z.boolean().default(false),
  /** Whether the person may have no opinion about a pair. */
  allow_no_opinion: z.boolean().default(false),
  /** The highest number of a rating. null for anything else. */
  scale: z.number().int().nullish(),
  /** Whether it is a pair of answers from an A/B test, which the feedback api answers. */
  side_by_side: z.boolean().default(false),
  /** waiting, answered or skipped. */
  status: z.string().default("waiting"),
  /** The person's answer, if its status is answered. */
  answer: PromptChatApiContentChoiceAnswer.nullish(),
});
export type PromptChatApiContentChoice = z.infer<typeof PromptChatApiContentChoice>;

/** One of the questions in the session's history, whose `smarter_content_choice` key says what it is. */
export const PromptChatApiSmarterContentChoice = z.looseObject({
  smarter_content_choice: PromptChatApiContentChoice,
});
export type PromptChatApiSmarterContentChoice = z.infer<typeof PromptChatApiSmarterContentChoice>;

/** One line of an order's cart: an item, its choices, how many, and what it costs. */
export const PromptChatApiCartLine = z.looseObject({
  /** The line's id, by which the LLM changes or removes it. */
  line_id: z.number().int(),
  /** The item's id in the Catalog. */
  item_id: z.string(),
  /** The item's name. */
  name: z.string(),
  /** How many of it. */
  quantity: z.number().int(),
  /** The options that it picked, each with its group's name, e.g. Size: Large. */
  options: z.array(z.string()).default([]),
  /** The ingredients that it leaves off. */
  removals: z.array(z.string()).default([]),
  /** What the person asked for that no option covers. */
  note: z.string().default(""),
  /** What one costs, with its options: a decimal, e.g. 16.75. */
  unit_price: z.string(),
  /** The unit price times the quantity: a decimal. */
  total: z.string(),
});
export type PromptChatApiCartLine = z.infer<typeof PromptChatApiCartLine>;

/**
 * An order's cart, which an Interview's cart step fills from a Catalog, and Smarter prices.
 *
 * Its amounts are decimals written as strings, e.g. `33.50`, so that they are exact.
 */
export const PromptChatApiCart = z.looseObject({
  /** The ISO 4217 code of the prices' currency. */
  currency: z.string(),
  /** The lines, in the order added. */
  lines: z.array(PromptChatApiCartLine).default([]),
  /** The sum of the lines' totals: a decimal. */
  subtotal: z.string(),
});
export type PromptChatApiCart = z.infer<typeof PromptChatApiCart>;

/** How far a person is through the LLMClient's Interview: a `smarter_interview`. */
export const PromptChatApiInterviewProgress = z.looseObject({
  /** The Interview's name. */
  name: z.string(),
  /** survey, quiz, order, booking, application, triage, attestation, poll or checklist. */
  mode: z.string(),
  /** in_progress, finished or timed_out. */
  status: z.string(),
  /** The steps that the person has answered. */
  answered: z.number().int(),
  /** The most steps that the Interview has: how many remain depends on the answers. */
  steps: z.number().int(),
  /** When a quiz with a time limit must be finished, in ISO 8601. */
  deadline: z.string().nullish(),
  /** The points that a finished quiz's answers earned. */
  score: z.number().nullish(),
  /** The points of the steps that a quiz asked. */
  max_score: z.number().nullish(),
  /** Whether a finished quiz was passed. */
  passed: z.boolean().nullish(),
  /** An order's cart, once the person reaches its cart step. */
  cart: PromptChatApiCart.nullish(),
});
export type PromptChatApiInterviewProgress = z.infer<typeof PromptChatApiInterviewProgress>;

/** The variant of the LLMClient's A/B test that answered: a `smarter_experiment`. */
export const PromptChatApiExperimentVariant = z.looseObject({
  /** The name of the A/B test: the manifest's spec.config.experiment.name. */
  experiment: z.string(),
  /** a, the LLMClient's own settings, or the name of one of the variants. */
  variant: z.string(),
  /** The model that wrote the variant's answer. */
  model: z.string().nullish(),
  /** The temperature of the variant's request. */
  temperature: z.number().nullish(),
});
export type PromptChatApiExperimentVariant = z.infer<typeof PromptChatApiExperimentVariant>;

/** The prompt api's request body. */
export const PromptChatApiPromptRequest = z.looseObject({
  session_key: z.string().nullish(),
  messages: z.array(PromptChatApiMessage),
  /**
   * The answer to the tool call that the session's last prompt paused for. A prompt with an answer continues that
   * prompt, and its messages are ignored. A prompt without one declines every call that waits.
   */
  confirmation: PromptChatApiToolDecision.nullish(),
  /** The tokens of the files that the last of the messages is sent with, once they are ready. */
  smarter_attachments: z.array(z.string()).nullish(),
  /**
   * The answer to the question that the session's last prompt ended with. A prompt without one skips the question.
   */
  smarter_content_choice_answer: PromptChatApiContentChoiceAnswer.nullish(),
});
export type PromptChatApiPromptRequest = z.infer<typeof PromptChatApiPromptRequest>;

/** A request that Smarter sent to the LLM. */
export const PromptChatApiLLMClientRequest = PromptChatApiOrmModel.extend({
  llmclient: z.number().int(),
  request: PromptChatApiPromptRequest.nullish(),
  session_key: z.string().nullish(),
  is_aggregation: z.boolean().nullish(),
});
export type PromptChatApiLLMClientRequest = z.infer<typeof PromptChatApiLLMClientRequest>;

/** A tool call of the chat session. */
export const PromptChatApiPromptToolCall = PromptChatApiOrmModel.extend({
  prompt: z.number().int(),
  plugin: z.number().int().nullish(),
  function_name: z.string().nullish(),
  function_args: z.string().nullish(),
  request: JsonValue.nullish(),
  response: JsonValue.nullish(),
  /** The smarter_message_id of the LLM's message that made it. */
  message_id: z.string().default(""),
  /** What the tool returned. */
  output: z.string().default(""),
  /** The record locator of the plugin, MCPClient, Extension or Vectorsearch that answered it. */
  resource_locator: z.string().default(""),
});
export type PromptChatApiPromptToolCall = z.infer<typeof PromptChatApiPromptToolCall>;

/** A use of a plugin in the chat session. */
export const PromptChatApiPromptPluginUsage = PromptChatApiOrmModel.extend({
  prompt: z.number().int(),
  plugin: z.number().int(),
  input_text: z.string().nullish(),
});
export type PromptChatApiPromptPluginUsage = z.infer<typeof PromptChatApiPromptPluginUsage>;

/** A plugin selector's decision in the chat session. */
export const PromptChatApiPluginSelection = PromptChatApiOrmModel.extend({
  plugin_selector: z.number().int(),
  search_term: z.string().nullish(),
  messages: z.array(PromptChatApiMessage).nullish(),
  session_key: z.string().nullish(),
});
export type PromptChatApiPluginSelection = z.infer<typeof PromptChatApiPluginSelection>;

/** A person's like or dislike of one of the LLM's messages: a `smarter_feedback`. */
export const PromptChatApiFeedback = z.looseObject({
  /** The message's id, which the message has under the same key. */
  smarter_message_id: z.string(),
  /** like, dislike or neutral, or null when the person withdraws their vote. */
  vote: z.enum(["like", "dislike", "neutral"]).nullable(),
});
export type PromptChatApiFeedback = z.infer<typeof PromptChatApiFeedback>;

/** A person's feedback, wherever the api sends or returns it. */
export const PromptChatApiSmarterFeedback = z.looseObject({
  smarter_feedback: PromptChatApiFeedback,
});
export type PromptChatApiSmarterFeedback = z.infer<typeof PromptChatApiSmarterFeedback>;

/**
 * The chat session's history.
 *
 * `prompt_tool_call_history` is in the complete configuration, with `verbose`. The other histories
 * are returned only to the cli.
 */
export const PromptChatApiHistory = z.looseObject({
  /** The session's messages, which restore the chat thread. */
  chat_history: z.array(PromptChatApiMessage).default([]),
  /** The session's tool calls, with `verbose`. */
  prompt_tool_call_history: z.array(PromptChatApiPromptToolCall).nullish(),
  prompt_plugin_usage_history: z.array(PromptChatApiPromptPluginUsage).nullish(),
  plugin_selector_history: z.array(PromptChatApiPluginSelection).nullish(),
  llmclient_request_history: z.array(PromptChatApiLLMClientRequest).nullish(),
  /** The person's likes and dislikes of the session's messages. */
  feedback: z.array(PromptChatApiSmarterFeedback).default([]),
  /** The questions with options that the session asked, with the person's answers. */
  content_choices: z.array(PromptChatApiSmarterContentChoice).default([]),
  /** How far the person is through the LLMClient's Interview, if the session started it. */
  interview: PromptChatApiInterviewProgress.nullish(),
  /** The tool call that waits for one of the LLMClient's approvers, if one does. */
  approval: PromptChatApiToolConfirmation.nullish(),
});
export type PromptChatApiHistory = z.infer<typeof PromptChatApiHistory>;

/**
 * The LLMClient's state.
 *
 * The complete configuration, with `verbose`, adds the rest of the platform's description of the LLMClient.
 */
export const PromptChatApiMetaData = z.looseObject({
  ready: z.boolean().nullish(),
  is_valid: z.boolean().nullish(),
  is_deployed: z.boolean().nullish(),
  /** True if the request's host is a custom domain. */
  is_custom_domain: z.boolean().nullish(),
  /** True if the LLMClient requires a Smarter api key, or a logged-in user. */
  is_authentication_required: z.boolean().nullish(),
});
export type PromptChatApiMetaData = z.infer<typeof PromptChatApiMetaData>;

/** The counts of a list of the LLMClient's plugins or extensions. */
export const PromptChatApiListMetaData = z.looseObject({
  total_plugins: z.number().int().nullish(),
  plugins_returned: z.number().int().nullish(),
  total_extensions: z.number().int().nullish(),
  extensions_returned: z.number().int().nullish(),
});
export type PromptChatApiListMetaData = z.infer<typeof PromptChatApiListMetaData>;

/** The LLMClient's plugins. The list itself is returned only in the complete configuration, with `verbose`. */
export const PromptChatApiPluginList = z.looseObject({
  meta_data: PromptChatApiListMetaData,
  plugins: z.array(PromptChatApiLLMClientPlugin).default([]),
});
export type PromptChatApiPluginList = z.infer<typeof PromptChatApiPluginList>;

/** The LLMClient's extensions. The list itself is returned only in the complete configuration, with `verbose`. */
export const PromptChatApiExtensionList = z.looseObject({
  meta_data: PromptChatApiListMetaData,
  extensions: z.array(PromptChatApiLLMClientExtension).default([]),
});
export type PromptChatApiExtensionList = z.infer<typeof PromptChatApiExtensionList>;

/**
 * An LLMClient's chat configuration: the LLMClient, the chat session's key and history, and its plugins and extensions.
 *
 * A new session's configuration has an empty history. Pass its `session_key` to the prompt api to
 * continue the session.
 */
export const PromptChatApiConfig = z.looseObject({
  contract: z.number().int().default(CHAT_CONTRACT_V2),
  /** The chat session's key. */
  session_key: z.string(),
  /** True for a workbench url. */
  sandbox_mode: z.boolean(),
  /** The platform's `ENABLE_REACTAPP_DEBUG_MODE` waffle switch. */
  debug_mode: z.boolean(),
  meta_data: PromptChatApiMetaData,
  llmclient: PromptChatApiLLMClient,
  history: PromptChatApiHistory,
  plugins: PromptChatApiPluginList,
  extensions: PromptChatApiExtensionList.nullish(),
});
export type PromptChatApiConfig = z.infer<typeof PromptChatApiConfig>;

/** The configuration api's request body. */
export const PromptChatApiConfigRequest = z.looseObject({
  /** The chat session's key, or null for a new session. */
  session_key: z.string().nullish(),
  /** Start a new session, rather than continue an authenticated user's latest one. */
  new_session: z.boolean().default(false),
});
export type PromptChatApiConfigRequest = z.infer<typeof PromptChatApiConfigRequest>;

/** The configuration api's response. */
export const PromptChatApiConfigResponse = PromptChatApiEnvelope.extend({ data: PromptChatApiConfig });
export type PromptChatApiConfigResponse = z.infer<typeof PromptChatApiConfigResponse>;

// ------------------------------------------------------------------------------
// the prompt api
// ------------------------------------------------------------------------------

/** A choice of a chat completion. */
export const PromptChatApiChoice = z.looseObject({
  index: z.number().int().default(0),
  /** e.g. stop, length or tool_calls. */
  finish_reason: z.string().nullish(),
  message: PromptChatApiMessage.nullish(),
});
export type PromptChatApiChoice = z.infer<typeof PromptChatApiChoice>;

/** The breakdown of a completion's tokens. */
export const PromptChatApiTokenDetails = z.looseObject({
  reasoning_tokens: z.number().int().nullish(),
  cached_tokens: z.number().int().nullish(),
  audio_tokens: z.number().int().nullish(),
});
export type PromptChatApiTokenDetails = z.infer<typeof PromptChatApiTokenDetails>;

/** A chat completion's token usage. */
export const PromptChatApiUsage = z.looseObject({
  prompt_tokens: z.number().int().nullish(),
  completion_tokens: z.number().int().nullish(),
  total_tokens: z.number().int().nullish(),
  prompt_tokens_details: PromptChatApiTokenDetails.nullish(),
  completion_tokens_details: PromptChatApiTokenDetails.nullish(),
});
export type PromptChatApiUsage = z.infer<typeof PromptChatApiUsage>;

/** The LLM's chat completion, in the format of the OpenAI api. */
export const PromptChatApiCompletion = z.looseObject({
  id: z.string().nullish(),
  object: z.string().nullish(),
  created: z.number().int().nullish(),
  model: z.string().nullish(),
  choices: z.array(PromptChatApiChoice).default([]),
  usage: PromptChatApiUsage.nullish(),
  system_fingerprint: z.string().nullish(),
  service_tier: z.string().nullish(),
});
export type PromptChatApiCompletion = z.infer<typeof PromptChatApiCompletion>;

/** The result of a prompt. */
export const PromptChatApiPromptResult = z.looseObject({
  contract: z.number().int().default(CHAT_CONTRACT_V2),
  /** The prompt's http status: 200, or the LLM provider's error status. */
  status: z.number().int(),
  /** The messages that the prompt added to the chat thread, in order. */
  messages: z.array(PromptChatApiMessage).default([]),
  /** The LLM's chat completion. */
  completion: PromptChatApiCompletion.nullish(),
  /** The plugins that Smarter selected. */
  plugins: z.array(z.string()).default([]),
  /** The functions that the LLM could call. */
  tools: z.array(z.string()).default([]),
  /**
   * The conversation, after this prompt, as the request body that Smarter sends to the LLM provider, in the Provider's
   * own api: OpenAI's Chat Completions, or Anthropic's Messages. In the web console's workbench only.
   */
  smarter_provider_request: z
    // Anthropic's request first: it alone requires max_tokens, so an OpenAI request never matches it.
    .lazy(() => z.union([PromptChatApiAnthropicRequest, PromptChatApiProviderRequest]))
    .nullish(),
  /** The tool call that the prompt paused for, until the user allows or denies it with the session's next prompt. */
  confirmation: PromptChatApiToolConfirmation.nullish(),
  /** The question that the LLM or an Interview asks, which the session's next prompt answers. */
  smarter_content_choice: PromptChatApiContentChoice.nullish(),
  /** How far the person is through the LLMClient's Interview, if the chat started it. */
  smarter_interview: PromptChatApiInterviewProgress.nullish(),
  /** The variant of the LLMClient's split A/B test that answered, if the session is part of one. */
  smarter_experiment: PromptChatApiExperimentVariant.nullish(),
});
export type PromptChatApiPromptResult = z.infer<typeof PromptChatApiPromptResult>;

/**
 * The text of the LLM's final reply: the last assistant message that has content, or an empty string.
 *
 * @param result - A prompt's result, e.g. a prompt response's `data`.
 * @returns The text.
 */
export function promptText(result: PromptChatApiPromptResult): string {
  const assistant = result.messages.filter((message) => message.role === "assistant");
  for (let i = assistant.length - 1; i >= 0; i--) {
    const message = assistant[i];
    const text = message === undefined ? "" : messageText(message);
    if (text) return text;
  }
  return "";
}

/**
 * The prompt api's response.
 *
 * A failed prompt has `error` too, and its `data.messages` include a `smarter_error` message. The SDK
 * adds a non-enumerable `text` getter to the responses that it returns: see {@link promptText}.
 */
export const PromptChatApiPromptResponse = PromptChatApiEnvelope.extend({
  data: PromptChatApiPromptResult,
  error: PromptChatApiErrorBody.nullish(),
});
export type PromptChatApiPromptResponse = z.infer<typeof PromptChatApiPromptResponse>;

/** A prompt response, with the text of the LLM's final reply. */
export type PromptResponse = PromptChatApiPromptResponse & {
  /** The text of the LLM's final reply. See {@link promptText}. */
  readonly text: string;
};

/**
 * Add the non-enumerable `text` getter to a prompt response.
 *
 * @param response - The response.
 * @returns The same object, as a {@link PromptResponse}.
 */
export function withPromptText(response: PromptChatApiPromptResponse): PromptResponse {
  if (!Object.prototype.hasOwnProperty.call(response, "text")) {
    Object.defineProperty(response, "text", {
      get: () => promptText(response.data),
      enumerable: false,
      configurable: true,
    });
  }
  return response as PromptResponse;
}

// ------------------------------------------------------------------------------
// the request that Smarter sends to the LLM provider
// ------------------------------------------------------------------------------

/**
 * The chat session's conversation, as the request body that Smarter sends to the LLM provider.
 *
 * It is a request to an OpenAI-compatible `v1/chat/completions` api, without any of Smarter's own
 * content: no `smarter` or `smarter_error` messages, no `smarter_*` fields, no api url or key. It can
 * be sent with curl, or to the Prompt Passthrough api. Its messages are the whole conversation,
 * including the latest answer, so that the next user message can be added. Its model, temperature,
 * token limit and tools are the latest prompt's. A prompt's result includes it, as
 * `smarter_provider_request`, in the web console's workbench only. Fields without a value are left out.
 */
export const PromptChatApiProviderRequest = z.looseObject({
  /** The LLM's model, e.g. gpt-4o-mini. */
  model: z.string().nullish(),
  /** The conversation's system, user, assistant and tool messages. */
  messages: z.array(PromptChatApiMessage).default([]),
  temperature: z.number().nullish(),
  max_completion_tokens: z.number().int().nullish(),
  /** The function definitions that the LLM may call, in the OpenAI format. */
  tools: z.array(JsonObject).nullish(),
  /** `auto`, when the request has tools. */
  tool_choice: z.string().nullish(),
  /** `none`, for a model that requires it with tools. */
  reasoning_effort: z.string().nullish(),
});
export type PromptChatApiProviderRequest = z.infer<typeof PromptChatApiProviderRequest>;

/**
 * A turn of a conversation, in the format of Anthropic's Messages api.
 *
 * The api has no system or tool messages: the system prompt is the request's `system`, an assistant's tool calls are
 * its `tool_use` blocks, and the tools' results are `tool_result` blocks of the user's turn that follows.
 */
export const PromptChatApiAnthropicMessage = z.looseObject({
  /** Whose turn it is. */
  role: z.enum(["user", "assistant"]),
  /** The turn's text, or its blocks: text, image, tool_use and tool_result blocks. */
  content: z.union([z.string(), z.array(JsonObject)]),
});
export type PromptChatApiAnthropicMessage = z.infer<typeof PromptChatApiAnthropicMessage>;

/**
 * The chat session's conversation, as the body of a request to Anthropic's `v1/messages` api.
 *
 * It is what Smarter sends to a Provider whose `api` is `anthropic-messages`: the conversation of {@link
 * PromptChatApiProviderRequest}, translated. Fields without a value are left out.
 */
export const PromptChatApiAnthropicRequest = z.looseObject({
  /** The LLM's model, e.g. claude-opus-5-5. */
  model: z.string().nullish(),
  /** The most tokens that the answer may have, which the api requires. */
  max_tokens: z.number().int(),
  /** The system prompt. */
  system: z.string().nullish(),
  /** The conversation's turns, the user's and the assistant's in turn. */
  messages: z.array(PromptChatApiAnthropicMessage).default([]),
  /** The tools that the LLM may call: a name, a description and an input_schema each. */
  tools: z.array(JsonObject).nullish(),
  /** `{"type": "auto"}`, when the request has tools. */
  tool_choice: JsonObject.nullish(),
  /** The effort of the answer, e.g. `{"effort": "low"}`. */
  output_config: JsonObject.nullish(),
});
export type PromptChatApiAnthropicRequest = z.infer<typeof PromptChatApiAnthropicRequest>;

// ------------------------------------------------------------------------------
// the feedback api
// ------------------------------------------------------------------------------

/** The feedback api's request body: a person's vote on one of the LLM's messages, which replaces their last. */
export const PromptChatApiFeedbackRequest = PromptChatApiSmarterFeedback.extend({
  /** The chat session's key, unless the session_key query parameter has it. */
  session_key: z.string().nullish(),
});
export type PromptChatApiFeedbackRequest = z.infer<typeof PromptChatApiFeedbackRequest>;

/** The feedback api's request body for a side-by-side pair: the person's pick, which is final. */
export const PromptChatApiPickRequest = z.looseObject({
  /** The chat session's key, unless the session_key query parameter has it. */
  session_key: z.string().nullish(),
  /** The pick, whose smarter_message_id is that of the message that shows the pair. */
  smarter_content_choice_answer: PromptChatApiContentChoiceAnswer,
});
export type PromptChatApiPickRequest = z.infer<typeof PromptChatApiPickRequest>;

/**
 * The feedback api's request body that asks the LLMClient to forget the visitor.
 *
 * It deletes the visitor's profile, and the facts that the LLMClient remembers about them. Their chat sessions and
 * votes stay, and no longer name them.
 */
export const PromptChatApiForgetRequest = z.looseObject({
  /** The chat session's key, unless the session_key query parameter has it. */
  session_key: z.string().nullish(),
  /** Always true. */
  smarter_forget_me: z.literal(true),
});
export type PromptChatApiForgetRequest = z.infer<typeof PromptChatApiForgetRequest>;

/** The answer to a request to forget the visitor. */
export const PromptChatApiSmarterForgotten = z.looseObject({
  /** True if the LLMClient had a profile of the visitor, which it deleted. */
  smarter_forgotten: z.boolean(),
});
export type PromptChatApiSmarterForgotten = z.infer<typeof PromptChatApiSmarterForgotten>;

/** The feedback api's response: the saved vote, the pair with the person's pick, or whether it forgot them. */
export const PromptChatApiFeedbackResponse = PromptChatApiEnvelope.extend({
  data: z.union([PromptChatApiSmarterFeedback, PromptChatApiSmarterContentChoice, PromptChatApiSmarterForgotten]),
});
export type PromptChatApiFeedbackResponse = z.infer<typeof PromptChatApiFeedbackResponse>;

// ------------------------------------------------------------------------------
// the transcription api
// ------------------------------------------------------------------------------

/** A recording of what a person said into the chat's microphone. */
export const PromptChatApiRecording = z.looseObject({
  /** The recording, base64-encoded: at most about three minutes. */
  data: z.string(),
  /** The recording's format. */
  format: z.enum(["webm", "ogg", "mp4", "m4a", "mp3", "wav"]),
});
export type PromptChatApiRecording = z.infer<typeof PromptChatApiRecording>;

/** The transcription api's request body: a recording, to turn into text. */
export const PromptChatApiTranscriptionRequest = z.looseObject({
  /** The chat session's key, unless the session_key query parameter has it. */
  session_key: z.string().nullish(),
  smarter_transcription: PromptChatApiRecording,
});
export type PromptChatApiTranscriptionRequest = z.infer<typeof PromptChatApiTranscriptionRequest>;

/** What a recording says. */
export const PromptChatApiTranscript = z.looseObject({
  /** The text. */
  text: z.string(),
});
export type PromptChatApiTranscript = z.infer<typeof PromptChatApiTranscript>;

/** The transcription api's data. */
export const PromptChatApiSmarterTranscript = z.looseObject({
  smarter_transcription: PromptChatApiTranscript,
});
export type PromptChatApiSmarterTranscript = z.infer<typeof PromptChatApiSmarterTranscript>;

/** The transcription api's response: the recording's text. */
export const PromptChatApiTranscriptionResponse = PromptChatApiEnvelope.extend({
  data: PromptChatApiSmarterTranscript,
});
export type PromptChatApiTranscriptionResponse = z.infer<typeof PromptChatApiTranscriptionResponse>;

// ------------------------------------------------------------------------------
// the attachment api
// ------------------------------------------------------------------------------

/**
 * The attachment api's request body, once a file is uploaded: which files are ready, or which one to delete.
 *
 * The upload itself is a form (`multipart/form-data`), whose `file` is the file.
 */
export const PromptChatApiAttachmentRequest = z.looseObject({
  /** The chat session's key, unless the session_key query parameter has it. */
  session_key: z.string().nullish(),
  /** The tokens of the files that the chat asks about. */
  smarter_attachments: z.array(z.string()).default([]),
  /** The token of a file to delete. */
  smarter_remove_attachment: z.string().nullish(),
});
export type PromptChatApiAttachmentRequest = z.infer<typeof PromptChatApiAttachmentRequest>;

/** The attachment api's data. */
export const PromptChatApiSmarterAttachments = z.looseObject({
  smarter_attachments: z.array(PromptChatApiAttachment),
});
export type PromptChatApiSmarterAttachments = z.infer<typeof PromptChatApiSmarterAttachments>;

/** The attachment api's response: the uploaded file, or the files that the chat asked about. */
export const PromptChatApiAttachmentResponse = PromptChatApiEnvelope.extend({
  data: PromptChatApiSmarterAttachments,
});
export type PromptChatApiAttachmentResponse = z.infer<typeof PromptChatApiAttachmentResponse>;

// ------------------------------------------------------------------------------
// the prompt's Server-Sent Events
// ------------------------------------------------------------------------------

/**
 * The data of a `progress` event: a step of a running prompt.
 *
 * Events may carry more fields, depending on their type, e.g. `tool` and `arguments`.
 */
export const PromptChatApiProgressEvent = z.looseObject({
  /** llm_request, tool_requested, tool_responded, plugin_called, mcp_tool_called, mcp_tool_responded or mcp_tool_failed. */
  type: z.string(),
  /** A short sentence, which a chat ui can display as is. */
  message: z.string(),
});
export type PromptChatApiProgressEvent = z.infer<typeof PromptChatApiProgressEvent>;

/** The data of the final `result` event. */
export const PromptChatApiProgressResult = z.looseObject({
  /** The prompt's http status. */
  status: z.number().int(),
  /** Exactly the JSON of a non-streaming response. */
  response: z.union([PromptChatApiPromptResponse, PromptChatApiErrorResponse]),
});
export type PromptChatApiProgressResult = z.infer<typeof PromptChatApiProgressResult>;
