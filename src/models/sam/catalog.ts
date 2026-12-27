/**
 * The manifest of a Catalog: the items that a business sells, with their options and exact prices.
 *
 * See [Catalog](https://docs.smarter.sh/smarter-resources/smarter-catalog.html) in the Smarter documentation.
 */

export type JsonValue = unknown;

/**
 * The manifest of a Catalog: the items that a business sells, with their options and exact prices.
 */
export interface SAMCatalog {
  /**
   * The version of the manifest's format: smarter.sh/v1.
   */
  apiVersion: string;
  /**
   * The kind of resource that the manifest declares.
   */
  kind: string;
  metadata: SAMCatalogMetadata;
  spec: SAMCatalogSpec;
  /**
   * What Smarter reports about the Catalog. Read only: it is ignored when a manifest is applied.
   */
  status?: SAMCatalogStatus | null;
  [k: string]: unknown | undefined;
}
/**
 * The name, description, version, tags and annotations of the Catalog.
 */
export interface SAMCatalogMetadata {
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
 * The settings of the Catalog.
 */
export interface SAMCatalogSpec {
  /**
   * The sections of the menu, in the order in which they are shown.
   *
   * @maxItems 100
   */
  categories?: SAMCatalogSpecCategory[];
  /**
   * The ISO 4217 code of the prices' currency, e.g. EUR. Defaults to USD.
   */
  currency?: string;
  /**
   * What can be ordered, 1 to 1000 items. Required, unless the Catalog has a source.
   *
   * @maxItems 1000
   */
  items?: SAMCatalogSpecItem[];
  /**
   * The choices that change an item, such as Size or Toppings.
   *
   * @maxItems 200
   */
  modifierGroups?: SAMCatalogSpecModifierGroup[];
  /**
   * Who may see the resource: private or shared. A private resource is visible to its owner only, not even to the admins of the owner's account. A shared resource is also visible to the members of the owner's account, and of the accounts that it shares its resources with. Optional. The default is private, so applying a manifest without it makes the resource private. Only the Smarter account's own resources default to shared. Example: shared.
   */
  sharing?: ("private" | "shared") | null;
  /**
   * Where Smarter loads the categories, modifier groups and items from, instead of the manifest. Optional.
   */
  source?: SAMCatalogSpecSource | null;
  [k: string]: unknown | undefined;
}
/**
 * A section of the menu, such as Pizzas.
 */
export interface SAMCatalogSpecCategory {
  /**
   * A short description of the category.
   */
  description?: string | null;
  /**
   * The id of the category, to which items refer.
   */
  id: string;
  /**
   * The name of the category, e.g. Pizzas.
   */
  name: string;
  [k: string]: unknown | undefined;
}
/**
 * An item that a customer can order, such as a Margherita.
 */
export interface SAMCatalogSpecItem {
  /**
   * Whether a customer can order the item today. Defaults to true.
   */
  available?: boolean;
  /**
   * The id of the category that contains the item.
   */
  category?: string | null;
  /**
   * A description of the item, which the LLM can read to the customer.
   */
  description?: string | null;
  /**
   * The id of the item, to which the lines of an order refer.
   */
  id: string;
  /**
   * The largest quantity of the item, with the same choices, in one line of an order. Defaults to 20.
   */
  maxQuantity?: number;
  /**
   * The ids of the modifier groups that apply to the item.
   *
   * @maxItems 200
   */
  modifierGroups?: string[];
  /**
   * The name of the item, e.g. Margherita.
   */
  name: string;
  /**
   * The price of one item, before its modifiers. A modifier group whose pricing is replace sets the price instead.
   */
  price: number | string;
  /**
   * The ingredients that a customer can have left out.
   *
   * @maxItems 30
   */
  removable?: string[];
  /**
   * Words that describe the item, e.g. vegetarian or spicy.
   *
   * @maxItems 20
   */
  tags?:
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
  [k: string]: unknown | undefined;
}
/**
 * A choice that changes an item, such as Size or Toppings.
 *
 * Items name the groups that apply to them, so that one group serves many items.
 */
export interface SAMCatalogSpecModifierGroup {
  /**
   * The question that the group asks the customer.
   */
  description?: string | null;
  /**
   * The id of the group, to which items refer.
   */
  id: string;
  /**
   * The largest number of options that a customer can choose. Defaults to 1.
   */
  max?: number;
  /**
   * The smallest number of options that a customer must choose. Defaults to 0.
   */
  min?: number;
  /**
   * The name of the group, e.g. Size.
   */
  name: string;
  /**
   * The options of the group, from 1 to 50.
   *
   * @minItems 1
   * @maxItems 50
   */
  options: [SAMCatalogSpecModifierOption, ...SAMCatalogSpecModifierOption[]];
  /**
   * How an option's price changes the item's: add adds it, and replace makes it the item's price, e.g. a size. One of: ['add', 'replace']. Defaults to add.
   */
  pricing?: "add" | "replace";
  [k: string]: unknown | undefined;
}
/**
 * One option of a modifier group, such as Large or Mushrooms.
 */
export interface SAMCatalogSpecModifierOption {
  /**
   * Whether a customer can choose the option today. Defaults to true.
   */
  available?: boolean;
  /**
   * The id of the option, unique in its group.
   */
  id: string;
  /**
   * The name of the option, e.g. Large.
   */
  name: string;
  /**
   * What it adds to the item's price, or, in a group whose pricing is replace, the item's price. Defaults to 0.
   */
  price?: number | string;
  [k: string]: unknown | undefined;
}
/**
 * Where Smarter loads a Catalog's contents from, and how often: a url, a Plugin, or a tool of an MCPClient.
 *
 * Exactly one of `url`, `plugin` and `mcpClient` is set. A Plugin and an MCPClient are found by name, as an
 * LLMClient finds them ([ADR-043](https://docs.smarter.sh/adr/043-name-resolution.html)), in the scopes of the Catalog's owner.
 */
export interface SAMCatalogSpecSource {
  /**
   * The arguments of the Plugin's or the tool's call. Not with url. Optional.
   */
  arguments?: {
    [k: string]: JsonValue | undefined;
  };
  /**
   * The name of an MCPClient, one of whose tools returns the Catalog's contents. Requires tool. Optional.
   */
  mcpClient?: string | null;
  /**
   * The name of a Plugin, e.g. a SqlPlugin or an ApiPlugin, whose result is the Catalog's contents. Optional.
   */
  plugin?: string | null;
  /**
   * How often the Catalog is loaded again, 5 to 10080 minutes. Defaults to 60.
   */
  refreshMinutes?: number;
  /**
   * The name of the MCPClient's tool. Only with mcpClient.
   */
  tool?: string | null;
  /**
   * An https url that returns the Catalog's contents, as JSON or YAML, in the manifest's own schema. Optional.
   */
  url?: string | null;
  [k: string]: unknown | undefined;
}
/**
 * The owner of a Catalog, and the result of the last load of its contents.
 *
 * Read only. The Interviews that take their orders from the Catalog are reported in `dependencies`.
 */
export interface SAMCatalogStatus {
  /**
   * The account number of the Catalog's owner. Read only.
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
   * What the loads of the contents from the Catalog's source did, or empty for a Catalog without a source. Read only.
   */
  load?: SAMCatalogStatusLoad | null;
  /**
   * When the resource was last changed. Read only.
   */
  modified: string;
  /**
   * The resource's unique identifier in Smarter's reports and logs. Read only.
   */
  recordLocator: string;
  /**
   * The username of the Catalog's owner. Read only.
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
/**
 * What the loads of a Catalog's contents from its source did.
 *
 * Read only.
 */
export interface SAMCatalogStatusLoad {
  /**
   * Why the last load failed, or empty if it succeeded. The Catalog keeps its last good contents. Read only.
   */
  error?: string | null;
  /**
   * The number of items in the last successful load. Read only.
   */
  items?: number;
  /**
   * When the contents were last loaded, or empty if never. Read only.
   */
  loadedAt?: string | null;
  /**
   * When Smarter next loads the contents. Read only.
   */
  nextLoadAt?: string | null;
  [k: string]: unknown | undefined;
}
