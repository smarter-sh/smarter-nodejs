/**
 * The manifest of an Orchestrator: several LLMClients that work together on one objective.
 *
 * See [Orchestrator](https://docs.smarter.sh/smarter-resources/smarter-orchestrator.html) in the Smarter documentation.
 */

/**
 * The part this LLMClient plays in the Orchestrator: planner, executor, critic, router, summarizer or tool_caller. The supervisor strategy needs a planner, and the router strategy a router.
 */
export type HarnessRole = "planner" | "executor" | "critic" | "router" | "summarizer" | "tool_caller";
/**
 * How the Orchestrator coordinates its LLMClients: sequential, parallel, supervisor, router, semantic_router, voting or debate. Supervisor needs a harness with role planner, router one with role router, semantic_router example prompts in each harness's config, and voting and debate at least two harnesses.
 */
export type OrchestrationStrategy =
  "sequential" | "parallel" | "supervisor" | "router" | "semantic_router" | "voting" | "debate";

/**
 * The manifest of an Orchestrator: several LLMClients that work together on one objective.
 */
export interface SAMOrchestrator {
  /**
   * The version of the manifest's format: smarter.sh/v1.
   */
  apiVersion: string;
  /**
   * The kind of resource that the manifest declares.
   */
  kind: string;
  metadata: SAMOrchestratorMetadata;
  spec: SAMOrchestratorSpec;
  /**
   * What Smarter reports about the Orchestrator. Read only: it is ignored when a manifest is applied.
   */
  status?: SAMOrchestratorStatus | null;
  [k: string]: unknown | undefined;
}
/**
 * The name, description, version, tags and annotations of the Orchestrator.
 */
export interface SAMOrchestratorMetadata {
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
 * The settings of the Orchestrator.
 */
export interface SAMOrchestratorSpec {
  config: SAMOrchestratorSpecConfig;
  /**
   * Who may see the resource: private or shared. A private resource is visible to its owner only, not even to the admins of the owner's account. A shared resource is also visible to the members of the owner's account, and of the accounts that it shares its resources with. Optional. The default is private, so applying a manifest without it makes the resource private. Only the Smarter account's own resources default to shared. Example: shared.
   */
  sharing?: ("private" | "shared") | null;
  [k: string]: unknown | undefined;
}
/**
 * The LLMClients that work together, and the strategy that coordinates them.
 */
export interface SAMOrchestratorSpecConfig {
  /**
   * The LLMClients that work together, and the role of each.
   *
   * @minItems 1
   */
  harnesses: [SAMOrchestratorHarnessConfig, ...SAMOrchestratorHarnessConfig[]];
  /**
   * Whether the Orchestrator can be run.
   */
  isActive?: boolean;
  /**
   * The largest number of iterations before the Orchestrator stops.
   */
  maxIterations?: number;
  strategy?: OrchestrationStrategy;
  [k: string]: unknown | undefined;
}
/**
 * One of the LLMClients of an Orchestrator, and its role.
 *
 * `llmClientName` is resolved when the manifest is applied: in the account of `accountNumber` if it is given,
 * and otherwise to the nearest LLMClient of that name in the owner's account tree (ADR-036, ADR-037).
 */
export interface SAMOrchestratorHarnessConfig {
  /**
   * The account that the LLMClient belongs to, e.g. a department's, which the Orchestrator's owner must be able to read. Defaults to the nearest LLMClient of that name in the owner's account tree (ADR-036).
   */
  accountNumber?: string | null;
  /**
   * Settings that apply to the LLMClient only in this Orchestrator, e.g. its temperature. In the semantic_router strategy, they include the LLMClient's route: utterances, a list of example prompts that it answers; threshold, the similarity to one of them that an objective must reach, from 0 to 1, 0.3 by default; and fallback, true for the one LLMClient that answers the objectives that match no route.
   */
  config?: {
    [k: string]: unknown | undefined;
  };
  /**
   * The position of the LLMClient in the order in which they run. Used by the sequential and supervisor strategies.
   */
  executionOrder?: number;
  /**
   * Whether the LLMClient takes part. An inactive one is skipped.
   */
  isActive?: boolean;
  /**
   * The name of the LLMClient.
   */
  llmClientName: string;
  role?: HarnessRole;
  [k: string]: unknown | undefined;
}
/**
 * The owner of an Orchestrator, as `smarter describe` reports it.
 */
export interface SAMOrchestratorStatus {
  /**
   * The account number of the Orchestrator's owner. Read only.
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
   * The username of the Orchestrator's owner. Read only.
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
