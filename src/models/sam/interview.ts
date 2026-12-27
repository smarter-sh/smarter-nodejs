/**
 * The manifest of an Interview: a structured conversation, such as a form, a quiz, an order or a poll.
 *
 * See [Interview](https://docs.smarter.sh/smarter-resources/smarter-interview.html) in the Smarter documentation.
 */

/**
 * The manifest of an Interview: a structured conversation, such as a form, a quiz, an order or a poll.
 */
export interface SAMInterview {
  /**
   * The version of the manifest's format: smarter.sh/v1.
   */
  apiVersion: string;
  /**
   * The kind of resource that the manifest declares.
   */
  kind: string;
  metadata: SAMInterviewMetadata;
  spec: SAMInterviewSpec;
  /**
   * What Smarter reports about the Interview. Read only: it is ignored when a manifest is applied.
   */
  status?: SAMInterviewStatus | null;
  [k: string]: unknown | undefined;
}
/**
 * The name, description, version, tags and annotations of the Interview.
 */
export interface SAMInterviewMetadata {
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
 * The settings of the Interview.
 */
export interface SAMInterviewSpec {
  /**
   * What the Interview is for. One of: ['survey', 'quiz', 'order', 'booking', 'application', 'triage', 'attestation', 'poll', 'checklist'].
   */
  mode: "survey" | "quiz" | "order" | "booking" | "application" | "triage" | "attestation" | "poll" | "checklist";
  /**
   * The currency of an order, or the Catalog that its cart sells from. Only for mode: order.
   */
  order?: SAMInterviewSpecOrder | null;
  /**
   * Who sees the totals of a poll, and whether votes are anonymous. Only with mode: poll.
   */
  poll?: SAMInterviewSpecPoll | null;
  /**
   * The passing score, attempts and time limit of a quiz. Only with mode: quiz.
   */
  quiz?: SAMInterviewSpecQuiz | null;
  /**
   * The tool that prices an order's fees and taxes before the person confirms it. Only for mode: order. Without it, the person confirms the order's total.
   */
  quote?: SAMInterviewSpecQuote | null;
  /**
   * Who may see the resource: private or shared. A private resource is visible to its owner only, not even to the admins of the owner's account. A shared resource is also visible to the members of the owner's account, and of the accounts that it shares its resources with. Optional. The default is private, so applying a manifest without it makes the resource private. Only the Smarter account's own resources default to shared. Example: shared.
   */
  sharing?: ("private" | "shared") | null;
  /**
   * The name of the first step. Defaults to the first one of steps.
   */
  start?: string | null;
  /**
   * What the Interview shows and asks. At most 200.
   *
   * @minItems 1
   * @maxItems 200
   */
  steps: [SAMInterviewSpecStep, ...SAMInterviewSpecStep[]];
  /**
   * The tool that receives the record when the person finishes. Only for modes order, booking, application, triage, checklist. Without it, the record is only saved.
   */
  submit?: SAMInterviewSpecSubmit | null;
  [k: string]: unknown | undefined;
}
/**
 * The currency of an order, and the Catalog from which it is made.
 */
export interface SAMInterviewSpecOrder {
  /**
   * The name of the Catalog that the order's cart step sells from: the person's own, or one that is shared with their account. Smarter checks each line of the cart against it, and computes every price from it.
   */
  catalog?: string | null;
  /**
   * The ISO 4217 code of the prices' currency, e.g. EUR. Defaults to USD. An order with a catalog takes the Catalog's currency, and sets none.
   */
  currency?: string | null;
  [k: string]: unknown | undefined;
}
/**
 * Who sees the totals of a poll, and whether votes are anonymous.
 */
export interface SAMInterviewSpecPoll {
  /**
   * Whether the record of each vote leaves out who voted. Defaults to false.
   */
  anonymous?: boolean;
  /**
   * When the person sees the totals. One of: ['afterVote', 'atEnd', 'never']. Defaults to afterVote.
   */
  showResults?: "afterVote" | "atEnd" | "never";
  [k: string]: unknown | undefined;
}
/**
 * The passing score, attempts and time limit of a quiz.
 */
export interface SAMInterviewSpecQuiz {
  /**
   * How often a signed-in person may take the quiz. An anonymous person's attempts are not counted: see requireSignIn. Defaults to any number.
   */
  maxAttempts?: number | null;
  /**
   * The percentage of the points that passes the quiz. Defaults to 70.
   */
  passingScore?: number;
  /**
   * Whether only a signed-in person may take the quiz, so that maxAttempts holds for everyone who takes it. An anonymous person is asked to sign in. Defaults to False.
   */
  requireSignIn?: boolean;
  /**
   * When the quiz shows the right answers. One of: ['never', 'afterEach', 'atEnd']. Defaults to atEnd.
   */
  showAnswers?: "never" | "afterEach" | "atEnd";
  /**
   * The number of minutes in which the person must finish the quiz. Defaults to no limit.
   */
  timeLimitMinutes?: number | null;
  [k: string]: unknown | undefined;
}
/**
 * The tool that prices an order before the person confirms it.
 */
export interface SAMInterviewSpecQuote {
  /**
   * The name of one of the LLMClient's tools, e.g. a plugin, an MCP server's tool or an extension's tool, which Smarter calls with the order's record before the person confirms it. Its result is a JSON object whose status is quoted, with the charges to add to the order, e.g. delivery and taxes, each a label and an amount, or rejected, with a reason. Smarter adds the charges to the order's total itself.
   */
  tool: string;
  [k: string]: unknown | undefined;
}
/**
 * One step of an interview: a question to answer, or content to read.
 */
export interface SAMInterviewSpecStep {
  /**
   * Whether the person may write an answer of their own to a multipleChoice. Defaults to false.
   */
  allowOther?: boolean;
  /**
   * The right options of a quiz's multipleChoice. The answer is right if it picks all of them and no other.
   */
  correct?: string[] | null;
  /**
   * The format of a field's answer, which Smarter checks. One of: ['text', 'email', 'phone', 'date', 'number', 'url', 'address', 'datetime']. Defaults to text.
   */
  format?: ("text" | "email" | "phone" | "date" | "number" | "url" | "address" | "datetime") | null;
  /**
   * Whether a field whose format is datetime refuses a time that has passed, e.g. for a delivery or a pickup. Defaults to false.
   */
  future?: boolean | null;
  /**
   * How the LLM fills in a pair's or a multipleChoice's options, or a content's text, when the person reaches the step. The step's own are shown if it fails.
   */
  generate?: SAMInterviewSpecGenerate | null;
  /**
   * What the LLM is told while it takes an order in a cart step, besides how to use the cart, e.g. to suggest a drink with every pizza.
   */
  instructions?: string | null;
  /**
   * How many options of a multipleChoice the person may pick. Defaults to 1, or to all of them if the step has several correct options.
   */
  maxPicks?: number | null;
  /**
   * The largest answer to a field whose format is number.
   */
  maxValue?: number | null;
  /**
   * The smallest answer to a field whose format is number.
   */
  minValue?: number | null;
  /**
   * The step's name, in snake_case, which goTo refers to. Unique.
   */
  name: string;
  /**
   * The rules that choose the next step, the first that matches the answer first. Without one that matches, the following step of the list comes next.
   */
  next?: SAMInterviewSpecRule[];
  /**
   * The options of a pair (exactly 2, each at most 2000 characters of Markdown) or a multipleChoice (2 to 10, each at most 200 characters). An order's option may be an object, with its text, price and maxQuantity.
   */
  options?: (string | SAMInterviewSpecOption)[] | null;
  /**
   * A regular expression that the whole of a field's text answer must match.
   */
  pattern?: string | null;
  /**
   * What the right answer earns, for a step with correct or rubric. Defaults to 1.
   */
  points?: number | null;
  /**
   * The question, or the content to show, in Markdown.
   */
  prompt: string;
  /**
   * Whether a field must be answered. Defaults to true. The person skips a field that isn't required by sending a message that says so, e.g. skip.
   */
  required?: boolean | null;
  /**
   * Where a triage's outcome sends the record, e.g. billing. It is saved with the record, and submit.tool receives it.
   */
  route?: string | null;
  /**
   * What a good answer to a quiz's text says. The LLM grades the answer by it.
   */
  rubric?: string | null;
  /**
   * The highest number of a rating. Defaults to 5.
   */
  scale?: number | null;
  /**
   * The time zone in which a field whose format is datetime reads the person's answer, as an IANA name, e.g. America/Toronto. Defaults to UTC.
   */
  timezone?: string | null;
  /**
   * What the step shows or asks. One of: ['content', 'pair', 'multipleChoice', 'rating', 'text', 'field', 'check', 'outcome', 'attest', 'cart'].
   */
  type: "content" | "pair" | "multipleChoice" | "rating" | "text" | "field" | "check" | "outcome" | "attest" | "cart";
  /**
   * The tool that checks a field's answer, e.g. an address against a geocoder. Smarter asks the step again when the tool refuses the answer, or can't be reached.
   */
  validator?: SAMInterviewSpecValidator | null;
  [k: string]: unknown | undefined;
}
/**
 * The instructions with which the LLM writes a step when the person reaches it.
 */
export interface SAMInterviewSpecGenerate {
  /**
   * How the LLM fills the step in when the person reaches it, e.g. which tool to look the options up with.
   */
  instructions: string;
  [k: string]: unknown | undefined;
}
/**
 * A rule that chooses the next step from the person's answer.
 */
export interface SAMInterviewSpecRule {
  /**
   * The name of the step that comes next, or end to finish.
   */
  goTo: string;
  /**
   * The answers that the rule applies to: an option's text, a rating, or one of ['correct', 'incorrect', 'both', 'neither']. Without it, the rule applies to every answer.
   */
  when?: string[] | null;
  [k: string]: unknown | undefined;
}
/**
 * One of the options of a step, written as an object because it has a price.
 */
export interface SAMInterviewSpecOption {
  /**
   * How many of it the person may order. Defaults to 1. Only for mode: order.
   */
  maxQuantity?: number | null;
  /**
   * What one of it costs, in order.currency. Only for mode: order.
   */
  price?: number | null;
  /**
   * The text of the option, which the person sees.
   */
  text: string;
  [k: string]: unknown | undefined;
}
/**
 * The tool that checks a person's answer.
 */
export interface SAMInterviewSpecValidator {
  /**
   * The name of one of the LLMClient's tools, e.g. a plugin, an MCP server's tool or an extension's tool, which Smarter calls with a field's answer once it passes the format's own checks. Its result is a JSON object whose status is valid, invalid, with a reason, or suggestions, with the values to choose from. A valid result may give a value, e.g. the address that a geocoder found, which Smarter keeps in place of the answer's own.
   */
  tool: string;
  [k: string]: unknown | undefined;
}
/**
 * The tool that receives the answers once the person finishes.
 */
export interface SAMInterviewSpecSubmit {
  /**
   * The name of one of the LLMClient's tools, e.g. a plugin, an MCP server's tool or an extension's tool, which Smarter calls with the run's record as JSON once the person finishes. If its result is a JSON object whose status is rejected, the submission failed, and its reason is shown.
   */
  tool: string;
  [k: string]: unknown | undefined;
}
/**
 * The owner of an Interview, as `smarter describe` reports it.
 *
 * Read only. The LLMClients that use the Interview are reported in `dependencies`.
 */
export interface SAMInterviewStatus {
  /**
   * The account number of the Interview's owner. Read only.
   */
  accountNumber: string;
  /**
   * When the resource was created. Read only.
   */
  created: string;
  /**
   * The resources that refer to this one. It can't be deleted until each of them is deleted, or no longer refers to it. Lists only the resources that you can read. Read only.
   */
  dependencies?: SAMDependency[] | null;
  /**
   * When the resource was last changed. Read only.
   */
  modified: string;
  /**
   * The resource's unique identifier in Smarter's reports and logs. Read only.
   */
  recordLocator: string;
  /**
   * The username of the Interview's owner. Read only.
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
