/**
 * The manifest of a Guardrail: a rule that inspects the text between people, an LLM and its tools.
 *
 * See [Guardrail](https://docs.smarter.sh/smarter-resources/smarter-guardrail.html) in the Smarter documentation.
 */

/**
 * The manifest of a Guardrail: a rule that inspects the text between people, an LLM and its tools.
 */
export interface SAMGuardrail {
  /**
   * The version of the manifest's format: smarter.sh/v1.
   */
  apiVersion: string;
  /**
   * The kind of resource that the manifest declares.
   */
  kind: string;
  metadata: SAMGuardrailMetadata;
  spec: SAMGuardrailSpec;
  /**
   * What Smarter reports about the Guardrail. Read only: it is ignored when a manifest is applied.
   */
  status?: SAMGuardrailStatus | null;
  [k: string]: unknown | undefined;
}
/**
 * The name, description, version, tags and annotations of the Guardrail.
 */
export interface SAMGuardrailMetadata {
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
 * The settings of the Guardrail.
 */
export interface SAMGuardrailSpec {
  config: SAMGuardrailSpecConfig;
  /**
   * Who may see the resource: private or shared. A private resource is visible to its owner only, not even to the admins of the owner's account. A shared resource is also visible to the members of the owner's account, and of the accounts that it shares its resources with. Optional. The default is private, so applying a manifest without it makes the resource private. Only the Smarter account's own resources default to shared. Example: shared.
   */
  sharing?: ("private" | "shared") | null;
  [k: string]: unknown | undefined;
}
/**
 * When the guardrail runs, what it detects, and what it does then.
 */
export interface SAMGuardrailSpecConfig {
  /**
   * What the guardrail does when it triggers. One of: ['log', 'flag', 'redact', 'transform', 'block', 'escalate'].
   */
  action: "log" | "flag" | "redact" | "transform" | "block" | "escalate";
  /**
   * Whether upper and lower case must match. Only with the keyword strategy.
   */
  caseSensitive?: boolean;
  /**
   * The moderation strategy's categories. Empty means all. Any of: ['harassment', 'harassment/threatening', 'hate', 'hate/threatening', 'illicit', 'illicit/violent', 'self-harm', 'self-harm/intent', 'self-harm/instructions', 'sexual', 'sexual/minors', 'violence', 'violence/graphic'].
   */
  categories?: string[] | null;
  /**
   * The risk the guardrail addresses. One of: ['pii', 'secrets', 'prompt_injection', 'jailbreak', 'toxicity', 'self_harm', 'hallucination', 'off_topic', 'compliance', 'formatting', 'custom'].
   */
  category?:
    | "pii"
    | "secrets"
    | "prompt_injection"
    | "jailbreak"
    | "toxicity"
    | "self_harm"
    | "hallucination"
    | "off_topic"
    | "compliance"
    | "formatting"
    | "custom";
  /**
   * The built-in detectors to run. Any of: ['credit_card', 'us_ssn', 'email', 'phone_number', 'ip_address', 'iban', 'aws_access_key', 'private_key', 'api_key', 'jwt', 'password_assignment', 'nested_encoding']. Only with the detector strategy.
   */
  detectors?: string[] | null;
  /**
   * Whether to block the prompt when the check itself fails, e.g. because the LLM provider is unavailable. Otherwise the failure is recorded, and the prompt continues.
   */
  failClosed?: boolean;
  /**
   * The flags of the regular expression. Any of: ['IGNORECASE', 'MULTILINE', 'DOTALL']. Only with the regex strategy.
   */
  flags?: string[] | null;
  /**
   * Whether the guardrail runs. An inactive guardrail is skipped.
   */
  isActive?: boolean;
  /**
   * The llm_judge strategy's prompt, with a {text} placeholder for the text to judge. Any other braces must be doubled, e.g. {{ and }}.
   */
  judgePrompt?: string | null;
  /**
   * The words and phrases to search for. Only with the keyword strategy.
   */
  keywords?: string[] | null;
  /**
   * The message that the user sees in place of the LLM's reply when the guardrail blocks a prompt.
   */
  message?: string | null;
  /**
   * Whether the guardrail takes its action (enforce), or only records what the action would have been (monitor).
   */
  mode?: "enforce" | "monitor";
  /**
   * The model of the semantic, moderation and llm_judge strategies.
   */
  model?: string | null;
  /**
   * Whether the regex, keyword and detector strategies also match the text as it reads with invisible characters removed, look-alike letters folded, and HTML entities, percent-encoding and base64 decoded. Defaults to true.
   */
  normalize?: boolean;
  /**
   * The regular expression to search for. Only with the regex strategy.
   */
  pattern?: string | null;
  /**
   * The position of the guardrail in the order in which guardrails run. Lower numbers run first.
   */
  priority?: number;
  /**
   * The name of the Smarter LLM Provider that the semantic, moderation and llm_judge strategies call. Defaults to openai.
   */
  provider?: string | null;
  /**
   * Examples of the text to detect, with which the text is compared by meaning. Only with the semantic strategy.
   */
  referenceTexts?: string[] | null;
  /**
   * What redact and transform replace each match with. Defaults to [REDACTED], which an empty replacement also means. {label} is replaced with what matched, e.g. credit_card. For the regex strategy, transform may refer to groups, e.g. \1.
   */
  replacement?: string | null;
  /**
   * The severity of a violation, from 1 (low) to 5 (critical), for reports and reviews.
   */
  severity?: number;
  /**
   * When the guardrail runs. One of: ['input', 'output', 'tool', 'both', 'all', 'definition', 'arguments'].
   */
  stage: "input" | "output" | "tool" | "both" | "all" | "definition" | "arguments";
  /**
   * How the guardrail detects. One of: ['regex', 'keyword', 'detector', 'semantic', 'moderation', 'llm_judge'].
   */
  strategy: "regex" | "keyword" | "detector" | "semantic" | "moderation" | "llm_judge";
  /**
   * The minimum confidence, from 0 to 1, at which the semantic, moderation and llm_judge strategies trigger. Defaults to 0.8.
   */
  threshold?: number | null;
  /**
   * Whether a keyword must match a whole word. Only with the keyword strategy.
   */
  wholeWord?: boolean;
  [k: string]: unknown | undefined;
}
/**
 * The owner of a guardrail, and how often it has triggered.
 *
 * Read only. Besides ownership, it reports the guardrail's events of the last 30 days. The
 * LLMClients that use it are reported in `dependencies`.
 */
export interface SAMGuardrailStatus {
  /**
   * The account number of the Guardrail's owner. Read only.
   */
  accountNumber: string;
  /**
   * How many prompts this Guardrail blocked in the last 30 days. Read only.
   */
  blocked?: number | null;
  /**
   * When the resource was created. Read only.
   */
  created: string;
  /**
   * The resources that refer to this one. It can't be deleted until each of them is deleted, or no longer refers to it. Lists only the resources that you can read. Read only.
   */
  dependencies?: SAMDependency[] | null;
  /**
   * How many times this Guardrail failed to run in the last 30 days. Read only.
   */
  errors?: number | null;
  /**
   * When the guardrail last detected something. Read only.
   */
  lastTriggered?: string | null;
  /**
   * When the resource was last changed. Read only.
   */
  modified: string;
  /**
   * The resource's unique identifier in Smarter's reports and logs. Read only.
   */
  recordLocator: string;
  /**
   * How many times this Guardrail triggered in the last 30 days. Read only.
   */
  triggered?: number | null;
  /**
   * The username of the Guardrail's owner. Read only.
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
