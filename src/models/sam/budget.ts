/**
 * The manifest of a budget: how much may be spent, over what time, and by whom.
 *
 * See [Budget](https://docs.smarter.sh/smarter-resources/smarter-budget.html) in the Smarter documentation.
 */

/**
 * The manifest of a budget: how much may be spent, over what time, and by whom.
 *
 * A budget might be an allowance of $10 a month for each student of a course, a limit of $10,000 for a client's
 * project, or a rate limit of 50,000 tokens an hour for an application. It is a policy, not a pot of money: each
 * person or resource to which it applies has the whole limit to itself.
 *
 * `smarter apply` creates or changes the budget that a manifest describes, which only a superuser may do. `smarter
 * describe` returns its manifest, with what has been spent so far. For example:
 *
 * ```yaml
 * apiVersion: smarter.sh/v1
 * kind: Budget
 * metadata:
 *   name: biology_101_allowance
 *   description: Each student may spend $10 a month.
 *   version: 1.0.0
 * spec:
 *   config:
 *     unit: cost
 *     period: month
 *     periodicLimit: 10.00
 *     action: block
 *   resources:
 *     - kind: User
 *       name: student1
 * ```
 *
 * **Fields**
 *
 * - `metadata`: the budget's name, which is unique on the platform, and what the budget is for.
 * - `spec`: the limits, in `config`, and the people and resources to which they apply, in `resources`.
 * - `status`: what each of the resources has spent, and whether the budget blocks it now. It is read-only, and
 *   ignored in a manifest that is applied.
 *
 * A user who isn't a superuser can describe only a budget that applies to them, or to something whose budgets they may
 * see.
 */
export interface SAMBudget {
  /**
   * The version of the manifest's format: smarter.sh/v1.
   */
  apiVersion: string;
  /**
   * The kind of resource that the manifest declares.
   */
  kind: string;
  metadata: SAMBudgetMetadata;
  spec: SAMBudgetSpec;
  /**
   * What Smarter reports about the Budget. Read only: it is ignored when a manifest is applied.
   */
  status?: SAMBudgetStatus | null;
  [k: string]: unknown | undefined;
}
/**
 * The name, description, version, tags and annotations of the Budget.
 */
export interface SAMBudgetMetadata {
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
 * The settings of the Budget.
 */
export interface SAMBudgetSpec {
  config: SAMBudgetSpecConfig;
  /**
   * The resources that the Budget is enforced on. Resources that are removed from the list are detached.
   *
   * @maxItems 1000
   */
  resources?: SAMBudgetSpecResource[];
  [k: string]: unknown | undefined;
}
/**
 * How much may be spent, in what time, and what happens when a limit is reached.
 */
export interface SAMBudgetSpecConfig {
  /**
   * The most that may be spent in total, from when the budget is attached, in USD to the cent, or in tokens. 0 means no limit.
   */
  absoluteLimit?: number | string;
  /**
   * What happens when a limit is reached: block refuses further charges, and warn only sends a warning.
   */
  action?: "block" | "warn";
  /**
   * The billing periods, from when the budget is attached, after which it no longer applies. 0 means never.
   */
  duration?: number;
  /**
   * What people are told when the budget blocks their request. Defaults to a description of the limit that was reached.
   */
  message?: string | null;
  /**
   * The length of a billing period, in which periodicLimit applies and duration is counted.
   */
  period?: "hour" | "day" | "week" | "month";
  /**
   * The most that may be spent in a billing period, in USD to the cent, or in tokens. 0 means no limit.
   */
  periodicLimit?: number | string;
  /**
   * The unit of the limits: US dollars, or tokens.
   */
  unit?: "cost" | "tokens";
  /**
   * The percentage of a limit at which a warning is sent. 0 means never.
   */
  warningThreshold?: number;
  [k: string]: unknown | undefined;
}
/**
 * One entry of a Budget manifest's `spec.resources`: a resource on which the budget is enforced.
 *
 * An entry identifies the resource in one of two ways, never both:
 *
 * - **By kind and name**, with an optional `accountNumber`, which defaults to the account of whoever applies the
 *   manifest. The `name` of an Account is its account number, and that of a User is the username.
 * - **By** `recordLocator`, such as `llmclient-rc2x`, which identifies any resource.
 *
 * A User entry limits what the person spends in that one account. `apply` fails if the resource does not exist.
 */
export interface SAMBudgetSpecResource {
  /**
   * The account that the resource belongs to. Defaults to your own.
   */
  accountNumber?: string | null;
  /**
   * The kind of the resource, e.g. LLMClient.
   */
  kind?:
    | (
        | "Account"
        | "User"
        | "AuthToken"
        | "SmarterAuthToken"
        | "ApiConnection"
        | "SqlConnection"
        | "StaticPlugin"
        | "ApiPlugin"
        | "SkillPlugin"
        | "SqlPlugin"
        | "WebsearchPlugin"
        | "ImageSearchPlugin"
        | "FileLibraryPlugin"
        | "Plugin"
        | "LLMClient"
        | "LLMHost"
        | "LLMHostCompute"
        | "MCPClient"
        | "Orchestrator"
        | "Provider"
        | "Proxy"
        | "Vectorsearch"
      )
    | null;
  /**
   * The resource's name. For an Account, its account number; for a User, the username.
   */
  name?: string | null;
  /**
   * Any resource's record locator, e.g. llmclient-rc2x, in place of kind and name.
   */
  recordLocator?: string | null;
  [k: string]: unknown | undefined;
}
/**
 * The `status` of a Budget manifest: the budget compared with the actual spending of each of its resources.
 *
 * `describe` returns it for an existing budget, and `apply` ignores it. `resources` contains only the resources
 * whose budgets the user may see, so two users can receive different lists for the same budget. A superuser receives
 * all of them.
 */
export interface SAMBudgetStatus {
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
   * The budget versus the actual spending of each resource. Read only.
   */
  resources?: SAMBudgetStatusResource[];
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
/**
 * What one resource has spent against a budget, and whether the budget blocks it now.
 *
 * `describe` returns one for each resource to which the budget is attached and that the user may see. The amounts
 * are in the budget's `unit`, USD or tokens, and are measured when the command runs.
 *
 * **Fields**
 *
 * - `startDate`: when the budget was attached. Earlier spending does not count.
 * - `periodicActual` and `periodicPercent`: the spending in the current billing period, and its percentage of
 *   `periodicLimit`. The percentage is null if there is no such limit.
 * - `absoluteActual` and `absolutePercent`: the same for all spending since `startDate`, against
 *   `absoluteLimit`.
 * - `expiresAt`: when the budget ceases to apply, or null if it has no `duration`.
 * - `isLocked` and `lockReason`: whether the budget refuses further charges to the resource, and which limit was
 *   reached.
 */
export interface SAMBudgetStatusResource {
  /**
   * What the resource has spent since startDate.
   */
  absoluteActual: number | string;
  /**
   * absoluteActual as a percentage of absoluteLimit.
   */
  absolutePercent?: number | null;
  /**
   * When the budget stops applying to the resource.
   */
  expiresAt?: string | null;
  /**
   * Whether the budget is enforced on the resource.
   */
  isActive: boolean;
  /**
   * Whether the budget blocks further charges by the resource.
   */
  isLocked: boolean;
  /**
   * The limit that was reached, if the resource is blocked.
   */
  lockReason?: string | null;
  /**
   * What the resource has spent in the current billing period.
   */
  periodicActual: number | string;
  /**
   * periodicActual as a percentage of periodicLimit.
   */
  periodicPercent?: number | null;
  /**
   * The record locator of the resource, e.g. llmclient-rc2x.
   */
  recordLocator: string;
  /**
   * When the budget was attached to the resource.
   */
  startDate: string;
  [k: string]: unknown | undefined;
}
