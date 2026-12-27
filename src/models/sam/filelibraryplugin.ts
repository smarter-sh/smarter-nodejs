/**
 * The manifest of a FileLibraryPlugin: a tool that finds files and shows or links them in the chat.
 *
 * See [FileLibraryPlugin](https://docs.smarter.sh/smarter-resources/llmtool/plugin/file-library.html) in the Smarter documentation.
 */

/**
 * The manifest of a FileLibraryPlugin: a tool that finds files and shows or links them in the chat.
 */
export interface SAMFileLibraryPlugin {
  /**
   * The version of the manifest's format: smarter.sh/v1.
   */
  apiVersion: string;
  /**
   * The kind of resource that the manifest declares.
   */
  kind: string;
  metadata: SAMPluginCommonMetadata;
  spec: SAMFileLibraryPluginSpec;
  /**
   * Read-only. Stateful status information about the FileLibraryPlugin, including the external id that its IAM role requires.
   */
  status?: SAMFileLibraryPluginStatus | null;
  [k: string]: unknown | undefined;
}
/**
 * The name, description, version, tags and annotations of the Plugin.
 */
export interface SAMPluginCommonMetadata {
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
   * The class of the plugin. One of: ['static', 'api', 'skill', 'sql', 'websearch', 'imagesearch', 'filelibrary'].
   */
  pluginClass: string;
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
 * The settings of the FileLibraryPlugin.
 */
export interface SAMFileLibraryPluginSpec {
  fileLibraryData: FileLibraryData;
  prompt: SAMPluginCommonSpecPrompt;
  selector: SAMPluginCommonSpecSelector;
  /**
   * Who may see the resource: private or shared. A private resource is visible to its owner only, not even to the admins of the owner's account. A shared resource is also visible to the members of the owner's account, and of the accounts that it shares its resources with. Optional. The default is private, so applying a manifest without it makes the resource private. Only the Smarter account's own resources default to shared. Example: shared.
   */
  sharing?: ("private" | "shared") | null;
  [k: string]: unknown | undefined;
}
/**
 * The location of the files, and how the plugin searches and shows them.
 */
export interface FileLibraryData {
  /**
   * The number of seconds for which the list of files is cached, at most 86400. With 0, the files are listed on every call.
   */
  cacheTtl?: number;
  filters?: FileLibraryFilters;
  /**
   * The most files that one tool call returns, 1 to 20.
   */
  limit?: number;
  /**
   * How to choose among the files that match. One of: ['random', 'newest', 'oldest', 'mostShown', 'leastShown', 'recentlyOpened', 'mostOpened']
   */
  selection?: "random" | "newest" | "oldest" | "mostShown" | "leastShown" | "recentlyOpened" | "mostOpened";
  source: FileLibrarySource;
  [k: string]: unknown | undefined;
}
/**
 * The rules that decide which files of the source the plugin may show.
 */
export interface FileLibraryFilters {
  /**
   * Only files of these content types, which their extensions decide, e.g. [application/pdf, image/*].
   */
  contentTypes?: string[] | null;
  /**
   * The extensions of the files that the plugin may show, e.g. [pdf, png].
   */
  extensions?: string[] | null;
  [k: string]: unknown | undefined;
}
/**
 * The location of the files.
 */
export interface FileLibrarySource {
  /**
   * A folder of a Dropbox, read through your Dropbox app.
   */
  dropbox?: FileLibraryDropboxSource | null;
  /**
   * A FileStore, which holds the files that an application makes.
   */
  fileStore?: FileLibraryFileStoreSource | null;
  /**
   * A folder of a Google Drive, shared with a Google Cloud service account.
   */
  googleDrive?: FileLibraryGoogleDriveSource | null;
  /**
   * A folder of a OneDrive or SharePoint drive, read through your app in Microsoft Entra ID.
   */
  oneDrive?: FileLibraryOneDriveSource | null;
  /**
   * A folder under stackademy/ of the platform's own bucket, read with the platform's own credentials.
   */
  platform?: FileLibraryPlatformSource | null;
  /**
   * An S3 bucket in your AWS account, read through an IAM role.
   */
  s3?: FileLibraryS3Source | null;
  [k: string]: unknown | undefined;
}
/**
 * A folder of a Dropbox, which Smarter reads through the operator's Dropbox app.
 */
export interface FileLibraryDropboxSource {
  /**
   * The client id of your OAuth app at the provider.
   */
  clientId: string;
  /**
   * The name of the Smarter Secret that holds your OAuth app's client secret. The secret itself is never included in the manifest.
   */
  clientSecret: string;
  /**
   * The folder, with its subfolders, e.g. /Course/Slides, or empty for the whole Dropbox, or the whole app folder of an app with App folder access.
   */
  folder?: string;
  [k: string]: unknown | undefined;
}
/**
 * A FileStore, which holds the files that an application makes.
 */
export interface FileLibraryFileStoreSource {
  /**
   * What the plugin does: read finds files and links to them, write saves a file or replaces it, and delete deletes one. Use a plugin for each that the app needs.
   */
  access?: "read" | "write" | "delete";
  /**
   * The name of your FileStore, which holds the app's own files.
   */
  name: string;
  [k: string]: unknown | undefined;
}
/**
 * A folder of a Google Drive.
 *
 * Smarter reads the folder as a Google Cloud service account, which the operator shares the folder with.
 */
export interface FileLibraryGoogleDriveSource {
  /**
   * The id of the folder, with its subfolders: the last part of its url, after folders/.
   */
  folderId: string;
  /**
   * The name of the Smarter Secret that holds the service account's JSON key. The key itself is never included in the manifest.
   */
  serviceAccountKey: string;
  [k: string]: unknown | undefined;
}
/**
 * A folder of a OneDrive or SharePoint drive, which Smarter reads through the operator's Microsoft app.
 *
 * The folder is a path, `folder`, or a drive item's id, `itemId`, in the authorizing person's own OneDrive, or in
 * the drive `driveId`, e.g. a SharePoint document library.
 */
export interface FileLibraryOneDriveSource {
  /**
   * The client id of your OAuth app at the provider.
   */
  clientId: string;
  /**
   * The name of the Smarter Secret that holds your OAuth app's client secret. The secret itself is never included in the manifest.
   */
  clientSecret: string;
  /**
   * Optional, the id of the drive, e.g. a SharePoint document library. By default, the OneDrive of the person who authorizes the plugin.
   */
  driveId?: string | null;
  /**
   * The folder's path in the drive, with its subfolders, e.g. /Course/Slides, or empty for the whole drive.
   */
  folder?: string;
  /**
   * The drive item id of the folder, which can be given in place of its path.
   */
  itemId?: string | null;
  /**
   * The Microsoft Entra tenant that signs people in: common (the default), organizations, consumers, or your directory's id or domain for an app of one organization.
   */
  tenant?: string;
  [k: string]: unknown | undefined;
}
/**
 * A folder of the S3 bucket that belongs to the Smarter platform.
 */
export interface FileLibraryPlatformSource {
  /**
   * The folder of the platform's own bucket. It must be under stackademy/, e.g. stackademy/syllabi/.
   */
  prefix: string;
  [k: string]: unknown | undefined;
}
/**
 * An S3 bucket in the operator's own AWS account, which Smarter reads through an IAM role.
 */
export interface FileLibraryS3Source {
  /**
   * The name of the bucket.
   */
  bucket: string;
  /**
   * Optional, a CloudFront distribution in front of the bucket, which serves the files instead.
   */
  cloudfront?: FileLibraryCloudFront | null;
  /**
   * Only files under this folder, e.g. slides/, or empty for the whole bucket.
   */
  prefix?: string;
  /**
   * The AWS region of the bucket, e.g. us-east-1.
   */
  region: string;
  /**
   * The ARN of the IAM role in your account that Smarter assumes to read the bucket. Its trust policy requires the externalId in the plugin's status.
   */
  roleArn: string;
  [k: string]: unknown | undefined;
}
/**
 * The CloudFront distribution that serves the files of an S3 bucket, and the key that signs their URLs.
 */
export interface FileLibraryCloudFront {
  /**
   * The domain name of the distribution, e.g. files.example.com.
   */
  domain: string;
  /**
   * The id of the public key, in the distribution's key group, that verifies the urls that Smarter signs, e.g. K2JCJMDEHXQW5F.
   */
  keyPairId: string;
  /**
   * The name of the Smarter Secret that holds the matching RSA private key, in PEM format. The key itself is never included in the manifest.
   */
  privateKey: string;
  [k: string]: unknown | undefined;
}
/**
 * The LLM, and the settings, with which a prompt that uses the plugin is answered.
 */
export interface SAMPluginCommonSpecPrompt {
  /**
   * The largest number of tokens in the LLM's answer. Defaults to 2048.
   */
  maxTokens?: number;
  /**
   * The model that answers the prompt. Defaults to gpt-6-luna. One of: ['chat-latest', 'gpt-4.1', 'gpt-4.1-2025-04-14', 'gpt-4.1-mini', 'gpt-4.1-mini-2025-04-14', 'gpt-4o', 'gpt-4o-2024-08-06', 'gpt-4o-2024-11-20', 'gpt-4o-mini', 'gpt-4o-mini-2024-07-18', 'gpt-5-search-api', 'gpt-5-search-api-2025-10-14', 'gpt-5.2', 'gpt-5.2-2025-12-11', 'gpt-5.4', 'gpt-5.4-2026-03-05', 'gpt-5.4-mini', 'gpt-5.4-mini-2026-03-17', 'gpt-5.5', 'gpt-5.5-2026-04-23', 'gpt-5.6-luna', 'gpt-5.6-sol', 'gpt-5.6-terra', 'gpt-6-astra', 'gpt-6-luna', 'gpt-6-sol', 'gpt-6.1-sol'].
   */
  model?: string;
  /**
   * The name of the Provider whose LLM answers the prompt, e.g. openai. Defaults to openai.
   */
  provider?: string;
  /**
   * The instructions that tell the LLM how to use the data that the plugin returns. Specific instructions give better answers. At most 32768 characters.
   */
  systemRole: string;
  /**
   * How much the LLM's answers vary, from 0, the most predictable, to 1, the most creative. Defaults to 1.0.
   */
  temperature?: number;
  [k: string]: unknown | undefined;
}
/**
 * When the plugin's tool is offered to the LLM.
 */
export interface SAMPluginCommonSpecSelector {
  /**
   * When the plugin's tool is offered to the LLM. One of: ['search_terms', 'always'].
   */
  directive: string;
  /**
   * The words that offer the tool to the LLM when one of them is in the prompt. Only with the directive search_terms. Terms of one or two words work best, in a list of a few dozen at most.
   */
  searchTerms?: string[] | null;
  [k: string]: unknown | undefined;
}
/**
 * The owner of a FileLibraryPlugin, and what its source needs in order to grant Smarter access.
 *
 * Adds what the operator needs to give Smarter access to the files (ADR-040). For a bucket, what the operator's IAM
 * role needs to trust Smarter: the platform's AWS account, and the external id that Smarter must present. For a cloud
 * drive that signs in with OAuth, e.g. Dropbox or OneDrive, whether the plugin is authorized, the url that authorizes
 * it, and the redirect url to register with the OAuth app. For Google Drive, the service account's email address,
 * with which to share the folder.
 */
export interface SAMFileLibraryPluginStatus {
  /**
   * The account number of the Plugin's owner. Read only.
   */
  accountNumber: string;
  /**
   * For a cloud drive that signs in with OAuth, the url that authorizes this plugin: open it while signed in to Smarter, and sign in to the drive. Read only.
   */
  authorizeUrl?: string | null;
  /**
   * For a cloud drive that signs in with OAuth, whether a person authorized this plugin to read the drive, and Smarter holds its refresh token. Read only.
   */
  authorized?: boolean | null;
  /**
   * When the resource was created. Read only.
   */
  created: string;
  /**
   * The resources that refer to this one. It can't be deleted until each of them is deleted, or no longer refers to it. Lists only the resources that you can read. Read only.
   */
  dependencies?: SAMDependency[] | null;
  /**
   * The external id that Smarter generated for this FileLibraryPlugin. Your IAM role's trust policy requires it, as the condition sts:ExternalId, so that no other Smarter user can read your bucket through the role. Read only.
   */
  externalId?: string | null;
  /**
   * When the resource was last changed. Read only.
   */
  modified: string;
  /**
   * The AWS account of this Smarter platform, which your IAM role's trust policy names as the account that may assume it. Read only.
   */
  platformAccountId?: string | null;
  /**
   * The resource's unique identifier in Smarter's reports and logs. Read only.
   */
  recordLocator: string;
  /**
   * For a cloud drive that signs in with OAuth, this platform's redirect url, which the OAuth app must list. Read only.
   */
  redirectUrl?: string | null;
  /**
   * For Google Drive, the email address of the service account whose key the manifest names. Share the folder with it, as a Viewer. Read only.
   */
  serviceAccountEmail?: string | null;
  /**
   * The username of the Plugin's owner. Read only.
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
