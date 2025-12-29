# Azure Policies - Prisma Cloud Reference

This document consolidates 310 security policies.

---

## Policy Summary

| Policy Name | Checkov ID | Severity |
|-------------|------------|----------|
| Vulnerability Scanning not enabled for Azure Container Regis... | CKV_AZURE_163 | MEDIUM |
| Azure Container Registry (ACR) Isn't Configured to Use Signe... | CKV_AZURE_164 | MEDIUM |
| Azure Container Registry (ACR) Does Not Have a Quarantine Po... | CKV_AZURE_166 | MEDIUM |
| Azure Container Registry (ACR) Doesn't Have a Retention Poli... | CKV_AZURE_167 | LOW |
| AKS Doesn't Use the Paid SKU for its SLA | CKV_AZURE_170 | LOW |
| AKS Secrets Store Without Auto-Rotation | CKV_AZURE_172 | MEDIUM |
| API Management Without Minimum TLS 1.2 | CKV_AZURE_173 | MEDIUM |
| Web PubSub Without SLA SKU | CKV_AZURE_175 | LOW |
| Windows VM Without Automatic Updates | CKV_AZURE_177 | MEDIUM |
| Linux VM Without SSH Key | CKV_AZURE_178 | HIGH |
| VM Without Azure VM Agent Installed | CKV_AZURE_179 | LOW |
| Azure Data Explorer without SLA | CKV_AZURE_180 | LOW |
| App Configuration Encryption Block Not Set | CKV_AZURE_186 | MEDIUM |
| App Configuration Without Purge Protection Enabled | CKV_AZURE_187 | MEDIUM |
| App Configuration Not Using Standard SKU | CKV_AZURE_188 | LOW |
| Azure SignalR Service not Using Paid SKU for its SLA | CKV_AZURE_196 | LOW |
| Azure Service Bus Doesn't Use Double Encryption | CKV_AZURE_199 | MEDIUM |
| Azure Service Bus Doesn't Use Customer-Managed Key Encryptio... | CKV_AZURE_201 | MEDIUM |
| Azure Storage Accounts Without Proper Replication | CKV_AZURE_206 | LOW |
| Azure Cognitive Search Without SLA Index Updates | CKV_AZURE_208 | LOW |
| Azure Cognitive Search Without SLA for Search Index Queries | CKV_AZURE_209 | LOW |
| Azure Microsoft Defender for Cloud security alert email noti... | CKV_AZURE_21 | LOW |
| Azure App Service Plan is Not Suitable for Production | CKV_AZURE_211 | LOW |
| Azure App Service Instance Lacks Redundancy | CKV_AZURE_212 | LOW |
| Azure App Service Not Always On | CKV_AZURE_214 | LOW |
| Azure Storage Account without Secure transfer enabled | CKV_AZURE_3 | LOW |
| Azure SQL server not configured with Active Directory admin ... |  | INFO |
| Web PubSub Without Managed Identities | CKV_AZURE_176 | MEDIUM |
| Data Explorer Not Using Managed Identities | CKV_AZURE_181 | MEDIUM |
| Azure Event Grid Topic Managed Identity Provider | CKV_AZURE_184 | MEDIUM |
| Azure Event Grid Topic Managed Identity Provider | CKV_AZURE_191 | MEDIUM |
| Azure Event Grid Topic Local Authentication Enabled | CKV_AZURE_192 | MEDIUM |
| Azure Event Grid Domain Managed Identity Provider is Disable... | CKV_AZURE_194 | MEDIUM |
| Azure Event Grid Domain Local Authentication Enabled | CKV_AZURE_195 | MEDIUM |
| Azure Service Bus Without Managed Identity Provider | CKV_AZURE_202 | MEDIUM |
| Azure Service Bus with Local Authentication Enabled | CKV_AZURE_203 | LOW |
| Azure Cognitive Search Without Managed Identities | CKV_AZURE_207 | MEDIUM |
| Azure GitHub Actions OIDC trust policy is insecurely configu... | CKV_AZURE_249 | HIGH |
| Azure Kubernetes Cluster (AKS) Nodes Don't Limit the Maximum... | CKV_AZURE_168 | LOW |
| Azure Kubernetes Cluster (AKS) Nodes Do Not Use Scale Sets | CKV_AZURE_169 | LOW |
| Server Parameter 'log_retention' is Set to 'OFF' for Postgre... | CKV_AZURE_146 | LOW |
| Geo-Replicated Not Enabled for Azure Container Registry (ACR... | CKV_AZURE_165 | MEDIUM |
| AKS Cluster Without Upgrade Channel | CKV_AZURE_171 | LOW |
| API Management with Public Access | CKV_AZURE_174 | MEDIUM |
| VNET With Only One DNS Endpoint | CKV_AZURE_182 | LOW |
| VNET Using External DNS Addresses | CKV_AZURE_183 | MEDIUM |
| App Configuration Public Access Enabled | CKV_AZURE_185 | HIGH |
| Azure Key Vault Public Network Access Control | CKV_AZURE_189 | HIGH |
| Azure storage account has a blob container with public acces... | CKV_AZURE_190 | HIGH |
| Azure Event Grid Topic Public Network Access | CKV_AZURE_193 | MEDIUM |
| Azure CDN Doesn't Disable HTTP Endpoint | CKV_AZURE_197 | MEDIUM |
| Azure CDN Endpoint Custom domains is not configured with HTT... | CKV_AZURE_198 | MEDIUM |
| Azure CDN Using Outdated TLS Encryption | CKV_AZURE_200 | MEDIUM |
| Azure Service Bus with Public Network Access Enabled | CKV_AZURE_204 | MEDIUM |
| Azure Service Bus Without Latest TLS Encryption | CKV_AZURE_205 | MEDIUM |
| Azure Cognitive Search With Global IP Allowance | CKV_AZURE_210 | MEDIUM |
| Azure App Service Health Check Missing | CKV_AZURE_213 | LOW |
| Azure App Service web apps with public network access | CKV_AZURE_222 | MEDIUM |
| Azure Function app configured with public network access | CKV_AZURE_221 | MEDIUM |
| Azure VM data disk is not encrypted with ADE/CMK | CKV_AZURE_2 | INFO |
| Azure Linux scale set does not use an SSH key | CKV_AZURE_49 | HIGH |
| Virtual Machine extensions are installed | CKV_AZURE_50 | MEDIUM |
| Azure App Service Web app authentication is off | CKV_AZURE_13 | LOW |
| Azure Microsoft Defender for Cloud security contact phone nu... | CKV_AZURE_20 | INFO |
| Azure Microsoft Defender for Cloud email notification for su... | CKV_AZURE_22 | INFO |
| Azure SQL Server threat detection alerts are not enabled for... | CKV_AZURE_25 | HIGH |
| Azure SQL server send alerts to field value is not set | CKV_AZURE_26 | HIGH |
| Azure SQL Databases with disabled Email service and co-admin... | CKV_AZURE_27 | INFO |
| App Service is not registered with an Azure Active Directory... | CKV_AZURE_16 | MEDIUM |
| Azure AKS cluster monitoring not enabled | CKV_AZURE_4 | INFO |
| Azure AKS enable role-based access control (RBAC) not enforc... | CKV_AZURE_5 | MEDIUM |
| Azure AKS cluster configured with overly permissive API serv... | CKV_AZURE_6 | LOW |
| Azure AKS cluster network policies are not enforced | CKV_AZURE_7 | LOW |
| Kubernetes dashboard is not disabled | CKV_AZURE_8 | LOW |
| Azure Network Watcher Network Security Group (NSG) flow logs... | CKV_AZURE_12 | LOW |
| Azure SQL Server auditing policy is disabled | CKV_AZURE_23 | LOW |
| Azure SQL Server audit log retention is not greater than 90 ... | CKV_AZURE_24 | HIGH |
| Azure Virtual Machine (Linux) does not authenticate using SS... | CKV_AZURE_1 | LOW |
| Azure PostgreSQL database server with SSL connection disable... | CKV_AZURE_29 | LOW |
| Azure PostgreSQL database server with log checkpoints parame... | CKV_AZURE_30 | INFO |
| Azure PostgreSQL database server with log connections parame... | CKV_AZURE_31 | INFO |
| Azure PostgreSQL database server with connection throttling ... | CKV_AZURE_32 | INFO |
| Azure MariaDB database server with SSL connection disabled | CKV_AZURE_47 | LOW |
| Azure RDP Internet access is not restricted | CKV_AZURE_9 | HIGH |
| Azure Network Security Group allows all traffic on SSH port ... | CKV_AZURE_10 | INFO |
| Azure SQL Servers Firewall rule allow ingress access from 0.... | CKV_AZURE_11 | HIGH |
| Azure App Service Web app doesn't redirect HTTP to HTTPS | CKV_AZURE_14 | MEDIUM |
| Azure App Service Web app doesn't use latest TLS version | CKV_AZURE_15 | LOW |
| Azure App Service Web app client certificate is disabled | CKV_AZURE_17 | INFO |
| Azure App Service Web app doesn't use HTTP 2.0 | CKV_AZURE_18 | INFO |
| Azure MySQL Database Server SSL connection is disabled | CKV_AZURE_28 | LOW |
| MariaDB servers do not have public network access enabled se... | CKV_AZURE_48 | HIGH |
| Secrets are exposed in Azure VM customData | CKV_AZURE_45 | HIGH |
| Azure Storage Account using insecure TLS version | CKV_AZURE_44 | LOW |
| Azure Cosmos DB key based authentication is enabled | CKV_AZURE_132 | LOW |
| Azure ACR admin account is enabled | CKV_AZURE_137 | LOW |
| Azure AKS cluster nodes have public IP addresses | CKV_AZURE_143 | LOW |
| Azure Spring Cloud service is not configured with virtual ne... |  | MEDIUM |
| Azure Automation account configured with overly permissive n... |  | MEDIUM |
| Azure SQL database Transparent Data Encryption (TDE) encrypt... |  | LOW |
| Azure PostgreSQL database flexible server configured with ov... |  | MEDIUM |
| Azure ACR HTTPS not enabled for webhook |  | MEDIUM |
| Azure AKS cluster Azure CNI networking not enabled |  | INFO |
| Azure Container Instance not configured with the managed ide... |  | INFO |
| Azure Virtual Network subnet is not configured with a Networ... |  | LOW |
| Azure Key vault Private endpoint connection is not configure... |  | LOW |
| Azure Storage account is not configured with private endpoin... |  | MEDIUM |
| Azure SQL Server allow access to any Azure internal resource... |  | INFO |
| Azure Recovery Services vault is not configured with managed... |  | INFO |
| Azure Automation account is not configured with managed iden... |  | INFO |
| Azure MariaDB database server not using latest TLS version |  | LOW |
| Azure Storage account soft delete is disabled |  | LOW |
| Azure Virtual machine configured with public IP and serial c... |  | LOW |
| Azure Storage account configured with Shared Key authorizati... |  | LOW |
| Azure Storage account not configured with SAS expiration pol... |  | LOW |
| Azure PostgreSQL servers not configured with private endpoin... |  | MEDIUM |
| Azure Database for MariaDB not configured with private endpo... |  | MEDIUM |
| Azure Database for MySQL server not configured with private ... |  | MEDIUM |
| Azure SQL Database server not configured with private endpoi... |  | MEDIUM |
| Azure Synapse Workspace vulnerability assessment is disabled |  | MEDIUM |
| Anonymous blob access configured in Azure storage account |  | MEDIUM |
| Azure Databricks Workspaces not using customer-managed key f... |  | LOW |
| Azure Machine learning workspace configured with overly perm... |  | HIGH |
| Azure Storage Account storing Machine Learning workspace hig... |  | HIGH |
| Azure Synapse SQL Pool does not have a security alert policy |  | INFO |
| Azure Synapse SQL Pool vulnerability assessment disabled |  | INFO |
| Azure Synapse Workspace missing extended audit logs |  | INFO |
| Log monitoring disabled for Azure Synapse SQL Pool |  | INFO |
| Azure Spring Cloud app end-to-end TLS is disabled |  | LOW |
| Azure MySQL Flexible Server not configured with private endp... |  | MEDIUM |
| PostgreSQL Flexible Server not configured with private endpo... |  | MEDIUM |
| Backend of the API management system does not utilize HTTPS | CKV_AZURE_215 | HIGH |
| DenyIntelMode for Azure Firewalls is not set to Deny | CKV_AZURE_216 | HIGH |
| Azure Application gateways listener that allow connection re... | CKV_AZURE_217 | MEDIUM |
| Azure Application Gateway is configured with SSL policy havi... | CKV_AZURE_218 | LOW |
| Azure Firewall does not define a firewall policy | CKV_AZURE_219 | MEDIUM |
| Firewall policy does not have IDPS mode set to deny | CKV_AZURE_220 | HIGH |
| Event Hub Namespace not using TLS 1.2 or greater | CKV_AZURE_223 | HIGH |
| Ledger feature is disabled on the database | CKV_AZURE_224 | MEDIUM |
| App Service Plan is not zone redundant | CKV_AZURE_225 | MEDIUM |
| Operating system disks are not ephemeral disks | CKV_AZURE_226 | MEDIUM |
| AKS cluster not encrypting temp disks, caches, and data flow... | CKV_AZURE_227 | HIGH |
| Azure Event Hub Namespace is not zone redundant | CKV_AZURE_228 | MEDIUM |
| Azure SQL Database Namespace is not zone redundant | CKV_AZURE_229 | HIGH |
| Standard Replication is not enabled | CKV_AZURE_230 | HIGH |
| App Service Environment is not zone redundant | CKV_AZURE_231 | MEDIUM |
| Non-Critical System Pods Run on System Nodes | CKV_AZURE_232 | HIGH |
| Azure Container Registry (ACR) not zone redundant | CKV_AZURE_233 | LOW |
| Azure Microsoft Defender for Cloud set to Off for Resource M... | CKV_AZURE_234 | MEDIUM |
| Azure Container Instance environment variable with regular v... | CKV_AZURE_235 | LOW |
| Azure Cognitive Services account configured with local authe... | CKV_AZURE_236 | LOW |
| Azure Container Registry dedicated data endpoint is disabled | CKV_AZURE_237 | LOW |
| Azure Cognitive Services account is not configured with mana... | CKV_AZURE_238 | INFO |
| Azure Synapse workspace administrator login password exposed | CKV_AZURE_239 | MEDIUM |
| Azure Machine learning workspace is not configured with priv... | CKV_AZURE_239 | MEDIUM |
| Azure Synapse Workspace not encrypted with a Customer Manage... | CKV_AZURE_240 | LOW |
| Azure Synapse SQL pool not encrypted | CKV_AZURE_241 | LOW |
| Azure Synapse Spark Pool not using isolated compute | CKV_AZURE_242 | INFO |
| Local users used for Azure Storage | CKV_AZURE_244 | LOW |
| Azure Container Instance is not configured with virtual netw... | CKV_AZURE_245 | LOW |
| Azure AKS cluster HTTP application routing enabled | CKV_AZURE_246 | LOW |
| Azure Cognitive Services account hosted with OpenAI is not c... | CKV_AZURE_247 | HIGH |
| Azure Batch Account configured with overly permissive networ... | CKV_AZURE_248 | HIGH |
| Azure Storage Sync Service configured with overly permissive... | CKV_AZURE_250 | HIGH |
| Azure VM disk configured with public network access | CKV_AZURE_251 | HIGH |
| Azure subscriptions with custom roles does not have minimum ... | CKV_AZURE_39 | HIGH |
| Azure storage account logging for queues is disabled | CKV_AZURE_33 | INFO |
| Azure Storage Account 'Trusted Microsoft Services' access no... | CKV_AZURE_36 | LOW |
| Azure PostgreSQL Database Server 'Allow access to Azure serv... |  | INFO |
| Azure Application Gateway Web application firewall (WAF) pol... | CKV_AZURE_135 | LOW |
| Azure Monitor log profile does not capture all activities | CKV_AZURE_38 | INFO |
| Azure CosmosDB does not have Local Authentication disabled | CKV_AZURE_140 | LOW |
| Azure ACR enables anonymous image pulling | CKV_AZURE_138 | LOW |
| Azure Container registries Public access to All networks is ... | CKV_AZURE_139 | MEDIUM |
| Azure Redis Cache does not use the latest version of TLS enc... | CKV_AZURE_148 | LOW |
| Azure App service slot does not have debugging disabled | CKV_AZURE_155 | LOW |
| Azure App's service slot does not use the latest version of ... | CKV_AZURE_154 | LOW |
| Azure Built-in logging for Azure function app is disabled | CKV_AZURE_159 | LOW |
| Azure Client Certificates are not enforced for API managemen... | CKV_AZURE_152 | LOW |
| Azure Cognitive Services account configured with public netw... | CKV_AZURE_134 | HIGH |
| Azure Cognitive Services does not Customer Managed Keys (CMK... |  | LOW |
| Azure CosmosDB does not have Local Authentication disabled | CKV_AZURE_140 | LOW |
| Azure Data exfiltration protection for Azure Synapse workspa... | CKV_AZURE_157 | LOW |
| Azure Databricks workspace is public | CKV_AZURE_158 | LOW |
| Azure Function App doesn't use latest TLS version | CKV_AZURE_145 | LOW |
| Azure HTTP (port 80) access from the internet is not restric... | CKV_AZURE_160 | LOW |
| Azure Kubernetes Service (AKS) local admin account is enable... | CKV_AZURE_141 | LOW |
| Azure Machine Learning Compute Cluster Local Authentication ... | CKV_AZURE_142 | LOW |
| Azure Machine Learning Compute Cluster Minimum Nodes is not ... | CKV_AZURE_150 | LOW |
| Azure Machine Learning Workspace is publicly accessible | CKV_AZURE_144 | LOW |
| Azure PostgreSQL Flexible Server does not enable geo-redunda... | CKV_AZURE_136 | LOW |
| Azure PostgreSQL does not use the latest version of TLS encr... | CKV_AZURE_147 | LOW |
| Azure Redis Cache does not use the latest version of TLS enc... | CKV_AZURE_148 | LOW |
| Azure resources that support tags do not have tags |  | LOW |
| Azure Spring Cloud API Portal is not enabled for HTTPS | CKV_AZURE_161 | LOW |
| Azure Spring Cloud API Portal Public Access Is Enabled | CKV_AZURE_162 | LOW |
| Azure SQL Server does not have default auditing policy confi... | CKV_AZURE_156 | LOW |
| Azure SQL on Virtual Machine (Linux) with basic authenticati... | CKV_AZURE_149 | LOW |
| Azure web app does not redirect all HTTP traffic to HTTPS in... | CKV_AZURE_153 | LOW |
| Azure Windows VM does not enable encryption | CKV_AZURE_151 | LOW |
| Storage Account name does not follow naming rules | CKV_AZURE_43 | LOW |
| Cosmos DB accounts do not have restricted access | CKV_AZURE_99 | LOW |
| Azure Front Door Web application firewall (WAF) policy rule ... | CKV_AZURE_133 | LOW |
| Azure App Services FTP deployment is All allowed | CKV_AZURE_78 | LOW |
| MSSQL is not using the latest version of TLS encryption | CKV_AZURE_52 | MEDIUM |
| MySQL is not using the latest version of TLS encryption | CKV_AZURE_54 | MEDIUM |
| 'public network access enabled' is not set to 'False' for my... | CKV_AZURE_53 | MEDIUM |
| Azure Microsoft Defender for Cloud Defender plans is set to ... | CKV_AZURE_19 | INFO |
| Storage Account name does not follow naming rules | CKV_AZURE_43 | LOW |
| Storage for critical data are not encrypted with Customer Ma... |  | HIGH |
| Azure storage account logging setting for blobs is disabled |  | LOW |
| Azure storage account logging setting for tables is disabled |  | LOW |
| Active Directory is not used for authentication for Service ... | CKV_AZURE_125 | LOW |
| AKS is not enabled for private clusters | CKV_AZURE_115 | LOW |
| AKS does not use Azure policies add-on | CKV_AZURE_116 | LOW |
| Azure AKS cluster is not configured with disk encryption set | CKV_AZURE_117 | LOW |
| API management services do not use virtual networks | CKV_AZURE_107 | LOW |
| App service does not enable failed request tracing | CKV_AZURE_66 | LOW |
| Azure App service HTTP logging is disabled | CKV_AZURE_63 | LOW |
| App services do not use Azure files | CKV_AZURE_88 | LOW |
| Azure application gateway does not have WAF enabled | CKV_AZURE_120 | LOW |
| Application gateway does not use WAF in Detection or Prevent... | CKV_AZURE_122 | LOW |
| Automatic OS image patching is disabled for Virtual Machine ... | CKV_AZURE_95 | LOW |
| Azure Automation account variables are not encrypted | CKV_AZURE_73 | LOW |
| Azure SQL servers which doesn't have Azure Active Directory ... |  | LOW |
| Azure Batch account does not use key vault to encrypt data | CKV_AZURE_76 | LOW |
| Azure cache for Redis has public network access enabled | CKV_AZURE_89 | LOW |
| Azure cognitive search does not disable public network acces... | CKV_AZURE_124 | LOW |
| Azure container container group is not deployed into a virtu... | CKV_AZURE_98 | LOW |
| Azure Cosmos DB enables public network access | CKV_AZURE_101 | LOW |
| Azure Data Explorer encryption at rest does not use a custom... |  | LOW |
| Azure Data Explorer cluster disk encryption is disabled | CKV_AZURE_74 | INFO |
| Azure Data Explorer cluster double encryption is disabled | CKV_AZURE_75 | INFO |
| Azure data factories are not encrypted with a customer-manag... |  | LOW |
| Azure Data Factory (V2) configured with overly permissive ne... | CKV_AZURE_104 | MEDIUM |
| Azure Data Factory does not use Git repository for source co... | CKV_AZURE_103 | LOW |
| Azure Microsoft Defender for Cloud is set to Off for App Ser... | CKV_AZURE_61 | INFO |
| Azure Microsoft Defender for Cloud is set to Off for Azure S... | CKV_AZURE_69 | INFO |
| Azure Microsoft Defender for Cloud is set to Off for Contain... | CKV_AZURE_86 | HIGH |
| Azure Microsoft Defender for Cloud is set to Off for Key Vau... | CKV_AZURE_87 | INFO |
| Azure Security Center Defender set to Off for Kubernetes | CKV_AZURE_85 | HIGH |
| Azure Microsoft Defender for Cloud is set to Off for Servers | CKV_AZURE_55 | INFO |
| Azure Microsoft Defender for Cloud is set to Off for SQL ser... | CKV_AZURE_79 | INFO |
| Azure Microsoft Defender for Cloud is set to Off for Storage | CKV_AZURE_84 | INFO |
| Azure Event Grid domain public network access is enabled | CKV_AZURE_106 | MEDIUM |
| Azure file sync enables public network access | CKV_AZURE_64 | LOW |
| Azure Front Door does not have the Azure Web application fir... | CKV_AZURE_121 | LOW |
| Azure front door does not use WAF in Detection or Prevention... | CKV_AZURE_123 | LOW |
| Azure IoT Hub enables public network access | CKV_AZURE_108 | MEDIUM |
| Azure Synapse Workspaces do not enable managed virtual netwo... | CKV_AZURE_58 | LOW |
| Azure Synapse workspaces have IP firewall rules attached |  | LOW |
| CORS allows resource to access app services | CKV_AZURE_57 | LOW |
| CORS allows resources to access function apps | CKV_AZURE_62 | LOW |
| Cosmos DB Accounts do not have CMKs encrypting data at rest | CKV_AZURE_100 | LOW |
| Unencrypted Data Lake Store accounts | CKV_AZURE_105 | MEDIUM |
| Azure Function App authentication is off | CKV_AZURE_56 | LOW |
| Azure Function App doesn't redirect HTTP to HTTPS | CKV_AZURE_70 | MEDIUM |
| Azure Function App doesn't use HTTP 2.0 | CKV_AZURE_67 | INFO |
| Azure App Service Web app does not use latest Java version | CKV_AZURE_83 | LOW |
| Key vault does not allow firewall rules settings | CKV_AZURE_109 | MEDIUM |
| Azure Key Vault Purge protection is not enabled | CKV_AZURE_110 | INFO |
| Key vault does not enable soft-delete | CKV_AZURE_111 | LOW |
| Key vault key is not backed by HSM | CKV_AZURE_112 | LOW |
| Key vault secrets do not have content_type set | CKV_AZURE_114 | LOW |
| Managed disks do not use a specific set of disk encryption s... | CKV_AZURE_93 | LOW |
| Azure App Service Web app doesn't have a Managed Service Ide... | CKV_AZURE_71 | INFO |
| MariaDB server does not enable geo-redundant backups | CKV_AZURE_129 | LOW |
| Microsoft Antimalware is not configured to automatically upd... |  | LOW |
| My SQL server disables geo-redundant backups | CKV_AZURE_94 | LOW |
| My SQL server does not enable Threat Detection policy | CKV_AZURE_127 | LOW |
| MySQL server does not enable customer-managed key for encryp... |  | LOW |
| Azure App Service Web app doesn't use latest .Net framework ... | CKV_AZURE_80 | LOW |
| Azure Virtual machine NIC has IP forwarding enabled | CKV_AZURE_118 | INFO |
| Network interfaces use public IPs | CKV_AZURE_119 | LOW |
| Not only SSL are enabled for cache for Redis | CKV_AZURE_91 | LOW |
| Azure App Service Web app does not use latest PHP version | CKV_AZURE_81 | LOW |
| PostgreSQL server does not disable public network access | CKV_AZURE_68 | LOW |
| PostgreSQL server does not enable customer-managed key for e... |  | LOW |
| PostgreSQL server enables geo-redundant backups | CKV_AZURE_102 | LOW |
| MySQL server disables infrastructure encryption | CKV_AZURE_96 | LOW |
| PostgreSQL server does not enable infrastructure encryption | CKV_AZURE_130 | LOW |
| PostgreSQL server does not enable Threat Detection policy | CKV_AZURE_128 | LOW |
| Azure App Service Web app does not use latest Python version | CKV_AZURE_82 | LOW |
| Azure App Services Remote debugging is enabled | CKV_AZURE_72 | MEDIUM |
| Azure Microsoft Defender for Cloud security alert email noti... | CKV_AZURE_131 | INFO |
| Azure Service Fabric cluster not configured with cluster pro... | CKV_AZURE_126 | LOW |
| SQL Server is enabled for public network access | CKV_AZURE_113 | LOW |
| Azure SQL server Defender setting is set to Off |  | INFO |
| Storage Accounts without Secure transfer enabled | CKV_AZURE_3 | MEDIUM |
| Azure storage account does allow public access | CKV_AZURE_59 | LOW |
| Azure Storage account Encryption CMKs Disabled |  | LOW |
| Azure Network Security Group having Inbound rule overly perm... | CKV_AZURE_77 | MEDIUM |
| Unattached disks are not encrypted |  | LOW |
| Azure SQL Server ADS Vulnerability Assessment (VA) 'Also sen... |  | LOW |
| Azure SQL Server ADS Vulnerability Assessment (VA) Periodic ... |  | LOW |
| Azure SQL Server ADS Vulnerability Assessment (VA) 'Send sca... |  | LOW |
| Virtual machine scale sets do not have encryption at host en... | CKV_AZURE_97 | LOW |
| Virtual Machines are not backed up using Azure Backup |  | LOW |
| Azure Linux and Windows Virtual Machines does not utilize Ma... | CKV_AZURE_92 | LOW |
| Azure SQL Server ADS Vulnerability Assessment is disabled |  | INFO |
| Azure Key Vault is not recoverable | CKV_AZURE_42 | INFO |
| Azure Storage account container storing activity logs is pub... |  | LOW |
| Azure Virtual Machines does not utilise Managed Disks |  | LOW |
| Azure Public Policies | CKV_AZURE_48 |  |
| Azure Activity Log retention should not be set to less than ... | CKV_AZURE_37 | INFO |
| Azure Key Vault Keys does not have expiration date | CKV_AZURE_40 | HIGH |
| Azure Key Vault secrets does not have expiration date | CKV_AZURE_41 | HIGH |
| Azure Storage Account default network access is set to 'Allo... | CKV_AZURE_35 | INFO |
| Azure storage account has a blob container that is publicly ... | CKV_AZURE_34 | HIGH |
| App service disables detailed error messages | CKV_AZURE_65 | LOW |

---

## Detailed Policy Descriptions

---

## Vulnerability Scanning not enabled for Azure Container Registry

**Prisma Cloud Policy ID:** 6d9f45e7-531c-4987-a837-7b40cb96646f

**Checkov ID:** CKV_AZURE_163

**Severity:** MEDIUM

**Subtype:** Build

**Frameworks:** Terraform, Terraform Plan

### Description

Vulnerability scanning for container images is a critical security feature that helps to identify software flaws in your container images. It is highly recommended to enable this feature in Azure Container Registry to identify and fix vulnerabilities before they can be exploited.

This policy checks whether the Azure Container Registry has vulnerability scanning enabled by requiring a SKU of `Standard` or `Premium`.

### Fix - Buildtime

*Terraform*

* *Resource:* azurerm_container_registry
* *Arguments:* sku

[source,terraform]
----
resource "azurerm_container_registry" "example" {
  name                     = "exampleContainerRegistry"
  resource_group_name      = azurerm_resource_group.example.name
  location                 = azurerm_resource_group.example.location
+ sku                      = "Standard"
  admin_enabled            = false
}
----

// Note: Vulnerability scanning is only available for 'Standard' or 'Premium' SKUs.


---

## Azure Container Registry (ACR) Isn't Configured to Use Signed/Trusted Images

**Prisma Cloud Policy ID:** 10ba14d8-1b1b-41c7-b1d1-83ee03660354

**Checkov ID:** CKV_AZURE_164

**Severity:** MEDIUM

**Subtype:** Build

**Frameworks:** Terraform, Terraform Plan

### Description

Using signed or trusted images ensures that the images being used in your deployments are verified and not tampered with. Enabling this feature in Azure Container Registry adds a layer of security by ensuring only signed images can be pulled and run.

This policy checks whether Azure Container Registry has trust policy enabled for signed images.

### Fix - Buildtime

*Terraform*

* *Resource:* azurerm_container_registry
* *Arguments:* trust_policy_enabled

[source,terraform]
----
resource "azurerm_container_registry" "example" {
  name                     = "exampleContainerRegistry"
  resource_group_name      = azurerm_resource_group.example.name
  location                 = azurerm_resource_group.example.location
  sku                      = "Standard"
  admin_enabled            = false

  # If using azurerm version below 4.0
+ trust_policy {
+   enabled = true
+ }

  # If using azurerm version 4.0 and above
+ trust_policy_enabled     = true
}
----


---

## Azure Container Registry (ACR) Does Not Have a Quarantine Policy Enabled

**Prisma Cloud Policy ID:** 727ccaf5-59bc-4301-9546-f229fec037c5

**Checkov ID:** CKV_AZURE_166

**Severity:** MEDIUM

**Subtype:** Build

**Frameworks:** Terraform, Terraform Plan

### Description

The container image quarantine feature in Azure Container Registry enables you to take control over the distribution of images by quarantining them until they're verified. This is particularly important in supply chain security to ensure that only verified and scanned images are used.

This policy ensures that the quarantine policy is enabled for Azure Container Registry.

### Fix - Buildtime

*Terraform*

* *Resource:* azurerm_container_registry
* *Arguments:* quarantine_policy_enabled

[source,terraform]
----
resource "azurerm_container_registry" "example" {
  name                     = "exampleContainerRegistry"
  resource_group_name      = azurerm_resource_group.example.name
  location                 = azurerm_resource_group.example.location
  sku                      = "Premium"
  admin_enabled            = false
  
+ quarantine_policy_enabled = true
}
----


---

## Azure Container Registry (ACR) Doesn't Have a Retention Policy Set

**Prisma Cloud Policy ID:** d242ebda-2743-4f06-bcfa-86e60a472be4

**Checkov ID:** CKV_AZURE_167

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform, Terraform Plan

### Description

Azure Container Registry retention policies help to manage image storage by automatically deleting untagged manifests. Enabling this policy ensures efficient usage of storage and removes potential vulnerabilities associated with stale or unused images.

This policy checks if the retention policy is enabled for Azure Container Registry, ensuring that untagged manifests are automatically deleted.

### Fix - Buildtime

*Terraform*

* *Resource:* azurerm_container_registry
* *Arguments:* retention_policy

[source,terraform]
----
resource "azurerm_container_registry" "example" {
  ...
  # If using azurerm version below 4.0
+ retention_policy {
+    enabled = true
+    days    = 7
+  }

  # If using azurerm version 4.0 and above
+ retention_policy_in_days = 7
}
----


---

## AKS Doesn't Use the Paid SKU for its SLA

**Prisma Cloud Policy ID:** 8ecd7d4e-f9ef-40c4-b4fe-ec122b23f066

**Checkov ID:** CKV_AZURE_170

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform, Terraform Plan

### Description

For production-grade Azure Kubernetes Service (AKS) deployments, it's recommended to use the Paid SKU to enable an Uptime SLA for the control plane components. The Uptime SLA ensures availability and redundancy for your AKS cluster, making it more resilient to outages.

This policy checks to make sure that AKS clusters are configured to use the "Standard" SKU tier, which includes the Uptime SLA.

### Fix - Buildtime

*Terraform*

* *Resource:* azurerm_kubernetes_cluster
* *Arguments:* sku_tier

[source,terraform]
----
resource "azurerm_kubernetes_cluster" "example" {
  name                = "example-aks1"
  location            = azurerm_resource_group.example.location
  resource_group_name = azurerm_resource_group.example.name

+ sku_tier            = "Standard"

  default_node_pool {
    name       = "default"
    node_count = 1
    vm_size    = "Standard_D2_v2"
  }

  identity {
    type = "SystemAssigned"
  }

  tags = {
    Environment = "production"
  }
}
----


---

## AKS Secrets Store Without Auto-Rotation

**Prisma Cloud Policy ID:** 823b1e28-89bd-4ab2-94de-7f134839fc9d

**Checkov ID:** CKV_AZURE_172

**Severity:** MEDIUM

**Subtype:** Build

**Frameworks:** Terraform, Terraform Plan

### Description

Secrets auto-rotation is crucial for maintaining a secure AKS environment. The Secrets Store CSI Driver for AKS should be configured to auto-rotate secrets. This ensures that if a secret is compromised, it will be rotated according to policy and limit the damage a bad actor can do.

This policy checks that auto-rotation of Secrets Store CSI Driver secrets is enabled for AKS clusters.

### Fix - Buildtime

*Terraform*

* *Resource:* azurerm_kubernetes_cluster
* *Arguments:* key_vault_secrets_provider/secret_rotation_enabled

[source,terraform]
----
resource "azurerm_kubernetes_cluster" "example" {
  name                = "example-aks1"
  location            = azurerm_resource_group.example.location
  resource_group_name = azurerm_resource_group.example.name

  key_vault_secrets_provider {
+    secret_rotation_enabled = true
  }

  default_node_pool {
    name       = "default"
    node_count = 1
    vm_size    = "Standard_D2_v2"
  }

  identity {
    type = "SystemAssigned"
  }

  tags = {
    Environment = "production"
  }
}
----


---

## API Management Without Minimum TLS 1.2

**Prisma Cloud Policy ID:** 0a22a80d-8146-4242-b6c7-254ecbeab711

**Checkov ID:** CKV_AZURE_173

**Severity:** MEDIUM

**Subtype:** Build

**Frameworks:** Terraform, Terraform Plan

### Description

Transport Layer Security (TLS) is a protocol that provides secure communications. It is crucial to use a modern, robust version of this protocol to ensure the confidentiality and integrity of data in transit. This policy checks that Azure API Management is configured to use at least TLS 1.2 for both frontend and backend communications.

### Fix - Buildtime

*Terraform*

* *Resource:* azurerm_api_management
* *Arguments:* security

[source,terraform]
----
resource "azurerm_api_management" "example" {
  name                = "example-api"
  location            = azurerm_resource_group.example.location
  resource_group_name = azurerm_resource_group.example.name
  publisher_name      = "My Company"
  publisher_email     = "company@terraform.io"

  security {
+   enable_back_end_ssl30  = false
+   enable_backend_tls10   = false
+   enable_frontend_ssl30  = false
+   enable_frontend_tls10  = false
+   enable_frontend_tls11  = false
  }

  tags = {
    Environment = "production"
  }
}
----


---

## Web PubSub Without SLA SKU

**Prisma Cloud Policy ID:** 774008d3-1c0a-4a30-af0d-fbfc79560ead

**Checkov ID:** CKV_AZURE_175

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform, Terraform Plan

### Description

Azure Web PubSub is a real-time web messaging service that allows you to build real-time applications using WebSockets and other WebSub-compatible protocols. The service's tier or SKU determines its pricing, features, and SLA. The "Free_F1" SKU does not come with an SLA. To ensure service availability and support, it's recommended to use a SKU that provides an SLA.

This policy ensures that the Azure Web PubSub service is not using the "Free_F1" SKU, which lacks an SLA.

### Fix - Buildtime

*Terraform*

* *Resource:* azurerm_web_pubsub
* *Arguments:* sku

[source,terraform]
----
resource "azurerm_web_pubsub" "example" {
  name                = "example-webpubsub"
  location            = azurerm_resource_group.example.location
  resource_group_name = azurerm_resource_group.example.name
  
+ sku                 = "Standard_S1"  # or any other SKU with SLA
  
  tags = {
    Environment = "production"
  }
}
----


---

## Windows VM Without Automatic Updates

**Prisma Cloud Policy ID:** 4e336f38-10ea-46d5-a643-9b5c01156dbc

**Checkov ID:** CKV_AZURE_177

**Severity:** MEDIUM

**Subtype:** Build

**Frameworks:** Terraform, Terraform Plan

### Description

Automatic updates are crucial for maintaining the security and performance of systems. Regular updates address vulnerabilities that might be exploited, provide enhancements, and deliver crucial security patches. For Windows Virtual Machines (VMs) and Virtual Machine Scale Sets in Azure, enabling automatic updates ensures that these instances remain up-to-date with the latest patches from Microsoft.

This policy checks to ensure that Windows VMs and VM Scale Sets are configured to have automatic updates enabled.

### Fix - Buildtime

*Terraform*

*Resources:* 
- azurerm_windows_virtual_machine
- azurerm_windows_virtual_machine_scale_set

*Argument:* 
- enable_automatic_updates

[source,terraform]
----
resource "azurerm_windows_virtual_machine" "example" {
  name                = "example-vm"
  location            = azurerm_resource_group.example.location
  resource_group_name = azurerm_resource_group.example.name
  
  # ... other configurations ...

+ enable_automatic_updates = true
}

resource "azurerm_windows_virtual_machine_scale_set" "example" {
  name                = "example-vmss"
  location            = azurerm_resource_group.example.location
  resource_group_name = azurerm_resource_group.example.name
  
  # ... other configurations ...

+ enable_automatic_updates = true
}
----

Note: It's recommended to enable automatic updates on all Windows VM and VM Scale Set instances in Azure to ensure they receive the latest security patches and updates from Microsoft.


---

## Linux VM Without SSH Key

**Prisma Cloud Policy ID:** ba522a86-be94-455d-8098-bf210b6e965f

**Checkov ID:** CKV_AZURE_178

**Severity:** HIGH

**Subtype:** Build

**Frameworks:** Terraform, Terraform Plan

### Description

SSH (Secure Shell) provides encrypted communication sessions for Linux VMs in a potentially insecure network. Utilizing SSH keys rather than passwords enhances the security even further. SSH keys are more secure and complex than passwords and are more challenging for attackers to compromise.

This policy checks to ensure that Linux VMs and Linux VM Scale Sets in Azure are configured to use SSH keys for authentication.

### Fix - Buildtime

*Terraform*

*Resources:* 
- azurerm_linux_virtual_machine
- azurerm_linux_virtual_machine_scale_set

*Argument:* 
- admin_ssh_key

[source,terraform]
----
resource "azurerm_linux_virtual_machine" "example" {
  name                = "example-linux-vm"
  location            = azurerm_resource_group.example.location
  resource_group_name = azurerm_resource_group.example.name
  
  # ... other configurations ...

+ admin_ssh_key {
+   username   = "adminuser"
+   public_key = file("~/.ssh/id_rsa.pub")
  }
}

resource "azurerm_linux_virtual_machine_scale_set" "example" {
  name                = "example-linux-vmss"
  location            = azurerm_resource_group.example.location
  resource_group_name = azurerm_resource_group.example.name
  
  # ... other configurations ...

+ admin_ssh_key {
+   username   = "adminuser"
+   public_key = file("~/.ssh/id_rsa.pub")
  }
}
----

Note: It's recommended to enable SSH with keys on all Linux VM and VM Scale Set instances in Azure to ensure secure communication and authentication.


---

## VM Without Azure VM Agent Installed

**Prisma Cloud Policy ID:** 49eb2b34-46e7-43bb-abbb-b39efde2ba04

**Checkov ID:** CKV_AZURE_179

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform, Terraform Plan

### Description

Azure VM Agent is a lightweight process that manages and orchestrates various tasks on Azure VMs such as providing the interface to run extensions, enabling Azure Monitor and more. Ensuring VM Agent is installed helps leverage features like automated backups, patch management, and monitoring, which enhance the security and manageability of VMs.

This policy checks to ensure that the Azure VM Agent is installed on both Windows and Linux virtual machines as well as virtual machine scale sets.

### Fix - Buildtime

*Terraform*

*Resources:* 
- azurerm_windows_virtual_machine
- azurerm_windows_virtual_machine_scale_set
- azurerm_linux_virtual_machine_scale_set
- azurerm_linux_virtual_machine

*Argument:* 
- provision_vm_agent

[source,terraform]
----
resource "azurerm_windows_virtual_machine" "example" {
  name                = "example-win-vm"
  location            = azurerm_resource_group.example.location
  resource_group_name = azurerm_resource_group.example.name
  
  # ... other configurations ...

+ provision_vm_agent   = true
}

resource "azurerm_linux_virtual_machine" "example" {
  name                = "example-linux-vm"
  location            = azurerm_resource_group.example.location
  resource_group_name = azurerm_resource_group.example.name
  
  # ... other configurations ...

+ provision_vm_agent   = true
}

# Similar configurations should be applied for "azurerm_windows_virtual_machine_scale_set" and "azurerm_linux_virtual_machine_scale_set"

----



---

## Azure Data Explorer without SLA

**Prisma Cloud Policy ID:** 43516f40-5997-4e06-8c1f-c0c4966f9e7d

**Checkov ID:** CKV_AZURE_180

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform, Terraform Plan

### Description

Azure Data Explorer is a fast, fully managed data analytics service for real-time analysis on large volumes of data streaming from applications, websites, IoT devices, and more. Service Level Agreements (SLA) ensure that services are up and running. Using SKUs without an SLA may introduce risks in terms of availability.

This policy checks that the Azure Data Explorer cluster does not use a SKU which lacks an SLA.

### Fix - Buildtime

*Terraform*

*Resource:* 
- azurerm_kusto_cluster

*Argument:* 
- sku/[0]/name

[source,terraform]
----
resource "azurerm_kusto_cluster" "example" {
  name                = "example-cluster"
  location            = azurerm_resource_group.example.location
  resource_group_name = azurerm_resource_group.example.name
  
  # ... other configurations ...

- sku {
-   name     = "Dev(No SLA)_Standard_D11_v2"  // Not recommended
-   capacity = 2
- }

+ sku {
+   name     = "Standard_D13_v2"  // Use a SKU with an SLA
+   capacity = 2
+ }

}

----



---

## App Configuration Encryption Block Not Set

**Prisma Cloud Policy ID:** 39efff41-65d9-4d50-bf21-c7513effd450

**Checkov ID:** CKV_AZURE_186

**Severity:** MEDIUM

**Subtype:** Build

**Frameworks:** Terraform, Terraform Plan

### Description

Encryption is a key aspect of ensuring data confidentiality and integrity. Azure App Configuration supports encryption of the configuration data at rest, which helps safeguard sensitive application data against unauthorized access.

This policy ensures that an encryption block is defined with a Key Vault key identifier in Azure App Configuration resources. This promotes the practice of encrypting sensitive application configuration data.

### Fix - Buildtime

*Terraform*

*Resource:* 
- azurerm_app_configuration

*Arguments:* 
- encryption.key_vault_key_identifier

[source,terraform]
----
resource "azurerm_app_configuration" "example" {
  name                = "example-app-configuration"
  location            = azurerm_resource_group.example.location
  resource_group_name = azurerm_resource_group.example.name
  
  # ... other configurations ...

+ encryption {
+   key_vault_key_identifier = "key-vault-key-id"  // Ensure encryption block with key vault key identifier is set
+ }
}
----



---

## App Configuration Without Purge Protection Enabled

**Prisma Cloud Policy ID:** 4d8a83ef-21cb-4df2-84d0-a992f7fb915b

**Checkov ID:** CKV_AZURE_187

**Severity:** MEDIUM

**Subtype:** Build

**Frameworks:** Terraform, Terraform Plan

### Description

Purge protection safeguards configuration stores from the irrecoverable, accidental purge of a deleted key. When enabled, a deleted key can't be permanently deleted until the protection is disabled. 

This policy ensures that Azure App Configuration has purge protection enabled to prevent accidental loss of important configuration keys.

### Fix - Buildtime

*Terraform*

*Resource:* 
- azurerm_app_configuration

*Arguments:* 
- purge_protection_enabled

[source,terraform]
----
resource "azurerm_app_configuration" "example" {
  name                = "example-app-configuration"
  location            = azurerm_resource_group.example.location
  resource_group_name = azurerm_resource_group.example.name
  
  # ... other configurations ...

+ purge_protection_enabled = true  // Enable purge protection
}
----



---

## App Configuration Not Using Standard SKU

**Prisma Cloud Policy ID:** cde10a12-78f0-45c5-b2bb-0f831da82ede

**Checkov ID:** CKV_AZURE_188

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform, Terraform Plan

### Description

Azure App Configuration is a managed service that helps developers centralize their application configurations simply and securely.

Using the standard SKU for Azure App Configuration provides a variety of benefits, such as more requests per second, higher level of availability, disaster recovery, and advanced security features. 

This policy ensures that Azure App Configuration uses the 'standard' SKU to benefit from these advanced features.

### Fix - Buildtime

*Terraform*

*Resource:* 
- azurerm_app_configuration

*Arguments:* 
- sku

[source,terraform]
----
resource "azurerm_app_configuration" "example" {
  name                = "example-app-configuration"
  location            = azurerm_resource_group.example.location
  resource_group_name = azurerm_resource_group.example.name
  
  # ... other configurations ...

+ sku = "standard"  // Ensure SKU is set to standard
}
----



---

## Azure SignalR Service not Using Paid SKU for its SLA

**Prisma Cloud Policy ID:** 5a2a53dc-38b2-4649-99d5-c117052fcaf7

**Checkov ID:** CKV_AZURE_196

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform, Terraform Plan

### Description

Azure SignalR Service is a managed service that allows for real-time communication using the SignalR library. The Service Level Agreement (SLA) is crucial for ensuring uptime and reliability for critical applications.

Using the "Free_F1" SKU tier does not provide a business-level SLA, which can be a significant concern for applications requiring high availability and immediate support from Azure.

This policy ensures that SignalR Service instances do not use the free tier, hence ensuring a better SLA.

### Fix - Buildtime

*Terraform*

*Resource:* 
- azurerm_signalr_service

*Arguments:* 
- sku

[source,terraform]
----
resource "azurerm_signalr_service" "example" {
  name                = "example-signalr"
  location            = azurerm_resource_group.example.location
  resource_group_name = azurerm_resource_group.example.name

+ sku {
+   name = "Standard_S1" # or any other paid SKU
+   capacity = 1
+ }

  # ... other configurations ...
}
----



---

## Azure Service Bus Doesn't Use Double Encryption

**Prisma Cloud Policy ID:** 4d477575-ab03-4ad2-a406-2b13c91e89b9

**Checkov ID:** CKV_AZURE_199

**Severity:** MEDIUM

**Subtype:** Build

**Frameworks:** Terraform, Terraform Plan

### Description

Azure Service Bus is a fully managed enterprise message broker with message queues and publish-subscribe topics. It offers secure and reliable communication between disparate applications. Ensuring that the Service Bus uses double encryption ensures that your data is encrypted at rest and in transit, providing an additional layer of protection against unauthorized access.

This policy checks that Azure Service Bus namespaces have double encryption enabled.

### Fix - Buildtime

*Terraform*

*Resource:* 
- azurerm_servicebus_namespace

*Arguments:* 
- customer_managed_key/[0]/infrastructure_encryption_enabled

[source,terraform]
----
resource "azurerm_servicebus_namespace" "example" {
  name                = "example-servicebus-namespace"
  # ... other configurations ...

  customer_managed_key {
+   infrastructure_encryption_enabled = true
    # ... other configurations ...
  }

  # ... other configurations ...
}
----



---

## Azure Service Bus Doesn't Use Customer-Managed Key Encryption

**Prisma Cloud Policy ID:** 4802ae23-097f-49c9-a96e-331da5ba85bb

**Checkov ID:** CKV_AZURE_201

**Severity:** MEDIUM

**Subtype:** Build

**Frameworks:** Terraform, Terraform Plan

### Description

Azure Service Bus is a cloud messaging service used to connect applications, services, and devices running on Azure with on-premises software. It facilitates asynchronous, decoupled communication among decoupled components in the cloud, on-premises, or in a hybrid solution.

This policy ensures that the Azure Service Bus data is encrypted using a customer-managed key (CMK) stored in Azure Key Vault. Utilizing a CMK offers enhanced control and transparency over the key lifecycle, and ensures that you, as the customer, maintain control of the encryption keys.

### Fix - Buildtime

*Terraform*

*Resource:* 
- azurerm_servicebus_namespace

*Arguments:* 
- customer_managed_key

[source,terraform]
----
resource "azurerm_servicebus_namespace" "example" {
  name                = "example-namespace"
  # ... other configurations ...

+ customer_managed_key {
+   key_vault_key_id = "azure key vault key id here"
  }

  # ... other configurations ...
}
----



---

## Azure Storage Accounts Without Proper Replication

**Prisma Cloud Policy ID:** 4434ebc4-9580-410d-9409-9cbedc070e7e

**Checkov ID:** CKV_AZURE_206

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform, Terraform Plan

### Description

Azure Storage Account provides scalable and secure storage for a wide range of data solutions. A key feature of the Storage Account service is its ability to replicate data, ensuring data durability and availability. Replication copies your data, either within the same data center, to a second data center, or across regions, providing protection against unexpected hardware failures, datacenter outages, or even large-scale events like natural disasters.

The following replication types are recommended for ensuring high durability and availability of data:
- GRS (Geo-Redundant Storage): Cross-regional replication to protect against regional unavailability.
- RAGRS (Read-Access Geo-Redundant Storage): Similar to GRS, but also provides read-only access to the data in the secondary location.
- GZRS (Geo-Zone-Redundant Storage): Combines the high availability provided by replication across availability zones with protection from regional outages.
- RAGZRS (Read-Access Geo-Zone-Redundant Storage): Provides read-only access to the data in the secondary location, and combines the advantages of GZRS.

This policy ensures that Azure Storage Accounts are configured to use one of the recommended replication methods, safeguarding your data against local and regional disruptions.

### Fix - Buildtime

*Terraform*

*Resource:* 
- azurerm_storage_account

*Arguments:* 
- account_replication_type

[source,terraform]
----
resource "azurerm_storage_account" "example" {
  name                     = "examplestoracc"
  # ... other configurations ...

+ account_replication_type = "GRS"  # Or use RAGRS, GZRS, or RAGZRS as per your requirement.

  # ... other configurations ...
}
----


---

## Azure Cognitive Search Without SLA Index Updates

**Prisma Cloud Policy ID:** 6134bd00-982b-4d83-a444-0296cef1e2e1

**Checkov ID:** CKV_AZURE_208

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform, Terraform Plan

### Description

Azure Cognitive Search provides fully managed cloud search service capabilities, such as indexing and querying. Indexing involves loading content into the service to make it searchable, whereas querying is the process of searching for that content. The performance and resilience of these processes are enhanced by configuring multiple replicas. Replicas enable queries and index updates to be load balanced across different replicas, ensuring efficient performance and high availability.

To ensure consistent performance and high availability for search index updates, it's important to have an adequate number of replicas. According to Azure's Service Level Agreement (SLA), a minimum of 3 replicas is required to guarantee the SLA for search index updates. 

This policy checks and ensures that the Azure Cognitive Search service has at least 3 replicas configured, guaranteeing that the SLA for search index updates is maintained.

### Fix - Buildtime

*Terraform*

*Resource:* 
- azurerm_search_service

*Arguments:* 
- replica_count

[source,terraform]
----
resource "azurerm_search_service" "example" {
  name                = "example-search-service"
  # ... other configurations ...

+ replica_count = 3

  # ... other configurations ...
}
----


---

## Azure Cognitive Search Without SLA for Search Index Queries

**Prisma Cloud Policy ID:** b8ad8d3c-d85d-4a93-984b-0799f9c49598

**Checkov ID:** CKV_AZURE_209

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform, Terraform Plan

### Description

Azure Cognitive Search is a fully managed cloud search service that offers indexing and querying capabilities. Indexing is the process of loading content into the service to make it searchable, while querying is when a client searches for content by sending requests to the index. A crucial aspect of maintaining high performance and resilience for these processes is the configuration of multiple replicas. Replicas ensure that queries and index updates are load balanced across them, ensuring smooth operations and reduced latencies.

For maintaining consistent performance, especially in high-demand scenarios, and to uphold the Service Level Agreement (SLA) for search index queries, it's crucial to have an adequate number of replicas. Azure's SLA mandates a minimum of 2 replicas to guarantee the SLA for search index queries.

This policy validates that the Azure Cognitive Search service is configured with at least 2 replicas, ensuring the SLA for search index queries is met.

### Fix - Buildtime

*Terraform*

*Resource:* 
- azurerm_search_service

*Arguments:* 
- replica_count

[source,terraform]
----
resource "azurerm_search_service" "example" {
  name                = "example-search-service"
  # ... other configurations ...

+ replica_count = 2

  # ... other configurations ...
}
----


---

## Azure Microsoft Defender for Cloud security alert email notification is not set

**Prisma Cloud Policy ID:** 

**Checkov ID:** CKV_AZURE_21

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform, Terraform Plan, ARM, Bicep

### Description

The *alert notifications* setting within an Azure Security Center contact configuration specifies whether email notifications for high severity alerts are sent to the security contact. 
Enabling this setting ensures that the designated contacts are promptly informed of high severity security alerts, allowing for a quicker response to potential security incidents.

### Fix - Buildtime


*Terraform* 


* *Resource:* azurerm_security_center_contact
* *Argument:* alert_notifications

It is a best practice to have *alert_notifications* set to *true* to enhance the overall security posture and incident response capabilities of your Azure environment.


[source,go]
----
resource "azurerm_security_center_contact" "example" {
  email = "security_contact@example.com"
  phone = "(555) 555-5555"

+ alert_notifications = true
  alerts_to_admins    = false  # or true, depending on your organization's requirements
}
----


*ARM*


* *Resource:* Microsoft.Security/securityContacts
* *Property:* properties.alertNotifications


[source,json]
----
{
  "type": "Microsoft.Security/securityContacts",
  "apiVersion": "2020-01-01",
  "name": "default",
  "properties": {
    "email": "security_contact@example.com",
+   "alertNotifications": "On",
    "phone": "(555) 555-5555",
    "alertsToAdmins": "Off"  // Or "On", depending on organizational requirements
  }
}
----

---

## Azure App Service Plan is Not Suitable for Production

**Prisma Cloud Policy ID:** f635e743-fbc3-419f-ae00-2324baa5139f

**Checkov ID:** CKV_AZURE_211

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform, Terraform Plan

### Description

Azure App Services offer various plans tailored to different requirements, including scalability, performance, and features. While some plans are ideal for testing and development purposes, they might not be equipped to handle production workloads effectively. Using plans not designed for production might expose applications to performance bottlenecks or lack of vital features.

The Free (F1), Shared (D1), and Basic (B1, B2, B3) plans serve well for limited testing and development but are not recommended for production environments. For production workloads, Azure recommends Standard and Premium plans, with PremiumV3 being the latest offering with advanced capabilities.

This policy checks and ensures that the App Service plan selected does not fall into the categories of Free, Shared, or Basic. Ensuring your App Service uses a production-ready plan enhances its reliability and performance.

### Fix - Buildtime

*Terraform*

*Resource:* 
- azurerm_service_plan

*Arguments:* 
- sku_name

[source,terraform]
----
resource "azurerm_service_plan" "example" {
  name                = "example-service-plan"
  # ... other configurations ...

+ sku_name = "P1v3"   # Ensure you're using a production-suitable SKU like Standard or PremiumV3.

  # ... other configurations ...
}
----


---

## Azure App Service Instance Lacks Redundancy

**Prisma Cloud Policy ID:** 6e054b96-c87a-4546-8593-f4c3d466d6b5

**Checkov ID:** CKV_AZURE_212

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform, Terraform Plan

### Description

Azure App Services Plans provide a configurable mechanism to determine how many instances will run your apps. The number of instances directly affects the availability and failover capabilities of your application. For apps running on a single instance, there's an inherent risk: during unplanned interruptions or outages, your app might experience downtime. 

Although Azure usually self-heals and addresses faulty app service instances, there can be an intermittent interruption during this period, potentially impacting user experience or critical workflows.

To enhance the availability and resilience of your application, this policy ensures that there are more than one instances running your app. By doing so, even if one instance faces issues, another instance can seamlessly take over, ensuring continuous operation of the app.

### Fix - Buildtime

*Terraform*

*Resource:* 
- azurerm_service_plan

*Arguments:* 
- worker_count

[source,terraform]
----
resource "azurerm_service_plan" "example" {
  name                = "example-service-plan"
  # ... other configurations ...

+ worker_count = 2   # Ensure you're using a minimum of two instances for better availability.

  # ... other configurations ...
}
----


---

## Azure App Service Not Always On

**Prisma Cloud Policy ID:** 9385515d-f8a7-4463-8a11-2b5d8740a402

**Checkov ID:** CKV_AZURE_214

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform, Terraform Plan

### Description

Azure App Service has a built-in mechanism to unload apps that haven't received traffic for some time. This unloading helps optimize resources, especially when multiple apps share a single App Services Plan. However, there's a trade-off: once an app is unloaded, the subsequent request can trigger a "cold start," leading to potential performance lags and request timeouts. 

For applications that rely on continuous WebJobs or WebJobs triggered with a CRON expression, having the "Always On" feature enabled is critical, as it ensures the app remains loaded and ready to start without any cold starts. 

This policy ensures that the Azure App Service's "Always On" feature is enabled. By enabling "Always On," you ensure better availability and consistent performance, as the service avoids app unloading and its associated cold starts.

### Fix - Buildtime

*Terraform*

*Resources:* 
- azurerm_linux_web_app
- azurerm_windows_web_app

*Arguments:* 
- site_config/[0]/always_on/[0]

[source,terraform]
----
resource "azurerm_linux_web_app" "example" {
  name                = "example-app-service"
  # ... other configurations ...

  site_config {
+     always_on = true   # Ensure the app is always on and ready to handle requests.
     # ... other configurations ...
  }

  # ... other configurations ...
}
----

Ensure to set `always_on` to `true` for your App Service resources to maintain the app's readiness state and avoid cold starts.


---

## Azure Storage Account without Secure transfer enabled

**Prisma Cloud Policy ID:** 66b124d3-20ba-4928-a4c8-7403c974ea6d

**Checkov ID:** CKV_AZURE_3

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform, ARM, Bicep

### Description

Azure Storage Accounts provide the capability to store a variety of data types, including blobs, files, queues, tables, and disks. Ensuring the secure transport of this data is crucial to prevent potential eavesdropping and man-in-the-middle attacks.

This policy ensures that the 'supportsHttpsTrafficOnly' property for Azure Storage Accounts is set to 'true'. By setting this property to 'true', only HTTPS traffic is allowed to the storage service. Notably, since the API version 2019-04-01, the default value for 'supportsHttpsTrafficOnly' has been set to 'true'. However, it's important to verify this for Storage Accounts, especially those created before this API version.

HTTPS ensures that the data between the client and server is encrypted, adding a layer of security for data in transit.

### Fix - Buildtime

*Terraform*

*Resources:* 
- azurerm_storage_account

*Arguments:* 
- enable_https_traffic_only

[source,go]
----
resource "azurerm_storage_account" "example" {
  name                     = "examplestoracc"
  resource_group_name      = azurerm_resource_group.example.name
  location                 = azurerm_resource_group.example.location
  account_tier             = "Standard"
  account_replication_type = "LRS"

+ enable_https_traffic_only = true  # Ensure only HTTPS traffic is allowed.
}

----


*Azure Resource Manager (ARM)*

*Resources:* 
- Microsoft.Storage/storageAccounts

*Arguments:* 
- properties/supportsHttpsTrafficOnly

[source,json]
----
{
  "type": "Microsoft.Storage/storageAccounts",
  "apiVersion": "2020-08-01-preview",
  "name": "mystorageaccount",
  "location": "westus",
  "properties": {
+     "supportsHttpsTrafficOnly": true   # Ensure the storage service allows HTTPS traffic only.
     # ... other configurations ...
  }
}
----


---

## Azure SQL server not configured with Active Directory admin authentication

**Prisma Cloud Policy ID:** 4d2615bb-091e-48fd-87b7-77a277d7d2fd

**Checkov ID:** 

**Severity:** INFO

**Subtype:** Build

**Frameworks:** Terraform, Terraform Plan

### Description

Azure AD authentication is a mechanism of connecting to Azure SQL Database by using identities in Azure AD. With Azure AD authentication, you can manage the identities of database users and other Microsoft services in one central location. It offers benefits like Multi-Factor Authentication, identity protection, and seamless domain join.

This policy ensures that Azure AD authentication is enabled for Azure SQL (MSSQL) by checking for the existence of the `azuread_administrator` attribute in the `azurerm_mssql_server` resource and verifying that the `login_username` attribute within `azuread_administrator` has a valid value (i.e., not only whitespaces).

### Fix - Buildtime

*Terraform*

*Resource:* 
- azurerm_mssql_server

*Arguments:* 
- azuread_administrator
- azuread_administrator.login_username

[source,terraform]
----
resource "azurerm_mssql_server" "example" {
  name                         = "example-mssqlserver"
  resource_group_name          = azurerm_resource_group.example.name
  location                     = azurerm_resource_group.example.location
  
  # ... other configurations ...

+ azuread_administrator {
+   login_username = "example_admin"
+   object_id      = "xxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx"
+   tenant_id      = "xxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx"
+ }
}
----


---

## Web PubSub Without Managed Identities

**Prisma Cloud Policy ID:** 0327b3ff-cca3-40dc-89ac-77fd32c4ec3b

**Checkov ID:** CKV_AZURE_176

**Severity:** MEDIUM

**Subtype:** Build

**Frameworks:** Terraform, Terraform Plan

### Description

Azure Managed Identities provides an identity for applications, allowing them to access other Azure resources. It is a secure alternative to using secrets or keys. With Managed Identities, credentials are outside of your code, reducing the risk of them being compromised.

Azure Web PubSub is a real-time web messaging service. For enhanced security, it's recommended to use Azure Managed Identities when Web PubSub accesses other Azure services.

This policy checks to ensure that Azure Web PubSub is configured to use Managed Identities.

### Fix - Buildtime

*Terraform*

* *Resource:* azurerm_web_pubsub
* *Arguments:* identity

[source,terraform]
----
resource "azurerm_web_pubsub" "example" {
  name                = "example-webpubsub"
  location            = azurerm_resource_group.example.location
  resource_group_name = azurerm_resource_group.example.name
  
+ identity {
+   type = "SystemAssigned"  # or "UserAssigned" based on the requirement
+ }

  tags = {
    Environment = "production"
  }
}
----

Note: The provided example sets the identity to "SystemAssigned". Depending on organizational requirements, "UserAssigned" can be chosen. Ensure that the chosen identity type aligns with security and operational needs.


---

## Data Explorer Not Using Managed Identities

**Prisma Cloud Policy ID:** 67584702-ee18-449c-892d-ab8d3409876b

**Checkov ID:** CKV_AZURE_181

**Severity:** MEDIUM

**Subtype:** Build

**Frameworks:** Terraform, Terraform Plan

### Description

Azure Data Explorer (or Kusto) is a fast and scalable data analytics service that makes it simple and cost-effective to explore and analyze all of your data. To ensure secure access to other Azure services, it's best practice to use managed identities, which offer a secure, Azure AD integrated method of authenticating to Azure services.

This policy checks that the Azure Data Explorer (Kusto) clusters are configured to use managed identities for secure access.

### Fix - Buildtime

*Terraform*

*Resource:* 
- azurerm_kusto_cluster

*Argument:* 
- identity/[0]/type

[source,terraform]
----
resource "azurerm_kusto_cluster" "example" {
  name                = "example-cluster"
  location            = azurerm_resource_group.example.location
  resource_group_name = azurerm_resource_group.example.name
  
  # ... other configurations ...

+ identity {
+   type = "SystemAssigned"  // Use managed identity
+ }

}

----



---

## Azure Event Grid Topic Managed Identity Provider

**Prisma Cloud Policy ID:** ad67bb80-8e39-495e-9d31-06be93efdb12

**Checkov ID:** CKV_AZURE_184

**Severity:** MEDIUM

**Subtype:** Build

**Frameworks:** Terraform, Terraform Plan

### Description

Authentication plays a pivotal role in securing Azure App Configuration resources. Azure provides two primary authentication schemes: Azure Active Directory (Azure AD) credentials and access keys. Azure AD credentials offer enhanced security features and are easier to manage, making them the recommended choice by Microsoft over access keys.

This policy ensures that `local_auth_enabled` attribute in Azure App Configuration resources is set to `False`. Setting this attribute to `True` would enable local authentication with access keys, potentially making the resource more susceptible to unauthorized access.

### Fix - Buildtime

*Terraform*

*Resource:* 
- azurerm_app_configuration

*Arguments:* 
- local_auth_enabled

[source,terraform]
----
resource "azurerm_app_configuration" "example" {
  name                = "example-app-configuration"
  location            = azurerm_resource_group.example.location
  resource_group_name = azurerm_resource_group.example.name
  
  # ... other configurations ...

+ local_auth_enabled = false  // Ensure local authentication is disabled
}
----


---

## Azure Event Grid Topic Managed Identity Provider

**Prisma Cloud Policy ID:** 8cc12919-a51d-4c8f-b1f4-ba3d83b67ec1

**Checkov ID:** CKV_AZURE_191

**Severity:** MEDIUM

**Subtype:** Build

**Frameworks:** Terraform, Terraform Plan

### Description

Azure Event Grid allows you to easily build applications with event-based architectures. It enables serverless workflows and helps apps react in real-time to all the changes happening in your Azure resources. By using Managed Identities with Event Grid Topics, you can securely authenticate the identity of the service without storing credentials in code.

This policy ensures that Managed Identity provider is enabled for Azure Event Grid Topics.

### Fix - Buildtime

*Terraform*

*Resource:* 
- azurerm_eventgrid_topic 

*Arguments:* 
- identity

[source,terraform]
----
resource "azurerm_eventgrid_topic" "example" {
  name                  = "example-topic"
  location              = azurerm_resource_group.example.location
  resource_group_name   = azurerm_resource_group.example.name

  # ... other configurations ...

+ identity {
+   type = "SystemAssigned" # Or any other appropriate identity type
+ }

  # ... other configurations ...
}
----



---

## Azure Event Grid Topic Local Authentication Enabled

**Prisma Cloud Policy ID:** 9c23129c-bb4c-43db-bb64-d12986190b08

**Checkov ID:** CKV_AZURE_192

**Severity:** MEDIUM

**Subtype:** Build

**Frameworks:** Terraform, Terraform Plan

### Description

Azure Event Grid is a managed event routing service based on the publish-subscribe protocol. Event publishers send events to a topic, which then routes events to all subscribed event handlers. When building systems that react to the changes happening in Azure resources, Azure Event Grid can help to streamline and simplify the design and scalability of such systems. 

However, for security purposes, it is recommended to avoid using local authentication mechanisms. These mechanisms can be less secure than managed or cloud-based mechanisms, potentially exposing the system to threats.

This policy ensures that local authentication for Azure Event Grid Topics is disabled.

### Fix - Buildtime

*Terraform*

*Resource:* 
- azurerm_eventgrid_topic 

*Arguments:* 
- local_auth_enabled

[source,terraform]
----
resource "azurerm_eventgrid_topic" "example" {
  name                  = "example-topic"
  location              = azurerm_resource_group.example.location
  resource_group_name   = azurerm_resource_group.example.name

  # ... other configurations ...

+ local_auth_enabled = false

  # ... other configurations ...
}
----



---

## Azure Event Grid Domain Managed Identity Provider is Disabled

**Prisma Cloud Policy ID:** 73936326-2f05-4297-893c-694ccce0a21a

**Checkov ID:** CKV_AZURE_194

**Severity:** MEDIUM

**Subtype:** Build

**Frameworks:** Terraform, Terraform Plan

### Description



### Fix - Buildtime

*Terraform*

*Resource:* 
- azurerm_eventgrid_domain

*Arguments:* 
- identity

[source,terraform]
----
resource "azurerm_eventgrid_domain" "example" {
  name                  = "example-domain"
  location              = azurerm_resource_group.example.location
  resource_group_name   = azurerm_resource_group.example.name

  # ... other configurations ...

+ identity {
+   type = "SystemAssigned"
+ }

  # ... other configurations ...
}
----



---

## Azure Event Grid Domain Local Authentication Enabled

**Prisma Cloud Policy ID:** 1a04b70a-0a64-499f-ac50-f7fd14e314bf

**Checkov ID:** CKV_AZURE_195

**Severity:** MEDIUM

**Subtype:** Build

**Frameworks:** Terraform, Terraform Plan

### Description



### Fix - Buildtime

*Terraform*

*Resource:* 
- azurerm_eventgrid_domain

*Arguments:* 
- local_auth_enabled

[source,terraform]
----
resource "azurerm_eventgrid_domain" "example" {
  name                  = "example-domain"
  location              = azurerm_resource_group.example.location
  resource_group_name   = azurerm_resource_group.example.name

  # ... other configurations ...

+ local_auth_enabled = false

  # ... other configurations ...
}
----



---

## Azure Service Bus Without Managed Identity Provider

**Prisma Cloud Policy ID:** fac9bc8b-785e-4c70-b3cc-03fa0efe158d

**Checkov ID:** CKV_AZURE_202

**Severity:** MEDIUM

**Subtype:** Build

**Frameworks:** Terraform, Terraform Plan

### Description



### Fix - Buildtime

*Terraform*

*Resource:* 
- azurerm_servicebus_namespace

*Arguments:* 
- identity

[source,terraform]
----
resource "azurerm_servicebus_namespace" "example" {
  name                = "example-namespace"
  # ... other configurations ...

+ identity {
+   type = "SystemAssigned"
+ }

  # ... other configurations ...
}
----



---

## Azure Service Bus with Local Authentication Enabled

**Prisma Cloud Policy ID:** 06857b33-0c83-4769-8f92-dad77fbd6d76

**Checkov ID:** CKV_AZURE_203

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform, Terraform Plan

### Description



### Fix - Buildtime

*Terraform*

*Resource:* 
- azurerm_servicebus_namespace

*Arguments:* 
- local_auth_enabled

[source,terraform]
----
resource "azurerm_servicebus_namespace" "example" {
  name                = "example-namespace"
  # ... other configurations ...

+ local_auth_enabled = false

  # ... other configurations ...
}
----



---

## Azure Cognitive Search Without Managed Identities

**Prisma Cloud Policy ID:** e192b9f5-bc2c-4d6b-aff6-22265b22fc1e

**Checkov ID:** CKV_AZURE_207

**Severity:** MEDIUM

**Subtype:** Build

**Frameworks:** Terraform, Terraform Plan

### Description



### Fix - Buildtime

*Terraform*

*Resource:* 
- azurerm_search_service

*Arguments:* 
- identity

[source,terraform]
----
resource "azurerm_search_service" "example" {
  name                = "example-search-service"
  # ... other configurations ...

+ identity {
+   type = "SystemAssigned"
+ }

  # ... other configurations ...
}
----


---

## Azure GitHub Actions OIDC trust policy is insecurely configured

**Prisma Cloud Policy ID:** f7ad5906-57a3-4a78-8077-dc07a78f61e7

**Checkov ID:** CKV_AZURE_249

**Severity:** HIGH

**Subtype:** Build

**Frameworks:** Terraform, Terraform Plan

### Description

This policy detects whether Azure GitHub Actions OIDC trust policies are insecurely configured, potentially allowing security vulnerabilities. Misconfigured policies can allow unauthorized access or introduce potential exploits via wildcards, abusable claims, or improperly formatted repository claims.

### Fix - Buildtime

To mitigate this issue, ensure that the subject claims are securely specified (such as using specific repository or organization identifiers), without using wildcards in critical positions (such as the organization or repository name), and conform to standardized formats. See the https://docs.github.com/en/actions/security-for-github-actions/security-hardening-your-deployments/about-security-hardening-with-openid-connect#configuring-the-oidc-trust-with-the-cloud[documentation] for more details.

*Terraform*

* *Resource: azuread_application_federated_identity_credential, azuread_application*
* *Argument: identity_federation, subject* 

To mitigate this issue, ensure your `azuread_application_federated_identity_credential` or `azuread_application` resources do not use insecure subject claims.

- Avoid wildcards (`*`) or unsafe claim structures.
- Ensure claims follow safe and restricted formats. Abusable claims include: "workflow", "environment", "ref", "context", "head_ref", "base_ref"
- Use a specific repository reference.


Example:

[source,go]
----
resource "azuread_application_federated_identity_credential" "example" {
  ...
-  subject = "*"
+  subject = "repo:organization/repository"
}
----


---

## Azure Kubernetes Cluster (AKS) Nodes Don't Limit the Maximum Pods to Greater than 50

**Prisma Cloud Policy ID:** 83b97dbc-8d7f-4b50-a803-2293fccf3dcf

**Checkov ID:** CKV_AZURE_168

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform, Terraform Plan

### Description



### Fix - Buildtime

*Terraform*

* *Resource:* azurerm_kubernetes_cluster, azurerm_kubernetes_cluster_node_pool
* *Arguments:* max_pods

[source,terraform]
----
resource "azurerm_kubernetes_cluster" "example" {
  name                = "example-aks"
  location            = azurerm_resource_group.example.location
  resource_group_name = azurerm_resource_group.example.name

  default_node_pool {
    name       = "default"
+   max_pods   = 50
  }

  tags = {
    Environment = "dev"
  }
}

# OR For separate node pool

resource "azurerm_kubernetes_cluster_node_pool" "example" {
  name                  = "example"
  kubernetes_cluster_id = azurerm_kubernetes_cluster.example.id
+ max_pods              = 50
}
----


---

## Azure Kubernetes Cluster (AKS) Nodes Do Not Use Scale Sets

**Prisma Cloud Policy ID:** 40487b20-8a44-4eca-83a2-9c4b122962e2

**Checkov ID:** CKV_AZURE_169

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform, Terraform Plan

### Description



### Fix - Buildtime

*Terraform*

* *Resource:* azurerm_kubernetes_cluster
* *Arguments:* default_node_pool/type

[source,terraform]
----
resource "azurerm_kubernetes_cluster" "example" {
  ...
  default_node_pool {
    ...
+   type       = "AvailabilitySet"
  }
}
----


---

## Server Parameter 'log_retention' is Set to 'OFF' for PostgreSQL Database Server

**Prisma Cloud Policy ID:** d03be557-ad83-460b-9fa7-56e76953ccb9

**Checkov ID:** CKV_AZURE_146

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform, TerraformPlan

### Description



### Fix - Buildtime

*Terraform*

* *Resource:* azurerm_postgresql_configuration
* *Arguments:* name, value

[source,go]
----
resource "azurerm_postgresql_configuration" "example" {
  name                = "log_retention"
  server_id           = azurerm_postgresql_server.example.id
+ value               = "on"
}
----


---

## Geo-Replicated Not Enabled for Azure Container Registry (ACR)

**Prisma Cloud Policy ID:** 57fd8398-2883-4bbb-bfa2-37e6d949ac10

**Checkov ID:** CKV_AZURE_165

**Severity:** MEDIUM

**Subtype:** Build

**Frameworks:** Terraform, Terraform Plan

### Description



### Fix - Buildtime

*Terraform*

* *Resource:* azurerm_container_registry
* *Arguments:* sku, georeplications

[source,terraform]
----
resource "azurerm_container_registry" "example" {
  name                     = "exampleContainerRegistry"
  resource_group_name      = azurerm_resource_group.example.name
  location                 = azurerm_resource_group.example.location
+ sku                      = "Premium"
  admin_enabled            = false
  
+ georeplications {
+    location                = "East US"
+    zone_redundancy_enabled = true
+    tags                    = {}
+ }
}
----

---

## AKS Cluster Without Upgrade Channel

**Prisma Cloud Policy ID:** 6f4b530b-d1e3-406d-8a46-339f417e0065

**Checkov ID:** CKV_AZURE_171

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform, Terraform Plan

### Description



### Fix - Buildtime

*Terraform*

* *Resource:* azurerm_kubernetes_cluster
* *Arguments:* automatic_upgrade_channel

[source,terraform]
----
resource "azurerm_kubernetes_cluster" "example" {
  name                = "example-aks1"
  location            = azurerm_resource_group.example.location
  resource_group_name = azurerm_resource_group.example.name

  # If using azurerm version below 4.0
+ automatic_channel_upgrade = "stable"
  # If using azurerm version 4.0 and above
+ automatic_upgrade_channel = "stable"

  default_node_pool {
    name       = "default"
    node_count = 1
    vm_size    = "Standard_D2_v2"
  }

  identity {
    type = "SystemAssigned"
  }

  tags = {
    Environment = "production"
  }
}
----


---

## API Management with Public Access

**Prisma Cloud Policy ID:** 7fd8bcb9-abf7-4dd7-8a15-959cce948f72

**Checkov ID:** CKV_AZURE_174

**Severity:** MEDIUM

**Subtype:** Build

**Frameworks:** Terraform, Terraform Plan

### Description



### Fix - Buildtime

*Terraform*

* *Resource:* azurerm_api_management
* *Arguments:* public_network_access_enabled

[source,terraform]
----
resource "azurerm_api_management" "example" {
  name                = "example-api"
  location            = azurerm_resource_group.example.location
  resource_group_name = azurerm_resource_group.example.name
  publisher_name      = "My Company"
  publisher_email     = "company@terraform.io"

+ public_network_access_enabled = false

  tags = {
    Environment = "production"
  }
}
----


---

## VNET With Only One DNS Endpoint

**Prisma Cloud Policy ID:** ff3711c2-738a-42ed-96a1-d96534ef45b9

**Checkov ID:** CKV_AZURE_182

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform, Terraform Plan

### Description

Virtual Networks (VNETs) in Azure are responsible for routing network traffic. For tasks like domain name resolution, DNS servers are used. However, if there's only a single DNS server associated with a VNET, it may introduce a single point of failure where the DNS IP address is not load-balanced. To avoid this single point of failure and potential network disruptions, it's recommended to have at least two DNS servers connected to your VNET.

This policy checks that the Azure Virtual Network has at least two connected DNS endpoints.

### Fix - Buildtime

*Terraform*

*Resource:* 
- azurerm_virtual_network
- azurerm_virtual_network_dns_servers

*Argument:* 
- dns_servers

[source,terraform]
----
resource "azurerm_virtual_network" "example" {
  name                = "example-network"
  location            = azurerm_resource_group.example.location
  resource_group_name = azurerm_resource_group.example.name
  
  # ... other configurations ...

+ dns_servers = ["1.2.3.4", "1.2.3.5"]  // Ensure at least 2 DNS servers are connected

}
----


---

## VNET Using External DNS Addresses

**Prisma Cloud Policy ID:** c2d65566-f018-4792-941c-0ce29164639a

**Checkov ID:** CKV_AZURE_183

**Severity:** MEDIUM

**Subtype:** Build

**Frameworks:** Terraform, Terraform Plan

### Description



### Fix - Buildtime

*Terraform*

*Resource:* 
- azurerm_virtual_network

*Arguments:* 
- dns_servers
- address_space

[source,terraform]
----
resource "azurerm_virtual_network" "example" {
  name                = "example-network"
  location            = azurerm_resource_group.example.location
  resource_group_name = azurerm_resource_group.example.name

  address_space       = ["10.0.0.0/16"]
  
  # ... other configurations ...

+ dns_servers = ["10.0.0.5"]  // Ensure DNS servers are within the VNET's address space
}
----


---

## App Configuration Public Access Enabled

**Prisma Cloud Policy ID:** 610fe404-67a4-471f-92fd-c59421b5eb42

**Checkov ID:** CKV_AZURE_185

**Severity:** HIGH

**Subtype:** Build

**Frameworks:** Terraform, Terraform Plan

### Description



### Fix - Buildtime

*Terraform*

*Resource:* 
- azurerm_app_configuration

*Arguments:* 
- public_network_access

[source,terraform]
----
resource "azurerm_app_configuration" "example" {
  name                = "example-app-configuration"
  location            = azurerm_resource_group.example.location
  resource_group_name = azurerm_resource_group.example.name
  
  # ... other configurations ...

+ public_network_access = "Disabled"  // Ensure public access is disabled
}
----


---

## Azure Key Vault Public Network Access Control

**Prisma Cloud Policy ID:** dee545a5-02b4-4b2d-92bc-4fc81e8caeb4

**Checkov ID:** CKV_AZURE_189

**Severity:** HIGH

**Subtype:** Build

**Frameworks:** Terraform, Terraform Plan

### Description



### Fix - Buildtime

*Terraform*

*Resource:* 
- azurerm_key_vault 

*Arguments:* 
- public_network_access_enabled
- network_acls

[source,terraform]
----
resource "azurerm_key_vault" "example" {
  name                = "example-kv"
  resource_group_name = azurerm_resource_group.example.name
  location            = azurerm_resource_group.example.location

  # ... other configurations ...

+ public_network_access_enabled = false

  network_acls {
    #... configurations...
+   ip_rules = ["<valid_ip_range>"]
  }
}
----


---

## Azure storage account has a blob container with public access

**Prisma Cloud Policy ID:** 2f615abe-c3a8-4cbf-985c-6565eab33868

**Checkov ID:** CKV_AZURE_190

**Severity:** HIGH

**Subtype:** Build

**Frameworks:** Terraform, Terraform Plan

### Description



### Fix - Buildtime

*Terraform*

*Resource:* 
- azurerm_storage_account 

*Arguments:* 
- allow_nested_items_to_be_public

[source,terraform]
----
resource "azurerm_storage_account" "example" {
  name                     = "examplestoracc"
  resource_group_name      = azurerm_resource_group.example.name
  location                 = azurerm_resource_group.example.location
  account_tier             = "Standard"
  account_replication_type = "LRS"

  # ... other configurations ...

+ allow_nested_items_to_be_public = false

  # ... other configurations ...
}
----


---

## Azure Event Grid Topic Public Network Access

**Prisma Cloud Policy ID:** 60431b3d-838c-483e-a4f2-6d0f82d75516

**Checkov ID:** CKV_AZURE_193

**Severity:** MEDIUM

**Subtype:** Build

**Frameworks:** Terraform, Terraform Plan

### Description



### Fix - Buildtime

*Terraform*

*Resource:* 
- azurerm_eventgrid_topic 

*Arguments:* 
- public_network_access_enabled

[source,terraform]
----
resource "azurerm_eventgrid_topic" "example" {
  name                  = "example-topic"
  location              = azurerm_resource_group.example.location
  resource_group_name   = azurerm_resource_group.example.name

  # ... other configurations ...

+ public_network_access_enabled = false

  # ... other configurations ...
}
----



---

## Azure CDN Doesn't Disable HTTP Endpoint

**Prisma Cloud Policy ID:** 0e1e8786-06c7-4ff0-978d-a33593afcb6a

**Checkov ID:** CKV_AZURE_197

**Severity:** MEDIUM

**Subtype:** Build

**Frameworks:** Terraform, Terraform Plan

### Description



### Fix - Buildtime

*Terraform*

*Resource:* 
- azurerm_cdn_endpoint

*Arguments:* 
- is_http_allowed

[source,terraform]
----
resource "azurerm_cdn_endpoint" "example" {
  name                = "example-cdn-endpoint"
  # ... other configurations ...

+ is_http_allowed = false

  # ... other configurations ...
}
----



---

## Azure CDN Endpoint Custom domains is not configured with HTTPS

**Prisma Cloud Policy ID:** 45940bfa-ea53-4093-91a7-9bf18314fb48

**Checkov ID:** CKV_AZURE_198

**Severity:** MEDIUM

**Subtype:** Build, Run

**Frameworks:** Terraform, Terraform Plan

### Description



### Fix - Buildtime

*Terraform*

*Resource:* 
- azurerm_cdn_endpoint

*Arguments:* 
- is_https_allowed

[source,terraform]
----
resource "azurerm_cdn_endpoint" "example" {
  name                = "example-cdn-endpoint"
  # ... other configurations ...

+ is_https_allowed = true

  # ... other configurations ...
}
----



---

## Azure CDN Using Outdated TLS Encryption

**Prisma Cloud Policy ID:** fd1a43a0-8bad-4473-b1be-48c95e485ae8

**Checkov ID:** CKV_AZURE_200

**Severity:** MEDIUM

**Subtype:** Build

**Frameworks:** Terraform, Terraform Plan

### Description



### Fix - Buildtime

*Terraform*

*Resource:* 
- azurerm_cdn_endpoint_custom_domain

*Arguments:* 
- cdn_managed_https or user_managed_https

[source,terraform]
----
resource "azurerm_cdn_endpoint_custom_domain" "example" {
  name                = "example-cdn-custom-domain"
  # ... other configurations ...

  cdn_managed_https {
    # ... other configurations ...
+   tls_version = "TLS12"
    # ... other configurations ...
  }

  # or 

  user_managed_https {
    # ... other configurations ...
+   tls_version = "TLS12"
    # ... other configurations ...
  }

  # ... other configurations ...
}
----



---

## Azure Service Bus with Public Network Access Enabled

**Prisma Cloud Policy ID:** dad367d1-0ee6-4d86-ba97-fd8601928f45

**Checkov ID:** CKV_AZURE_204

**Severity:** MEDIUM

**Subtype:** Build

**Frameworks:** Terraform, Terraform Plan

### Description



### Fix - Buildtime

*Terraform*

*Resource:* 
- azurerm_servicebus_namespace

*Arguments:* 
- public_network_access_enabled

[source,terraform]
----
resource "azurerm_servicebus_namespace" "example" {
  name                = "example-namespace"
  # ... other configurations ...

+ public_network_access_enabled = false

  # ... other configurations ...
}
----


---

## Azure Service Bus Without Latest TLS Encryption

**Prisma Cloud Policy ID:** 69c44d04-cd9c-4444-991f-5142a212ce11

**Checkov ID:** CKV_AZURE_205

**Severity:** MEDIUM

**Subtype:** Build

**Frameworks:** Terraform, Terraform Plan

### Description



### Fix - Buildtime

*Terraform*

*Resource:* 
- azurerm_servicebus_namespace

*Arguments:* 
- minimum_tls_version

[source,terraform]
----
resource "azurerm_servicebus_namespace" "example" {
  name                = "example-namespace"
  # ... other configurations ...

+ minimum_tls_version = "1.2"

  # ... other configurations ...
}
----


---

## Azure Cognitive Search With Global IP Allowance

**Prisma Cloud Policy ID:** bdb43906-74d3-4545-98a2-843206319c47

**Checkov ID:** CKV_AZURE_210

**Severity:** MEDIUM

**Subtype:** Build

**Frameworks:** Terraform, Terraform Plan

### Description



### Fix - Buildtime

*Terraform*

*Resource:* 
- azurerm_search_service

*Arguments:* 
- allowed_ips

[source,terraform]
----
resource "azurerm_search_service" "example" {
  name                = "example-search-service"
  # ... other configurations ...

+ allowed_ips = [
+   "192.168.1.0/24",   # A specific trusted CIDR range.
+   # ... other allowed IPs ...
+ ]

  # ... other configurations ...
}
----


---

## Azure App Service Health Check Missing

**Prisma Cloud Policy ID:** 437b18b2-4818-4d7f-957d-cee49f109535

**Checkov ID:** CKV_AZURE_213

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform, Terraform Plan

### Description



### Fix - Buildtime

*Terraform*

*Resources:* 
- azurerm_app_service
- azurerm_linux_web_app
- azurerm_windows_web_app

*Arguments:* 
- site_config/[0]/health_check_path

[source,terraform]
----
resource "azurerm_app_service" "example" {
  name                = "example-app-service"
  # ... other configurations ...

  site_config {
+     health_check_path = "/health"   # Set a path that determines the health of the app.
     # ... other configurations ...
  }

  # ... other configurations ...
}
----

Ensure that the `/health` endpoint or any other endpoint you define responds with appropriate health status. This response will be used by Azure App Service to make routing decisions.


---

## Azure App Service web apps with public network access

**Prisma Cloud Policy ID:** 9974704e-9864-4c0f-b6b8-7781bbb91d7c

**Checkov ID:** CKV_AZURE_222

**Severity:** MEDIUM

**Subtype:** Build

**Frameworks:** Terraform, Terraform Plan

### Description

Azure Web Apps are a fully managed platform for building, deploying, and scaling web apps. They can be configured to allow public access over the internet or restricted access through Virtual Networks and VPNs. This policy checks whether public network access to Azure Web Apps is disabled.

### Fix - Buildtime

*Terraform*

*Resource:* 
- azurerm_linux_web_app 
- azurerm_windows_web_app

*Arguments:* 
- public_network_access_enabled

[source,terraform]
----
resource "azurerm_linux_web_app" "example" {
  name                = "example-app"
  resource_group_name = azurerm_resource_group.example.name
  location            = azurerm_resource_group.example.location

  # ... other configurations ...

+ public_network_access_enabled = false
}

resource "azurerm_windows_web_app" "example" {
  name                = "example-app"
  resource_group_name = azurerm_resource_group.example.name
  location            = azurerm_resource_group.example.location

  # ... other configurations ...

+ public_network_access_enabled = false
}
----


---

## Azure Function app configured with public network access

**Prisma Cloud Policy ID:** 1f120b65-1350-4f7c-aadb-e9d8b6a52910

**Checkov ID:** CKV_AZURE_221

**Severity:** MEDIUM

**Subtype:** Build

**Frameworks:** Terraform, Terraform Plan

### Description

Azure Functions is a serverless compute service that enables you to run event-driven code without having to explicitly provision or manage infrastructure. It's essential to restrict public access to such applications to mitigate potential risks. This policy ensures that the public network access to Azure Function Apps is disabled.

### Fix - Buildtime

*Terraform*

*Resources:* 
- azurerm_linux_function_app 
- azurerm_linux_function_app_slot 
- azurerm_windows_function_app 
- azurerm_windows_function_app_slot 

*Arguments:* 
- public_network_access_enabled

[source,terraform]
----
resource "azurerm_linux_function_app" "example" {
  name                = "example-app"
  resource_group_name = azurerm_resource_group.example.name
  location            = azurerm_resource_group.example.location

  # ... other configurations ...

+ public_network_access_enabled = false
}

resource "azurerm_windows_function_app" "example" {
  name                = "example-app"
  resource_group_name = azurerm_resource_group.example.name
  location            = azurerm_resource_group.example.location

  # ... other configurations ...

+ public_network_access_enabled = false
}
# ... Similar configurations for other supported resources ...
----


---

## Azure VM data disk is not encrypted with ADE/CMK

**Prisma Cloud Policy ID:** 564c3bcd-7b29-4e6a-9da9-e929876a9f1f

**Checkov ID:** CKV_AZURE_2

**Severity:** INFO

**Subtype:** Build

**Frameworks:** ARM,Terraform,Bicep,TerraformPlan

### Description

Azure encrypts data disks by default Server-Side Encryption (SSE) with platform-managed keys [SSE with PMK].
It is recommended to use either SSE with Azure Disk Encryption [SSE with PMK+ADE] or Customer Managed Key [SSE with CMK] which improves on platform-managed keys by giving you control of the encryption keys to meet your compliance needs.
Encryption does not impact the performance of managed disks and there is no additional cost for the encryption.
////

### Fix - Runtime


*Azure Portal To change the policy using the Azure Portal, follow these steps:* 



. Log in to the Azure Portal at https://portal.azure.com.

. Select the *Management* tab and verify that you have a *Diagnostics Storage Account*.
+
If you have no storage accounts, select *Create New*, give your new account a name, then select *OK*.

. When the VM deployment is complete, select *Go to resource*.

. On the left-hand sidebar, select *Disks*.
+
On the Disks screen, select *Encryption*.

. On the *Create key vault **screen, ensure that the **Resource Group* is the same as the one you used to create the VM.

. Name your key vault.

. On the *Access Policies* tab, check the *Azure Disk Encryption* for *volume encryption*.

. After the key vault has passed validation, select *Create*.
+
Leave the *Key* field blank, then click *Select*.

. At the top of the *Encryption* screen, click *Save*.
+
A popup will warn you that the VM will reboot.
+
Click *Yes*.


*CLI Command* 


Encrypt your VM with az vm encryption, providing your unique Key Vault name to the --disk-encryption-keyvault parameter.


[source,shell]
----
{
 "az vm encryption enable -g MyResourceGroup --name MyVM --disk-encryption-keyvault myKV

## You can verify that encryption is enabled on your VM with az vm show
az vm show --name MyVM -g MyResourceGroup

## You will see the following in the returned output:
"EncryptionOperation": "EnableEncryption"",
}
----
////
### Fix - Buildtime


*Terraform* 


* *Resource:* azurerm_managed_disk
* *Arguments:* encryption_settings - Is Encryption enabled on this Managed Disk?

Changing this forces a new resource to be created.
Add the encryption_settings block as show:


[source,text]
----
resource "azurerm_managed_disk" "example" {
  name                 = var.disk_name
  location             = var.location
  resource_group_name  = var.resource_group_name
  storage_account_type = var.storage_account_type
  create_option        = "Empty"
  disk_size_gb         = var.disk_size_gb
 + encryption_settings {
 +   enabled = true
 + }
  tags = var.common_tags
}
----


*ARM Templates* 


* *Resource:* encryptionOperation
* *Arguments:* EnableEncryption


[source,go]
----
{
  "$schema": "https://schema.management.azure.com/schemas/2019-04-01/deploymentTemplate.json#",
  "contentVersion": "1.0.0.0",
  "parameters": {
    "vmName": {
      "type": "string",
      "metadata": {
        "description": "Name of the virtual machine"
      }
    },
    "volumeType": {
      "type": "string",
      "defaultValue": "Data",
      "allowedValues": [
        "Data"
      ],
      "metadata": {
        "description": "Decryption is supported only on data drives for Linux VMs."
      }
    },
    "sequenceVersion": {
      "type": "string",
      "defaultValue": "1.0",
      "metadata": {
        "description": "Pass in an unique value like a GUID everytime the operation needs to be force run"
      }
    },
    "location": {
      "type": "string",
      "defaultValue": "[resourceGroup().location]",
      "metadata": {
        "description": "Location for all resources."
      }
    }
  },
  "variables": {
    "extensionName": "AzureDiskEncryptionForLinux",
    "extensionVersion": "0.1",
+   "encryptionOperation": "EnableEncryption",
  
  ...
----


---

## Azure Linux scale set does not use an SSH key

**Prisma Cloud Policy ID:** f948bf8a-0baf-40a1-8d76-8ac63c613243

**Checkov ID:** CKV_AZURE_49

**Severity:** HIGH

**Subtype:** Build

**Frameworks:** ARM,Terraform,Bicep,TerraformPlan

### Description

The default option for a Linux scale set uses basic authentication as an access credential for the secure shell network protocol.
Using SSH keys instead of common credentials (i.e. username and password) represents the best way to secure your Linux scale sets against malicious activities such as brute-force attacks, by providing a level of authorization that can only be fulfilled by privileged users who have ownership to the private key associated with the public key created on these sets.
An attacker may be able to get access to the linux scale set's public key, but without the associated private key, he/she will be unable to gain shell access to the server.

### Fix - Buildtime


*Terraform* 


* *Resource:* azurerm_linux_virtual_machine_scale_set 
* *Attribute:* disable_password_authentication


[source,go]
----
resource "azurerm_linux_virtual_machine_scale_set" "example" {
            ...
          ~ disable_password_authentication = true
        }
----


---

## Virtual Machine extensions are installed

**Prisma Cloud Policy ID:** 17e75f8f-fc17-4981-9580-9e9fce0aeee9

**Checkov ID:** CKV_AZURE_50

**Severity:** MEDIUM

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

Ensure that your Microsoft Azure virtual machines (VMs) do not have extensions installed in order to follow your organization's security and compliance requirements.
Azure virtual machine extensions are small cloud applications that provide post-deployment configuration and automation tasks for virtual machines.
These extensions run with administrative privileges and could potentially access any configuration file or piece of data on a virtual machine.

### Fix - Buildtime


*Terraform* 


* *Resource:* azurerm_virtual_machine, azurerm_linux_virtual_machine
* *Arguments:* allow_extension_operations


[source,go]
----
resource "azurerm_linux_virtual_machine" "example" {
    ...
 ~  allow_extension_operations=false
  }
----


---

## Azure App Service Web app authentication is off

**Prisma Cloud Policy ID:** 5e94790e-0d8b-4001-b97f-b5f7670a9236

**Checkov ID:** CKV_AZURE_13

**Severity:** LOW

**Subtype:** Build

**Frameworks:** ARM,Terraform,Bicep,TerraformPlan

### Description

Azure App Service Authentication is a feature that prevents anonymous HTTP requests from reaching the API app.
Users with tokens are authenticated before they reach the API app.
If an anonymous request is received from a browser, App Service redirects to a logon page.
To handle the logon process, select from a set of identity providers or implement a custom authentication mechanism.
Enabling App Service Authentication allows every incoming HTTP request to pass through it before being handled by the application code.
Authentication of users with specified providers are handled, for example, Azure Active Directory, Facebook, Google, Microsoft Account, and Twitter.
It also handles authentication of validation, storing and refreshing of tokens, managing the authenticated sessions, and injecting identity information into request headers.
////

### Fix - Runtime


* Azure Portal To change the policy using the Azure Portal, follow these steps:* 



. Log in to the Azure Portal at https://portal.azure.com.

. Navigate to * App Services*.

. Click each * App*.

. Navigate to the * Setting* section, click * Authentication / Authorization*.

. Set * App Service Authentication * to* * On*.

. Select additional parameters as per your requirements.

. Click * Save*.


* CLI Command* 


To set * App Service Authentication* for an existing app, use the following command:
----
az webapp auth update
--resource-group & lt;RESOURCE_GROUP_NAME>
--name & lt;APP_NAME>
--enabled true
----
////

### Fix - Buildtime


*Terraform* 


* *Resource:* azurerm_app_service
* *Arguments:* auth_settings:enabled


[source,go]
----
resource "azurerm_app_service" "example" {
        ...
+   auth_settings {
+       enabled          = true
    ...
    }
}
----


---

## Azure Microsoft Defender for Cloud security contact phone number is not set

**Prisma Cloud Policy ID:** e8799768-aeda-4d42-897a-29ede5798312

**Checkov ID:** CKV_AZURE_20

**Severity:** INFO

**Subtype:** Build

**Frameworks:** ARM,Terraform,Bicep,TerraformPlan

### Description

Microsoft reaches out to the designated security contact in case its security team finds that the organization's resources are compromised.
This ensures that the correct people are aware of any potential compromise and can mitigate the risk in a timely fashion.
We recommend you provide a security contact phone number, but before taking any action make sure that the information provided is valid because the communication is not digitally signed.
////

### Fix - Runtime


* Azure Portal To change the policy using the Azure Portal, follow these steps:* 



. Log in to the Azure Portal at https://portal.azure.com.

. Navigate to the * Security Center*.

. Click * Security Policy*.

. For the security policy subscription, click * Edit Settings*.

. Click * Email notifications*.

. Enter a valid security contact * Phone Number*.

. Click * Save*.


* CLI Command* 


To set a phone number for contact at time of a potential security breach, use the following command:
----
az account get-access-token
--query "{subscription:subscription,accessToken:accessToken}"
--out tsv | xargs -L1 bash -c 'curl -X PUT -H "Authorization: Bearer $1"
-H "Content-Type:application/json"
https://management.azure.com/subscriptions/$0/providers/Microsoft.Security/
securityContacts/default1?api-version=2017-08-01-preview -d@"* input.json*"'
----
Where _input.json_ contains the Request body json data, detailed below.
Replace _validEmailAddress_ with email ids csv for multiple.
Replace _phoneNumber_ with the valid phone number.


[source,go]
----
{
 "{
"id":
"/subscriptions/& lt;Your_Subscription_Id>/providers/Microsoft.Security/
securityContacts/default1",
"name": "default1",
"type": "Microsoft.Security/securityContacts",
"properties": {
"email": "& lt;validEmailAddress>",
"phone": "& lt;phone_number>",
"alertNotifications": "On",
"alertsToAdmins": "On"
}

}",
}
----
////

### Fix - Buildtime


*Terraform* 


* *Resource:* azurerm_security_center_contact
* *Arguments:* phone


[source,go]
----
resource "azurerm_security_center_contact" "example" {
    email = "contact@example.com"
    phone = "+1-555-555-5555"
}
----


---

## Azure Microsoft Defender for Cloud email notification for subscription owner is not set

**Prisma Cloud Policy ID:** fc914428-2c9a-4240-a3a7-769b85187278

**Checkov ID:** CKV_AZURE_22

**Severity:** INFO

**Subtype:** Build

**Frameworks:** ARM,Terraform,Bicep,TerraformPlan

### Description

Enabling security alert emails to subscription owners ensures that they receive security alert emails from Microsoft.
This ensures that they are aware of any potential security issues and can mitigate the risk identified in a timely fashion.
We recommend set security alert emails to be sent to subscription owners.
////

### Fix - Runtime


* Azure Portal To change the policy using the Azure Portal, follow these steps:* 



. Log in to the Azure Portal at https://portal.azure.com.

. Navigate to the * Security Center*.

. Click * Security Policy*.

. Navigate to * Security Policy Subscription*, click * Edit Settings*.

. Click * Email notifications*.

. Set * Send email also to subscription owners* to * On*.

. Click * Save*.


* CLI Command* 


To set * Send email also to subscription owners* to * On*, use the following command:
----
az account get-access-token --query
"{subscription:subscription,accessToken:accessToken}" --out tsv | xargs -L1
bash -c 'curl -X PUT -H "Authorization: Bearer $1" -H "Content-Type:
application/json"
https://management.azure.com/subscriptions/$0/providers/Microsoft.Security/se
curityContacts/default1?api-version=2017-08-01-preview -d@"input.json"'
----
Where * input.json* contains the Request body json data, detailed below.
Replace * validEmailAddress* with email ids csv for multiple.
Replace * phoneNumber* with a valid phone number.
----
{
"id":
"/subscriptions/& lt;Your_Subscription_Id>/providers/Microsoft.Security/securityC
ontacts/default1",
"name": "default1",
"type": "Microsoft.Security/securityContacts",
"properties": {
"email": "& lt;validEmailAddress>",
"phone": "& lt;phone_number>",
"alertNotifications": "On",
"alertsToAdmins": "On"
}
}
----
////

### Fix - Buildtime


*Terraform* 


* *Resource:* azurerm_security_center_contact
* *Arguments:* alerts_to_admins


[source,go]
----
resource "azurerm_security_center_contact" "example" {
    ...
+   alerts_to_admins    = true
}
----


---

## Azure SQL Server threat detection alerts are not enabled for all threat types

**Prisma Cloud Policy ID:** cb84d42b-5935-4c37-a769-b2ec6c4c7995

**Checkov ID:** CKV_AZURE_25

**Severity:** HIGH

**Subtype:** Build

**Frameworks:** ARM,Terraform,Bicep,TerraformPlan

### Description

Enabling all *Threat Detection Types* protects against SQL injection, database vulnerabilities, and any other anomalous activities.
We recommend you enable all types of threat detection on SQL servers.

////

### Fix - Runtime


* Azure Portal To change the policy using the Azure Portal, follow these steps:* 



. Log in to the Azure Portal at https://portal.azure.com.

. Navigate to * SQL servers*.

. For each server instance:  a) Click * Advanced Data Security*.
+
b) Navigate to * Threat Detection Settings* section.
+
c) Set * Threat Detection Types * to* * All*.


* CLI Command* 


To set each server's * ExcludedDetectionTypes* to * None*, use the following command:
----
Set-AzureRmSqlServerThreatDetectionPolicy
-ResourceGroupName & lt;resource group name>
-ServerName & lt;server name>
-ExcludedDetectionType "None"
----
////
### Fix - Buildtime


*ARM* 


* *Resource:* Microsoft.Sql/servers/databases


[source,json]
----
{
    "type": "Microsoft.Sql/servers/databases",
    "apiVersion": "2020-08-01-preview",
    "name": "[variables('dbName')]",
    "location": "[parameters('location')]",
    "sku": {
        "name": "[parameters('sku')]"
    },
    "kind": "v12.0,user",
    "properties": {
        "collation": "SQL_Latin1_General_CP1_CI_AS",
        "maxSizeBytes": "[mul(parameters('maxSizeMB'), 1048576)]",
        "catalogCollation": "SQL_Latin1_General_CP1_CI_AS",
        "zoneRedundant": false,
        "readScale": "Disabled",
        "storageAccountType": "GRS"
    },
    "resources": [
        {
            "type": "Microsoft.Sql/servers/databases/securityAlertPolicies",
            "apiVersion": "2014-04-01",
            "name": "[concat(variables('dbName'), '/current')]",
            "location": "[parameters('location')]",
            "dependsOn": [
                "[resourceId('Microsoft.Sql/servers/databases', parameters('serverName'), parameters('databaseName'))]"
            ],
            "properties": {
+               "state": "Enabled",
+               "disabledAlerts": "",
                "emailAddresses": "[variables('emailAddresses')[copyIndex()]]",
                "emailAccountAdmins": "Enabled"
            }
        }
    ]
}
----


*Terraform* 


* *Resource:* azurerm_mssql_server_security_alert_policy
* *Arguments:* disabled_alerts


[source,go]
----
resource "azurerm_mssql_server_security_alert_policy" "example" {
    ...
+   disabled_alerts = []
    }
----


---

## Azure SQL server send alerts to field value is not set

**Prisma Cloud Policy ID:** 447412e1-8112-465f-8c61-4ce16971c062

**Checkov ID:** CKV_AZURE_26

**Severity:** HIGH

**Subtype:** Build

**Frameworks:** ARM,Terraform,Bicep,TerraformPlan

### Description

Provide the email address where alerts will be sent when anomalous activities are detected on SQL servers.
Providing the email address to receive alerts ensures that any detection of anomalous activities is reported as soon as possible, enabling early mitigation of any potential risk detected.
We recommend you add an email address to the *Send Alerts to* field value for MSSQL servers.
////

### Fix - Runtime


* Azure Portal To change the policy using the Azure Portal, follow these steps:* 



. Log in to the Azure Portal at https://portal.azure.com.

. Navigate to * SQL servers*.

. For each server instance:   a) Click * Advanced Threat Protection*.
+
b) In * Send alerts to* enter email addresses as appropriate.


* CLI Command* 


To set each server's * Send alerts to*, use the following command:
----
Set-AzureRmSqlServerThreatDetectionPolicy
-ResourceGroupName & lt;resource group name>
-ServerName & lt;server name>
-NotificationRecipientsEmails "& lt;Recipient Email ID>"
----
////

### Fix - Buildtime




*ARM* 


* *Resource:* Microsoft.Sql/servers/databases


[source,json]
----
{
    "type": "Microsoft.Sql/servers/databases",
    "apiVersion": "2020-08-01-preview",
    "name": "[variables('dbName')]",
    "location": "[parameters('location')]",
    "sku": {
        "name": "[parameters('sku')]"
    },
    "kind": "v12.0,user",
    "properties": {
        "collation": "SQL_Latin1_General_CP1_CI_AS",
        "maxSizeBytes": "[mul(parameters('maxSizeMB'), 1048576)]",
        "catalogCollation": "SQL_Latin1_General_CP1_CI_AS",
        "zoneRedundant": false,
        "readScale": "Disabled",
        "storageAccountType": "GRS"
    },
    "resources": [
        {
            "type": "Microsoft.Sql/servers/databases/securityAlertPolicies",
            "apiVersion": "2014-04-01",
            "name": "[concat(variables('dbName'), '/current')]",
            "location": "[parameters('location')]",
            "dependsOn": [
                "[resourceId('Microsoft.Sql/servers/databases', parameters('serverName'), parameters('databaseName'))]"
            ],
            "properties": {
                "state": "Enabled",
                "disabledAlerts": "",
+               "emailAddresses": "[variables('emailAddresses')[copyIndex()]]",
                "emailAccountAdmins": "Enabled"
            }
        }
    ]
}
----


*Terraform* 


* *Resource:* azurerm_mssql_server_security_alert_policy
* *Arguments:* email_addresses


[source,go]
----
resource "azurerm_mssql_server_security_alert_policy" "example" {
    ...
+   email_addresses = ["example@gmail.com"]
}
----


---

## Azure SQL Databases with disabled Email service and co-administrators for Threat Detection

**Prisma Cloud Policy ID:** 561cd005-12dd-4bb4-b0c7-d6de31e76c69

**Checkov ID:** CKV_AZURE_27

**Severity:** INFO

**Subtype:** Build

**Frameworks:** ARM,Terraform,Bicep,TerraformPlan

### Description

Enable Email Service and Co-administrators to receive security alerts from the SQL server.
Providing the email address to receive alerts ensures that any detection of anomalous activities is reported as soon as possible, enabling early mitigation of any potential risk detected.
////

### Fix - Runtime


* Azure Portal To change the policy using the Azure Portal, follow these steps:* 



. Log in to the Azure Portal at https://portal.azure.com.

. Navigate to * SQL servers*.

. For each server instance:   a) Click * Advanced Data Security*.
+
b) Navigate to * Threat Detection Settings* section.
+
c) Enable * Email service and co-administrators*.


* CLI Command* 


To enable each server's * Email service and co-administrators* for MSSQL, use the following command:
----
Set-AzureRmSqlServerThreatDetectionPolicy
-ResourceGroupName & lt;resource group name>
-ServerName & lt;server name>
-EmailAdmins $True
----
////

### Fix - Buildtime


*ARM* 


* *Resource:* Microsoft.Sql/servers/databases


[source,json]
----
{
    "type": "Microsoft.Sql/servers/databases",
    "apiVersion": "2020-08-01-preview",
    "name": "[variables('dbName')]",
    "location": "[parameters('location')]",
    "sku": {
        "name": "[parameters('sku')]"
    },
    "kind": "v12.0,user",
    "properties": {
        "collation": "SQL_Latin1_General_CP1_CI_AS",
        "maxSizeBytes": "[mul(parameters('maxSizeMB'), 1048576)]",
        "catalogCollation": "SQL_Latin1_General_CP1_CI_AS",
        "zoneRedundant": false,
        "readScale": "Disabled",
        "storageAccountType": "GRS"
    },
    "resources": [
        {
            "type": "Microsoft.Sql/servers/databases/securityAlertPolicies",
            "apiVersion": "2014-04-01",
            "name": "[concat(variables('dbName'), '/current')]",
            "location": "[parameters('location')]",
            "dependsOn": [
                "[resourceId('Microsoft.Sql/servers/databases', parameters('serverName'), parameters('databaseName'))]"
            ],
            "properties": {
                "state": "Enabled",
                "disabledAlerts": "",
                "emailAddresses": "[variables('emailAddresses')[copyIndex()]]",
+               "emailAccountAdmins": "Enabled"
            }
        }
    ]
}
----


*Terraform* 


* *Resource:* azurerm_mssql_server_security_alert_policy
* *Arguments:* email_account_admins


[source,go]
----
resource "azurerm_mssql_server_security_alert_policy" "example" {
    ...
+   email_account_admins       = true
}
----


---

## App Service is not registered with an Azure Active Directory account

**Prisma Cloud Policy ID:** 8d57d7e0-d820-457b-a355-b9874e475191

**Checkov ID:** CKV_AZURE_16

**Severity:** MEDIUM

**Subtype:** Build

**Frameworks:** ARM,Terraform,Bicep,TerraformPlan

### Description

Managed service identity in *App Service* increases security by eliminating secrets from the app, for example, credentials in the connection strings.
*App Service* provides a highly-scalable, self-patching web hosting service in Azure.
It also provides a managed identity for apps, which is a turn-key solution for securing access to an Azure SQL Database and other Azure services.
We recommend you register the *App Service* with your Azure Active Directory account ensuring the app will connect securely to other Azure services without the need of usernames and passwords.
////

### Fix - Runtime


* Azure Portal To change the policy using the Azure Portal, follow these steps:* 



. Log in to the Azure Portal at https://portal.azure.com.

. Navigate to * App Services*.

. For each App, click the App.
+
a) Navigate to the * Setting* section.
+
b) Click * Identity*.
+
c) Set * Status* to * On*.


* CLI Command* 


To set the * Register with Azure Active Directory* feature for an existing app, use the following command:
----
az webapp identity assign
--resource-group & lt;RESOURCE_GROUP_NAME>
--name & lt;APP_NAME>
----
////

### Fix - Buildtime


*Terraform* 


* *Resource:* azurerm_app_service
* *Field:* identity


[source,go]
----
resource "azurerm_app_service" "example" {
    ...
+    identity {
+        type = "UserAssigned"
+        identity_ids = "12345"
    }
}
----


---

## Azure AKS cluster monitoring not enabled

**Prisma Cloud Policy ID:** be55c11a-981a-4f34-a2e7-81ce40d71aa5

**Checkov ID:** CKV_AZURE_4

**Severity:** INFO

**Subtype:** Build

**Frameworks:** ARM,Terraform,Bicep,TerraformPlan

### Description

The Azure Monitoring service collects and stores valuable telemetry reported by AKS.
This includes memory and processor metrics for controllers, nodes and containers logs, and logs from the individual containers.
This data is accessible through Azure Log Analytics for the AKS cluster and Azure Monitor instance.
We recommend storing memory and processor metrics from containers, nodes, and controllers.
This enables strong real-time and post-mortem analysis of unknown behaviors in AKS clusters.
////

### Fix - Runtime


* CLI Command* 


To enable Azure Monitor for an existing AKS cluster, use the following command:
----
az aks enable-addons
-a monitoring -n rg-weu-my-cluster -g rg-weu-my-cluster-group
--workspace-resource-id 4ab81b6f-c07d-d174-ef26-f4344bad14a
----
Use the default Log Analytics workspace:
----
az aks enable-addons
-a monitoring -n rg-weu-my-cluster -g rg-weu-my-cluster-group
----
This will take a few moments.
When complete, you can verify using the show command:
----
az aks show -n rg-weu-my-cluster -g rg-weu-my-cluster-group
----
This provides general AKS information, including the following portion for:


[source,shell]
----
{
 "addonProfiles
"addonProfiles": {
    "omsagent": {
      "config": {
        "logAnalyticsWorkspaceResourceID":
        "/subscriptions/GUID/resourcegroups/defaultresourcegroup-weu/providers
        /microsoft.operationalinsights/workspaces/defaultworkspace-GUID-weu"
      },

      "enabled": true
    }

  },
",
}
----
////
### Fix - Buildtime


*Terraform* 


* *Resource:* azurerm_kubernetes_cluster
* *Arguments:* log_analytics_workspace_id


[source,go]
----
resource "azurerm_resource_group" "example" {
  name     = "example-resources"
  location = "West Europe"
}

resource "azurerm_kubernetes_cluster" "example" {
  name                = "example-aks1"
  location            = azurerm_resource_group.example.location
  resource_group_name = azurerm_resource_group.example.name
  dns_prefix          = "exampleaks1"

  default_node_pool {
    name       = "default"
    node_count = 1
    vm_size    = "Standard_D2_v2"
  }

  addon_profile {
    oms_agent {
      enabled                    = true
      log_analytics_workspace_id = "workspaceResourceId"
    }
  }

  tags = {
    Environment = "Production"
  }
}

output "client_certificate" {
  value = azurerm_kubernetes_cluster.example.kube_config.0.client_certificate
}

output "kube_config" {
  value = azurerm_kubernetes_cluster.example.kube_config_raw
}
----


*ARM Template* 


* *Resource:* Microsoft.ContainerService/managedClusters
* *Arguments:* logAnalyticsWorkspaceResourceID


[source,text]
----
{
  "$schema": "https://schema.management.azure.com/schemas/2015-01-01/deploymentTemplate.json#",
  "contentVersion": "1.0.0.0",
  "parameters": {
    "aksResourceId": {
      "type": "string",
      "metadata": {
        "description": "AKS Cluster Resource ID"
      }
    },
    "aksResourceLocation": {
      "type": "string",
      "metadata": {
        "description": "Location of the AKS resource e.g. \"East US\""
      }
    },
    "aksResourceTagValues": {
      "type": "object",
      "metadata": {
        "description": "Existing all tags on AKS Cluster Resource"
      }
    },
    "workspaceResourceId": {
      "type": "string",
      "metadata": {
        "description": "Azure Monitor Log Analytics Resource ID"
      }
    }
  },
  "resources": [
    {
      "name": "[split(parameters('aksResourceId'),'/')[8]]",
      "type": "Microsoft.ContainerService/managedClusters",
      "location": "[parameters('aksResourceLocation')]",
      "tags": "[parameters('aksResourceTagValues')]",
      "apiVersion": "2018-03-31",
      "properties": {
        "mode": "Incremental",
        "id": "[parameters('aksResourceId')]",
        "addonProfiles": {
          "omsagent": {
            "enabled": true,
            "config": {
+             "logAnalyticsWorkspaceResourceID": "[parameters('workspaceResourceId')]"
            }
          }
        }
      }
    }
  ]
}
----


---

## Azure AKS enable role-based access control (RBAC) not enforced

**Prisma Cloud Policy ID:** 3b6626af-9601-4e99-ace5-7197cba0d37d

**Checkov ID:** CKV_AZURE_5

**Severity:** MEDIUM

**Subtype:** Build

**Frameworks:** ARM,Terraform,Bicep,TerraformPlan

### Description

AKS can be configured to use Azure Active Directory (AD) and Kubernetes Role-based Access Control (RBAC).
RBAC is designed to work on resources within your AKS clusters.
With RBAC, you can create a role definition that outlines the permissions to be applied.
A user or group is then assigned this role definition for a particular scope, which could be an individual resource, a resource group, or across the subscription.
We recommend you sign in to an AKS cluster using an Azure AD authentication token and configure Kubernetes RBAC.
This will limit access to cluster resources based a user's identity or group membership.

### Fix - Buildtime


*Terraform* 


*Resource*: azurerm_kubernetes_cluster *Argument*: role_based_access_control_enabled


[source,go]
----
resource "azurerm_kubernetes_cluster" "pike" {
...
+ role_based_access_control_enabled = true
...
}
----


---

## Azure AKS cluster configured with overly permissive API server access

**Prisma Cloud Policy ID:** 40bb8745-0b6c-4db4-8793-7b1d5bc9afa7

**Checkov ID:** CKV_AZURE_6

**Severity:** LOW

**Subtype:** Build

**Frameworks:** ARM,Terraform,Bicep,TerraformPlan

### Description

The AKS API server receives requests to perform actions in the cluster , for example, to create resources, and scale the number of nodes.
The API server provides a secure way to manage a cluster.
To enhance cluster security and minimize attacks, the API server should only be accessible from a limited set of IP address ranges.
These IP ranges allow defined IP address ranges to communicate with the API server.
A request made to the API server from an IP address that is not part of these authorized IP ranges is blocked.
////

### Fix - Runtime


* CLI Command* 


When you specify a CIDR range, start with the first IP address in the range.


[source,shell]
----
{
 "az aks create \\
    --resource-group myResourceGroup \\
    --name myAKSCluster \\
    --node-count 1 \\
    --vm-set-type VirtualMachineScaleSets \\
    --load-balancer-sku standard \\
    --api-server-authorized-ip-ranges 73.140.245.0/24 \\
    --generate-ssh-keys",
}
----

////
### Fix - Buildtime


*Terraform* 


* *Resource:* azurerm_kubernetes_cluster
* *Arguments:* api_server_authorized_ip_ranges (Optional)  The IP ranges to whitelist for incoming traffic to the masters.


[source,go]
----
resource "azurerm_resource_group" "example" {
  name     = "example-resources"
  location = "West Europe"
}

resource "azurerm_kubernetes_cluster" "example" {
  ...
+   api_server_authorized_ip_ranges = '192.168.0.0/16'
  ...
}

output "client_certificate" {
  value = azurerm_kubernetes_cluster.example.kube_config.0.client_certificate
}

output "kube_config" {
  value = azurerm_kubernetes_cluster.example.kube_config_raw
}
----


*ARM Templates* 


* *Resource:* Microsoft.ContainerService/managedClusters
* *Arguments:* apiServerAuthorizedIPRanges


[source,go]
----
{
  "name": "string",
  "type": "Microsoft.ContainerService/managedClusters",
  "apiVersion": "2019-06-01",
  "location": "string",
  "tags": {},
  "properties": {
    "kubernetesVersion": "string",
    "dnsPrefix": "string",
    "agentPoolProfiles": [
      {
        "count": "integer",
        "vmSize": "string",
        "osDiskSizeGB": "integer",
        "vnetSubnetID": "string",
        "maxPods": "integer",
        "osType": "string",
        "maxCount": "integer",
        "minCount": "integer",
        "enableAutoScaling": "boolean",
        "type": "string",
        "orchestratorVersion": "string",
        "availabilityZones": [
          "string"
        ],
        "enableNodePublicIP": "boolean",
        "scaleSetPriority": "string",
        "scaleSetEvictionPolicy": "string",
        "nodeTaints": [
          "string"
        ],
        "name": "string"
      }
    ],
    "linuxProfile": {
      "adminUsername": "string",
      "ssh": {
        "publicKeys": [
          {
            "keyData": "string"
          }
        ]
      }
    },
    "windowsProfile": {
      "adminUsername": "string",
      "adminPassword": "string"
    },
    "servicePrincipalProfile": {
      "clientId": "string",
      "secret": "string"
    },
    "addonProfiles": {},
    "nodeResourceGroup": "string",
    "enableRBAC": "boolean",
    "enablePodSecurityPolicy": "boolean",
    "networkProfile": {
      "networkPlugin": "string",
      "networkPolicy": "string",
      "podCidr": "string",
      "serviceCidr": "string",
      "dnsServiceIP": "string",
      "dockerBridgeCidr": "string",
      "loadBalancerSku": "string"
    },
    "aadProfile": {
      "clientAppID": "string",
      "serverAppID": "string",
      "serverAppSecret": "string",
      "tenantID": "string"
    },
 +  "apiServerAuthorizedIPRanges": [
      "string"
    ]
  },
  "identity": {
    "type": "string"
  },
  "resources": []
}
----

---

## Azure AKS cluster network policies are not enforced

**Prisma Cloud Policy ID:** 61623d0c-5208-48b2-b320-1d6eb284e61d

**Checkov ID:** CKV_AZURE_7

**Severity:** LOW

**Subtype:** Build

**Frameworks:** ARM,Terraform,Bicep,TerraformPlan

### Description

Network policy options in AKS include two ways to implement a network policy.
You can choose between Azure Network Policies or Calico Network Policies.
In both cases, the underlying controlling layer is based on Linux IPTables to enforce the specified policies.
Policies are translated into sets of allowed and disallowed IP pairs.
These pairs are then programmed as IPTable rules.
The principle of least privilege should be applied to how traffic can flow between pods in an AKS cluster.
We recommend you select a preferred network policy framework and enforce granular usage-based policies on the architecture and business logic of you applications.

### Fix - Buildtime


*Terraform* 


*Resource*: azurerm_kubernetes_cluster *Argument*: network_policy


[source,go]
----
resource "azurerm_kubernetes_cluster" "example" {
...
  network_profile {
+    network_policy="azure"
  }
...
}
----


---

## Kubernetes dashboard is not disabled

**Prisma Cloud Policy ID:** aac73615-2690-46ff-869f-c868e08ac128

**Checkov ID:** CKV_AZURE_8

**Severity:** LOW

**Subtype:** Build

**Frameworks:** ARM,Terraform,Bicep,TerraformPlan

### Description

The Terraform provider for Azure provides the capability to disable the Kubernetes dashboard on an AKS cluster.
This is achieved by providing the Kubernetes dashboard as an AKS add-on like the Azure Monitor for containers integration, AKS virtual nodes, or HTTP application routing.
The dashboard add-on is disabled by default for all new clusters created on Kubernetes 1.18 or greater.
In mid-2019 Tesla was hacked and their Kubernetes dashboard was open to the internet.
Hackers browsed around and found credentials, eventually managing to deploy pods running bitcoin mining software.
We recommend you disable the Kubernetes dashboard to prevent the need to manage its individual access interface, eliminating it as an attack vector.
////

### Fix - Runtime


* CLI Command* 


----
az aks disable-addons -g myRG -n myAKScluster -a kube-dashboard
----
////
### Fix - Buildtime


*Terraform* 


* *Resource:* azurerm_kubernetes_cluster
* *Arguments:* kube_dashboard (required): Is the Kubernetes Dashboard enabled?


[source,go]
----
{
 "...
  addon_profile {
    kube_dashboard {
      enabled = false
    }

  }
...",
}
----


*ARM Templates* 


* *Resource:* Microsoft.ContainerService/managedClusters
* *Arguments:* kubeDashboard


[source,go]
----
{
 "...
        "addonProfiles": {
          "kubeDashboard": {
            "enabled": false
          }

        },
...",
 
}
----


---

## Azure Network Watcher Network Security Group (NSG) flow logs retention is less than 90 days

**Prisma Cloud Policy ID:** 09fcb4f7-59f3-4101-a717-d4f5a5235067

**Checkov ID:** CKV_AZURE_12

**Severity:** LOW

**Subtype:** Build

**Frameworks:** ARM,Terraform,Bicep,TerraformPlan

### Description

Flow logs enable capturing information about IP traffic flowing in and out of network security groups.
Logs can be used to check for anomalies and give insight into suspected breaches.
We recommend your Network Security Group (NSG) Flow Log *Retention Period* is set to greater than or equal to 90 days.
////

### Fix - Runtime


* Azure Portal To change the policy using the Azure Portal, follow these steps:* 



. Log in to the Azure Portal at https://portal.azure.com.

. Navigate to * Network Watcher* >  * Logs* section.

. Select the * NSG flow logs* blade.

. For each Network Security Group in the list:  a) Set *  Status* to * On*.
+
b) Set * Retention (days)* to * greater than 90 days*.
+
c) In * Storage account* select your _storage account_.
+
d) Click * Save*.


* CLI Command* 


To enable the * NSG flow logs * and set the * Retention (days)*  to * greater than or equal to 90 days*, use the following command:
----
az network watcher flow-log configure
--nsg & lt;NameorID of the Network Security Group>
--enabled true
--resource-group & lt;resourceGroupName>
--retention 91
--storage-account & lt;NameorID of the storage account to save flow logs>
----
////
### Fix - Buildtime


*Terraform* 


* *Resource:* azurerm_network_watcher_flow_log
* *Arguments:* days


[source,go]
----
resource "azurerm_network_watcher_flow_log" "test" {
    ...
+   retention_policy {
+   enabled = true
+   days    = <90 or greater>
    }
}
----


---

## Azure SQL Server auditing policy is disabled

**Prisma Cloud Policy ID:** 8a97eb53-4a04-45d6-9f2d-af3b7eb8317b

**Checkov ID:** CKV_AZURE_23

**Severity:** LOW

**Subtype:** Build

**Frameworks:** ARM,Terraform,Bicep,TerraformPlan

### Description

The Azure platform allows a SQL server to be created as a service.
Auditing tracks database events and writes them to an audit log in the Azure storage account.
It also helps to maintain regulatory compliance, understand database activity, and gain insight into discrepancies and anomalies that could indicate business concerns or suspected security violations.
We recommend you enable auditing at the server level, ensuring all existing and newly created databases on the SQL server instance are audited.

NOTE: An auditing policy applied to a SQL database does not override an auditing policy or settings applied on the SQL server where the database is hosted.

////

### Fix - Runtime


* Azure Portal To change the policy using the Azure Portal, follow these steps:* 



. Log in to the Azure Portal at https://portal.azure.com.

. Navigate to * SQL servers*.

. For each server instance:  a) Click * Auditing*.
+
b) Set * Auditing* to * On*.


* CLI Command* 


To get the list of all SQL Servers, use the following command: `Get-AzureRmSqlServer`
To enable auditing for each Server, use the following command:
----
Set-AzureRmSqlServerAuditingPolicy
-ResourceGroupName & lt;resource group name>
-ServerName & lt;server name>
-AuditType & lt;audit type>
-StorageAccountName & lt;storage account name>
----
////

### Fix - Buildtime


*ARM* 


* *Resource:* Microsoft.Sql/servers/databases


[source,json]
----
{
  "type": "Microsoft.Sql/servers",
  "apiVersion": "2019-06-01-preview",
  "location": "[parameters('location')]",
  "name": "[parameters('sqlServerName')]",
  "identity": "[if(parameters('isStorageBehindVnet'), json('{\"type\":\"SystemAssigned\"}'), json('null'))]",
  "properties": {
    "administratorLogin": "[parameters('sqlAdministratorLogin')]",
    "administratorLoginPassword": "[parameters('sqlAdministratorLoginPassword')]",
    "version": "12.0"
  },
  "tags": {
    "displayName": "[parameters('sqlServerName')]"
  },
  "resources": [
    {
      "type": "auditingSettings",
      "apiVersion": "2019-06-01-preview",
      "name": "DefaultAuditingSettings",
      "dependsOn": [
        "[parameters('sqlServerName')]",
        "[parameters('storageAccountName')]",
        "[extensionResourceId(resourceId('Microsoft.Storage/storageAccounts', parameters('storageAccountName')), 'Microsoft.Authorization/roleAssignments/', variables('uniqueRoleGuid'))]"
      ],
      "properties": {
+       "state": "Enabled",
        "storageEndpoint": "[reference(resourceId('Microsoft.Storage/storageAccounts', parameters('storageAccountName')), '2019-06-01').PrimaryEndpoints.Blob]",
        "storageAccountAccessKey": "[if(parameters('isStorageBehindVnet'), json('null'), listKeys(resourceId('Microsoft.Storage/storageAccounts', parameters('storageAccountName')), '2019-06-01').keys[0].value)]",
        "storageAccountSubscriptionId": "[subscription().subscriptionId]",
        "isStorageSecondaryKeyInUse": false
      }
    }
  ]
}
----


*Terraform* 


* *Resource:* azurerm_sql_server, azurerm_mssql_server
* *Field:* extended_auditing_policy


[source,go]
----
resource "azurerm_sql_server" "example" {
        ...
 +   extended_auditing_policy {
       storage_endpoint           = azurerm_storage_account.example.primary_blob_endpoint
       storage_account_access_key = azurerm_storage_account.example.primary_access_key
       storage_account_access_key_is_secondary = true
       retention_in_days                       = 90
    }
}
----


---

## Azure SQL Server audit log retention is not greater than 90 days

**Prisma Cloud Policy ID:** 6b2bdb87-2865-4348-af5d-0b766186bc9d

**Checkov ID:** CKV_AZURE_24

**Severity:** HIGH

**Subtype:** Build

**Frameworks:** ARM,Terraform,Bicep,TerraformPlan

### Description

Audit Logs can be used to check for anomalies and give insight into suspected breaches or misuse of information and access.
We recommend you configure SQL server audit retention to be greater than 90 days.

////

### Fix - Runtime


* Azure Portal To change the policy using the Azure Portal, follow these steps:* 



. Log in to the Azure Portal at https://portal.azure.com.
+
2 Navigate to * SQL servers*.

. For each server instance:  a) Click * Auditing*.
+
b) Select * Storage Details*.
+
c) Set * Retention (days) * to * greater than 90 days*.
+
d) Click * OK*.
+
e) Click * Save*.


* CLI Command* 


To set the retention policy for more than or equal to 90 days, for each server, use the following command:
----
set-AzureRmSqlServerAuditing
-ResourceGroupName & lt;resource group name>
-ServerName & lt;server name>
-RetentionInDays & lt;Number of Days to retain the audit logs, should be 90days minimum>
----
////
### Fix - Buildtime


*Terraform* 


* *Resource:* azurerm_sql_server, azurerm_mssql_server
* *Arguments:* retention_in_days*


[source,go]
----
resource "azurerm_sql_server" "example" {
    ...
    extended_auditing_policy {
      storage_endpoint            = azurerm_storage_account.example.primary_blob_endpoint
      storage_account_access_key  = azurerm_storage_account.example.primary_access_key
      storage_account_access_key_is_secondary = true
 +       retention_in_days                       = <90 or greater>
    }
}
----


---

## Azure Virtual Machine (Linux) does not authenticate using SSH keys

**Prisma Cloud Policy ID:** 7f59ef1f-0cbe-48cf-8358-05013b6a8a95

**Checkov ID:** CKV_AZURE_1

**Severity:** LOW

**Subtype:** Build

**Frameworks:** ARM,Terraform,Bicep,TerraformPlan

### Description

SSH is an encrypted connection protocol that allows secure sign-ins over unsecured connections.
SSH is the default connection protocol for Linux VMs hosted in Azure.
Using secure shell (SSH) key pairs, it is possible to spin up a Linux virtual machine on Azure that defaults to using SSH keys for authentication, eliminating the need for passwords to sign in.
We recommend connecting to a VM using SSH keys.
Using basic authentication with SSH connections leaves VMs vulnerable to brute-force attacks or guessing of passwords.
////

### Fix - Runtime


* Azure Portal To change the policy using the Azure Portal, follow these steps:* 



. Log in to the Azure Portal at https://portal.azure.com.

. Enter * virtual machines* in the search bar.

. Under* Services*, select * Virtual machines*.

. Under * Administrator account*, select * SSH public key*.

. For * SSH public key source*, use the default * Generate new key pair*, then for * Key pair name* enter * myKey*.

. Under * Inbound port rules* > * Public inbound ports*, select * Allow selected ports*, then select * SSH (22)* and * HTTP (80)* from the drop-down.

. Leave the remaining defaults settings.
+
At the bottom of the page click * Review + create*.


* CLI Command* 


The --generate-ssh-keys parameter is used to automatically generate an SSH key, and put it in the default key location (~/.ssh).


[source,shell]
----
{
 "az vm create \\
  --resource-group myResourceGroup \\
  --name myVM \\
  --image UbuntuLTS \\
  --admin-username azureuser \\
  --generate-ssh-keys",
}
----
////

### Fix - Buildtime


*Terraform* 


* *Resource:* azurerm_linux_virtual_machine
* *Arguments:* admin_ssh_key


[source,go]
----
resource "azurerm_linux_virtual_machine" "example"
  ...

+  admin_ssh_key {
    username   = "adminuser"
    public_key = file("~/.ssh/id_rsa.pub")
  }
----

*ARM Template*


* *Resource:* Microsoft.Compute/virtualMachines
* *Arguments:* disablePasswordAuthentication


[source,go]
----
...
      "linuxConfiguration": {
+       "disablePasswordAuthentication": "true",
        "ssh": {
          "publicKeys": [
            {
              "path": "string",
              "keyData": "string"
            }
          ]
 ...
----


---

## Azure PostgreSQL database server with SSL connection disabled

**Prisma Cloud Policy ID:** bf4ad407-076c-40b9-a8fa-a0c80352a744

**Checkov ID:** CKV_AZURE_29

**Severity:** LOW

**Subtype:** Build

**Frameworks:** ARM, Terraform, Bicep, TerraformPlan

### Description

*SSL connectivity* provides a new layer of security by connecting a database server to client applications using a Secure Sockets Layer (SSL).
Enforcing SSL connections between a database server and client applications helps protect against _man-in-the-middle_ attacks.
This is achieved by encrypting the data stream between the server and application.
We recommend you set *Enforce SSL connection* to** Enable** on PostgreSQL Server databases.
////

### Fix - Runtime


* Azure Portal To change the policy using the Azure Portal, follow these steps:* 



. Log in to the Azure Portal at https://portal.azure.com.

. Navigate to * Azure Database* for * PostgreSQL server*.

. For each database:  a) Click * Connection security*.
+
b) Navigate to *SSL Settings **section.
+
c) To * Enforce SSL connection* click * ENABLED*.


* CLI Command* 


To set * Enforce SSL Connection* for  a* PostgreSQL Database**, use the following command:
----
az postgres server update
--resource-group & lt;resourceGroupName>
--name & lt;serverName>
--ssl-enforcement Enabled
----
////
### Fix - Buildtime


*Terraform* 


* *Resource:* azurerm_postgresql_server
* *Arguments:* ssl_enforcement_enabled


[source,go]
----
resource "azurerm_postgresql_server" "example" {
    ...
 +  ssl_enforcement_enabled             = true
}
----



---

## Azure PostgreSQL database server with log checkpoints parameter disabled

**Prisma Cloud Policy ID:** 703f7b61-be54-4b6f-be1d-bab81899ec87

**Checkov ID:** CKV_AZURE_30

**Severity:** INFO

**Subtype:** Build

**Frameworks:** ARM, Terraform, Bicep, TerraformPlan

### Description

Enabling *log_checkpoints* helps the PostgreSQL Database to log each checkpoint and generate query and error logs.
Access to transaction logs is not supported.
Query and error logs can be used to identify, troubleshoot, repair configuration errors, and address sub-optimal performance issues.
We recommend you set *log_checkpoints* to *On* for PostgreSQL Server Databases.
////

### Fix - Runtime


* Azure Portal To change the policy using the Azure Portal, follow these steps:* 



. Log in to the Azure Portal at https://portal.azure.com.

. Navigate to Azure Database for PostgreSQL server.

. For each database:  a) Click * Server* parameters.
+
b) Navigate to * log_checkpoints*.
+
c) Click * On*.
+
d) Click * Save*.


* CLI Command* 


To update the * log_checkpoints* configuration, use the following command:
----
az postgres server configuration set
--resource-group & lt;resourceGroupName>
--server-name & lt;serverName>
--name log_checkpoints
--value on
----
////
### Fix - Buildtime


*Terraform* 


* *Resource:* azurerm_postgresql_configuration
* *Arguments:* name + value


[source,go]
----
- resource "azurerm_postgresql_configuration" "example" {
-    name                = "log_checkpoints"
-    resource_group_name = data.azurerm_resource_group.example.name
-    server_name         = azurerm_postgresql_server.example.name
-    value               = "off"
}
----



---

## Azure PostgreSQL database server with log connections parameter disabled

**Prisma Cloud Policy ID:** 8673dba3-9bf5-4691-826e-b5fc7be70dad

**Checkov ID:** CKV_AZURE_31

**Severity:** INFO

**Subtype:** Build

**Frameworks:** ARM, Terraform, Bicep, TerraformPlan

### Description

Enabling *log_connections* allows a PostgreSQL Database to log attempted connections to the server in addition to logging the successful completion of client authentication.
Log data can be used to identify, troubleshoot, repair configuration errors, and identify sub-optimal performance issues.
We recommend you set *log_connections* to *On* for PostgreSQL Server Databases.
////

### Fix - Runtime


* Azure Portal To change the policy using the Azure Portal, follow these steps:* 



. Log in to the Azure Portal at https://portal.azure.com.

. Navigate to * Azure Database* for * PostgreSQL server*.

. For each database:  a) Click * Server* parameters.
+
b) Navigate to * log_connections*.
+
c) Click * On*.
+
d) Click * Save*.


* CLI Command* 


To update the * log_connections* configuration, use the following command:
----
az postgres server configuration set
--resource-group & lt;resourceGroupName>
--server-name & lt;serverName>
--name log_connections
--value on
----
////
### Fix - Buildtime


*Terraform* 


* *Resource:* azurerm_postgresql_configuration
* *Arguments:* name + value


[source,go]
----
- resource "azurerm_postgresql_configuration" "example" {
-    name                = "log_connections"
-    resource_group_name = data.azurerm_resource_group.example.name
-    server_name         = azurerm_postgresql_server.example.name
-    value               = "off"
}
----


---

## Azure PostgreSQL database server with connection throttling parameter is disabled

**Prisma Cloud Policy ID:** 43d57e9b-6080-4608-bbe3-e31611b5d240

**Checkov ID:** CKV_AZURE_32

**Severity:** INFO

**Subtype:** Build

**Frameworks:** ARM, Terraform, Bicep, TerraformPlan

### Description

Enabling *connection_throttling* allows the PostgreSQL Database to set the verbosity of logged messages.
It generates query and error logs with respect to concurrent connections that could lead to a successful Denial of Service (DoS) attack by exhausting connection resources.
A system can also fail or be degraded by an overload of legitimate users.
Query and error logs can be used to identify, troubleshoot, repair configuration errors, and address sub-optimal performance issues.
We recommend you set *connection_throttling* to *On* for PostgreSQL Server Databases.
////

### Fix - Runtime


* Azure Portal To change the policy using the Azure Portal, follow these steps:* 



. Log in to the Azure Portal at https://portal.azure.com.

. Navigate to * Azure Database* for * PostgreSQL server*.

. For each database:  a) Click * Server* parameters.
+
b) Navigate to * connection_throttling*.
+
c) Click * On*.
+
d) Click * Save*.


* CLI Command* 


To update the * connection_throttling configuration*, use the following command:
----
az postgres server configuration set
--resource-group & lt;resourceGroupName>
--server-name & lt;serverName>
--name connection_throttling
--value on
----
////

### Fix - Buildtime


*Terraform* 


* *Resource:* azurerm_postgresql_configuration
* *Arguments:* name + value


[source,go]
----
- resource "azurerm_postgresql_configuration" "example" {
-    name                = "connection_throttling"
-    resource_group_name = data.azurerm_resource_group.example.name
-    server_name         = azurerm_postgresql_server.example.name
-    value               = "off"
}
----


---

## Azure MariaDB database server with SSL connection disabled

**Prisma Cloud Policy ID:** 57d0cd4e-e3ce-4ef2-83ec-97f6b5ac24b3

**Checkov ID:** CKV_AZURE_47

**Severity:** LOW

**Subtype:** Build

**Frameworks:** ARM, Terraform, Bicep, TerraformPlan

### Description

Azure Database for MariaDB supports connecting your Azure Database for MariaDB server to client applications using Secure Sockets Layer (SSL).
Enforcing SSL connections between your database server and your client applications helps protect against 'man in the middle' attacks by encrypting the data stream between the server and your application.
This configuration enforces that SSL is always enabled for accessing your database server.

### Fix - Buildtime


*Terraform* 


* *Resource:* azurerm_mariadb_server
* *Arguments:* ssl_enforcement_enabled


[source,go]
----
resource "azurerm_mariadb_server" "example" {
  ...
+  ssl_enforcement_enabled = true
}
----



---

## Azure RDP Internet access is not restricted

**Prisma Cloud Policy ID:** c5b550a1-6a53-4033-a0a3-95fe4e45349e

**Checkov ID:** CKV_AZURE_9

**Severity:** HIGH

**Subtype:** Build

**Frameworks:** ARM, Terraform, Bicep, TerraformPlan

### Description

A potential security problem using RDP over the Internet is that attackers can use various brute force techniques to gain access to Azure Virtual Machines.
Once the attackers gain access, they can use a virtual machine as a launch point for compromising other machines on the Azure Virtual Network.
The attackers could also access and attack networked devices outside of Azure.
We recommend you disable RDP access over the internet to Network Security Groups.
////

### Fix - Runtime


* Azure Portal To change the policy using the Azure Portal, follow these steps:* 



. Log in to the Azure Portal at https://portal.azure.com.

. For each VM, open the * Networking* blade.

. Verify that the* INBOUND PORT RULES** does not have a rule for RDP.
+
For example:
+
* Port = 3389
+
* Protocol = TCP
+
* Source = Any OR Internet


* CLI Command* 


To list Network Security Groups with the corresponding non-default Security rules, use the following command: `az network nsg list --query [*].[name,securityRules]`
Ensure that the NSGs do not have any of the following security rules:
* "access" : "Allow"
* "destinationPortRange" : "3389" or "*" or "[port range containing 3389]"
* "direction" : "Inbound"
* "protocol" : "TCP"
* "sourceAddressPrefix" : "*" or "0.0.0.0" or "+++
& lt;nw>
+++
/0" or "/0" or "internet" or "any"+++
& lt;/nw>+++
////

### Fix - Buildtime


*Terraform* 


* *Resource:* azurerm_network_security_rule
* *Arguments:* access + protocol + destination_port_range + source_address_prefix


[source,go]
----
resource "azurerm_network_security_rule" "example" {
     ...
-    access                      = "Allow"
-    protocol                    = "TCP"
-    destination_port_range      = ["3389" / <port range including 3389>]]
-    source_address_prefix       = "*" / "0.0.0.0" / "<nw>/0" / "/0" / "internet" / "any"
     ...
}
----


---

## Azure Network Security Group allows all traffic on SSH port 22

**Prisma Cloud Policy ID:** 062a3a24-122c-4335-8883-9991039e1776

**Checkov ID:** CKV_AZURE_10

**Severity:** INFO

**Subtype:** Build, Run

**Frameworks:** ARM, Terraform, Bicep, TerraformPlan

### Description

A potential security problem using SSH over the Internet is that attackers can use various brute force techniques to gain access to Azure Virtual Machines.
Once the attackers gain access, they can use a virtual machine as a launch point for compromising other machines on the Azure Virtual Network.
The attackers could also access and attack networked devices outside of Azure.
We recommend you disable SSH access over the internet to Network Security Groups.

### Fix - Buildtime


*Terraform* 


* *Resource:* azurerm_network_security_rule
* *Arguments:* access + protocol + destination_port_range + source_address_prefix


[source,go]
----
resource "azurerm_network_security_rule" "example" {
-    access                      = "Allow"
-    protocol                    = "TCP"
-    destination_port_range      = ["22" / <port range including 22>]]
-    source_address_prefix       = "*" / "0.0.0.0" / "<nw>/0" / "/0" / "internet" / "any"
}
----


---

## Azure SQL Servers Firewall rule allow ingress access from 0.0.0.0/0

**Prisma Cloud Policy ID:** 427c5e57-07d6-4dc6-8142-848a2472e963

**Checkov ID:** CKV_AZURE_11

**Severity:** HIGH

**Subtype:** Build

**Frameworks:** ARM, Terraform, Bicep, TerraformPlan

### Description

SQL Server includes a firewall to block access to unauthorized connections.
More granular IP addresses can be defined by referencing the range of addresses available from specific datacenters.
The SQL server default Firewall exists with StartIp of 0.0.0.0 and EndIP of 0.0.0.0, allowing access to all Azure services.
A custom rule can be set with StartIp of 0.0.0.0 and EndIP of 255.255.255.255, allowing access from *any* IP over the Internet.
To reduce the potential attack surface for a SQL server, firewall rules should be defined with more granular IP addresses.
This is achieved by referencing the range of addresses available from specific datacenters.
We recommend SQL Databases do not allow ingress from 0.0.0.0/0, that is, any IP.
////

### Fix - Runtime


* Azure Portal To change the policy using the Azure Portal, follow these steps:* 



. Log in to the Azure Portal at https://portal.azure.com.

. Navigate to * SQL servers*.

. For each SQL server:  a) Click * Firewall / Virtual Networks*.
+
b) Set * Allow access to Azure services* to * OFF*.
+
c) Set firewall rules to limit access to authorized connections.


* CLI Command* 


To disable default Firewall rule * Allow access to Azure services*, use the following commands: `Remove-AzureRmSqlServerFirewallRule -FirewallRuleName `
----
"AllowAllWindowsAzureIps"
-ResourceGroupName & lt;resource group name>
-ServerName & lt;server name>
----
To remove a custom Firewall rule, use the following command:
----
Remove-AzureRmSqlServerFirewallRule
-FirewallRuleName "& lt;firewallRuleName>"
-ResourceGroupName & lt;resource group name>
-ServerName & lt;server name>
----
To set the appropriate firewall rules, use the following command:
----
Set-AzureRmSqlServerFirewallRule
-ResourceGroupName & lt;resource group name>
-ServerName & lt;server name>
-FirewallRuleName "& lt;Fw rule Name>"
-StartIpAddress "& lt;IP Address other than 0.0.0.0>"
-EndIpAddress "& lt;IP Address other than0.0.0.0 or 255.255.255.255>"
----
////
### Fix - Buildtime


*Terraform* 


* *Resource:*  azurerm_mariadb_firewall_rule azurerm_sql_firewall_rule azurerm_postgresql_firewall_rule azurerm_mysql_firewall_rule
* *Arguments:* start_ip_address


[source,go]
----
resource "azurerm_mysql_firewall_rule" "example" {
    ...
-   start_ip_address    = "0.0.0.0"
-   end_ip_address      = "255.255.255.255"
}
----


---

## Azure App Service Web app doesn't redirect HTTP to HTTPS

**Prisma Cloud Policy ID:** 7cc2b77b-ad71-4a84-8cab-66b2b04eea5f

**Checkov ID:** CKV_AZURE_14

**Severity:** MEDIUM

**Subtype:** Build

**Frameworks:** ARM, Terraform, Bicep, TerraformPlan

### Description

Azure Web Apps by default allows sites to run under both HTTP and HTTPS, and can be accessed by anyone using non-secure HTTP links.
Non-secure HTTP requests can be restricted and all HTTP requests redirected to the secure HTTPS port.
We recommend you enforce HTTPS-only traffic to increase security.
This will redirect all non-secure HTTP requests to HTTPS ports.
HTTPS uses the SSL/TLS protocol to provide a secure connection, which is both encrypted and authenticated.
////

### Fix - Runtime


* Azure Portal To change the policy using the Azure Portal, follow these steps:* 



. Log in to the Azure Portal at https://portal.azure.com.

. Navigate to * App Services*.

. For each App, click App.
+
a) Navigate to the * Setting* section.
+
b) Click * SSL settings*.
+
c) Navigate to the * Protocol Settings* section.
+
d) Set * HTTPS Only* to * On*.


* CLI Command* 


To set HTTPS-only traffic for an existing app, use the following command:
----
az webapp update
--resource-group & lt;RESOURCE_GROUP_NAME>
--name & lt;APP_NAME>
--set httpsOnly=false
----
////
### Fix - Buildtime


*Terraform* 


*Resource*: azurerm_app_service *Argument*: https_only


[source,go]
----
resource "azurerm_app_service" "example" {
    ...
+   https_only          = true
}
----

---

## Azure App Service Web app doesn't use latest TLS version

**Prisma Cloud Policy ID:** 74e43b65-16bf-42a5-8d10-a0f245716cde

**Checkov ID:** CKV_AZURE_15

**Severity:** LOW

**Subtype:** Build

**Frameworks:** ARM, Terraform, Bicep, TerraformPlan

### Description

The Transport Layer Security (TLS) protocol secures transmission of data over the internet using standard encryption technology.
Encryption should be set with the latest version of TLS.
App service allows TLS 1.2 by default, which is the recommended TLS level by industry standards, for example, PCI DSS.
App service currently allows the web app to set TLS versions 1.0, 1.1 and 1.2.
For secure web app connections it is highly recommended to only use the latest TLS 1.2 version.
////

### Fix - Runtime


* Azure Portal To change the policy using the Azure Portal, follow these steps:* 



. Log in to the Azure Portal at https://portal.azure.com.

. Navigate to * App Services*.

. For each Web App, click _App_.
+
a) Navigate to *Setting **section.
+
b) Click * SSL Settings*.
+
c)  Navigate to *Protocol Settings **section.
+
d) Set * Minimum TLS Version* to * 1.2*.


* CLI Command* 


To set TLS Version for an existing app, use the following command:
----
az webapp config set
--resource-group & lt;RESOURCE_GROUP_NAME>
--name & lt;APP_NAME>
--min-tls-version 1.2
----
////
### Fix - Buildtime


*Terraform* 


* *Resource:* azurerm_app_service
* *Arguments:* min_tls_version


[source,go]
----
resource "azurerm_app_service" "example" {
    ...
-   min_tls_version = <version>
    }
}
----



---

## Azure App Service Web app client certificate is disabled

**Prisma Cloud Policy ID:** b1eec428-ad10-4206-a40e-916dbb0a76bd

**Checkov ID:** CKV_AZURE_17

**Severity:** INFO

**Subtype:** Build

**Frameworks:** ARM, Terraform, Bicep, TerraformPlan

### Description

Client certificates allow the Web App to require a certificate for incoming requests.
Only clients that have a valid certificate will be able to reach the app.
The TLS mutual authentication technique in enterprise environments ensures the authenticity of clients to the server.
If incoming client certificates are enabled only an authenticated client with valid certificates can access the app.
////

### Fix - Runtime


* Azure Portal To change the policy using the Azure Portal, follow these steps:* 



. Log in to the Azure Portal at https://portal.azure.com.

. Navigate to * App Services*.

. For each Web App, click* App*.
+
a) Navigate to *Setting **section.
+
b) Click * SSL Settings*.
+
c)  Navigate to *Protocol Settings **section.
+
d) Set * Incoming client certificates* to * On*.


* CLI Command* 


To set Incoming client certificates value for an existing app, use the following command:
----
az webapp update
--resource-group & lt;RESOURCE_GROUP_NAME>
--name & lt;APP_NAME>
--set clientCertEnabled=true
----
////
### Fix - Buildtime


*Terraform* 


* *Resource:* azurerm_app_service
* *Arguments:* client_cert_enabled


[source,go]
----
resource "azurerm_app_service" "example" {
    ...
+   client_cert_enabled          = true
}
----



---

## Azure App Service Web app doesn't use HTTP 2.0

**Prisma Cloud Policy ID:** 4f5c4a28-c3df-4bee-a980-621c794548ed

**Checkov ID:** CKV_AZURE_18

**Severity:** INFO

**Subtype:** Build

**Frameworks:** ARM, Terraform, Bicep, TerraformPlan

### Description

Periodically, new versions of HTTP are released to address security flaws and include additional functionality.
HTTP 2.0 has additional performance improvements on the head-of-line blocking problem of the older HTTP version, header compression, and prioritization of requests.
HTTP 2.0 no longer supports HTTP 1.1's chunked transfer encoding mechanism, as it provides its own more efficient mechanisms for data streaming.
We recommend you use the latest HTTP version for web apps and take advantage of any security fixes and new functionalities featured.
With each software installation you can determine if a given update meets your organization's requirements.
Organizations should verify the compatibility and support provided for any additional software, assessing the current version against the update revision being considered.
////

### Fix - Runtime


* Azure Portal To change the policy using the Azure Portal, follow these steps:* 



. Log in to the Azure Portal at https://portal.azure.com.

. Navigate to * App Services*.

. For each Web App, click* App*.
+
a) Navigate to *Setting **section.
+
b) Click * Application Settings*.
+
c)  Navigate to *General Settings **section.
+
d) Set * HTTP version* to * 2.0*.
+
NOTE: Most modern browsers support the HTTP 2.0 protocol over TLS only, with non-encrypted traffic using HTTP 1.1. To ensure that client browsers connect to your app with HTTP/2, either by an App Service Certificate for your app's custom domain or by binding a third party certificate.



* CLI Command* 


To set HTTP 2.0 version for an existing app, use the following command:
----
az webapp config set
--resource-group & lt;RESOURCE_GROUP_NAME>
--name & lt;APP_NAME>
--http20-enabled true
----
////
### Fix - Buildtime


*Terraform* 


* *Resource:* azurerm_app_service
* *Arguments:* http2_enabled


[source,go]
----
resource "azurerm_app_service" "example" {
    ...

+    site_config {
+        http2_enabled = true
    }
}
----



---

## Azure MySQL Database Server SSL connection is disabled

**Prisma Cloud Policy ID:** cc96a6d0-3251-4bf9-aaa4-349c34810721

**Checkov ID:** CKV_AZURE_28

**Severity:** LOW

**Subtype:** Build

**Frameworks:** ARM, Terraform, Bicep, TerraformPlan

### Description

SSL connectivity provides a new layer of security by connecting a database server to client applications using Secure Sockets Layer (SSL).
Enforcing SSL connections between a database server and client applications helps protect against _man-in-the-middle_ attacks.
This is achieved by encrypting the data stream between the server and application.
We recommend you set *Enforce SSL connection* to *Enable* on MYSQL Server databases.
////

### Fix - Runtime


* Azure Portal To change the policy using the Azure Portal, follow these steps:* 



. Log in to the Azure Portal at https://portal.azure.com.

. Navigate to * Azure Database* for * MySQL server*.

. For each database:  a) Click * Connection security*.
+
b) Navigate to *SSL Settings **section.
+
c) To * Enforce SSL connection* click * ENABLED*.


* CLI Command* 


To set MYSQL Databases to Enforce SSL connection, use the following command:
----
az mysql server update
--resource-group & lt;resourceGroupName>
--name & lt;serverName>
--ssl-enforcement Enabled
----
////
### Fix - Buildtime


*Terraform* 


* *Resource:* azurerm_mysql_server
* *Arguments:* ssl_enforcement_enabled


[source,go]
----
resource "azurerm_mysql_server" "example" {
    ...
 +  ssl_enforcement_enabled             = true
}
----



---

## MariaDB servers do not have public network access enabled set to False

**Prisma Cloud Policy ID:** c9a786ca-5dc6-4a66-a303-3f9c0a863b52

**Checkov ID:** CKV_AZURE_48

**Severity:** HIGH

**Subtype:** Build

**Frameworks:** Terraform, TerraformPlan

### Description

It is generally a good security practice to ensure that your MariaDB servers do not have public network access enabled, as this means that they are only accessible from within your private network.
This can help to protect your database servers from unauthorized access, as external parties will not be able to connect to them over the internet.
It is especially important to ensure that public network access is disabled if your MariaDB servers contain sensitive or confidential data.

### Fix - Buildtime


*Terraform* 


* *Resource:* azurerm_mariadb_server
* *Arguments:* public_network_access_enabled is set to False.


[source,go]
----
resource "azurerm_mariadb_server" "example" {
   ...
+  public_network_access_enabled = false

}
----



---

## Secrets are exposed in Azure VM customData

**Prisma Cloud Policy ID:** b006d03f-1272-4de1-ba20-106ef7c09109

**Checkov ID:** CKV_AZURE_45

**Severity:** HIGH

**Subtype:** Build

**Frameworks:** Terraform, TerraformPlan

### Description

The Azure VM metadata field *customData* allows custom code to run right after the VM is launched.
It contains code exposed to any entity which has the most basic access to the VM, including read-only of configurations.
The code is not encrypted.
We recommend you use Azure Key Vault to access secrets from the VM.
Removing secrets from unencrypted places which can be easily accessed reduces the risk of passwords, private keys and more from being exposed to third parties.
////

### Fix - Runtime
A Runtime Remediation is not applicable in this case because custom data cannot be modified on an existing VM.
A new VM must be created with different custom data.
////
### Fix - Buildtime


*Terraform* 


Remove the following attribute from the Terraform resource.


[source,go]
----
resource "azurerm_virtual_machine" "main" {
  name                  = "${var.prefix}-vm"
  ...
  os_profile {
    ...
-   custom_data = "MY_SECRET_VALUE"
  }
  ...
}
----


---

## Azure Storage Account using insecure TLS version

**Prisma Cloud Policy ID:** 91389569-c060-44e0-9aef-f13dba594f3c

**Checkov ID:** CKV_AZURE_44

**Severity:** LOW

**Subtype:** Build,

**Frameworks:** Terraform, TerraformPlan

### Description

Communication between a client application and an Azure Storage account is encrypted using Transport Layer Security (TLS).
TLS is a standard cryptographic protocol that ensures privacy and data integrity between clients and services over the Internet.
Azure Storage currently supports three versions of the TLS protocol: 1.0, 1.1, and 1.2.
Azure Storage uses TLS 1.2 on public HTTPS endpoints, but TLS 1.0 and TLS 1.1 are still supported for backward compatibility.
To follow security best practices and the latest PCI compliance standards, Microsoft recommends enabling the latest version of TLS protocol (TLS 1.2) for all your Microsoft Azure App Service web applications.
PCI DSS information security standard requires that all websites accepting credit card payments uses TLS 1.2 after June 30, 2018.
////

### Fix - Runtime


* Azure Portal To change the policy using the Azure Portal, follow these steps:* 



. Log in to the Azure Portal at https://portal.azure.com.

. Navigate to your * storage account*.

. Select * Configuration*.

. Under * Minimum TLS version*, use the drop-down to select the minimum version of TLS required to access data in this storage account, as shown in the following image.


* CLI Command* 


The minimumTlsVersion property is not set by default when you create a storage account with Azure CLI.
This property does not return a value until you explicitly set it.
The storage account permits requests sent with TLS version 1.0 or greater if the property value is null.


[source,shell]
----
{
 "az storage account create \\
    --name & lt;storage-account> \\
    --resource-group & lt;resource-group> \\
    --kind StorageV2 \\
    --location & lt;location> \\
    --min-tls-version TLS1_1

az storage account show \\
    --name & lt;storage-account> \\
    --resource-group & lt;resource-group> \\
    --query minimumTlsVersion \\
    --output tsv

az storage account update \\
    --name & lt;storage-account> \\
    --resource-group & lt;resource-group> \\
    --min-tls-version TLS1_2

az storage account show \\
    --name & lt;storage-account> \\
    --resource-group & lt;resource-group> \\
    --query minimumTlsVersion \\
    --output tsv",
}
----
----
////
### Fix - Buildtime


*Terraform* 


* *Resource:* azurerm_storage_account
* *Attribute:* min_tls_version (Optional)  The minimum supported TLS version for the storage account.

Possible values are TLS1_0, TLS1_1, and TLS1_2.
Defaults to TLS1_0 for new storage accounts.
Use TLS1_2.


[source,go]
----
resource "azurerm_storage_account" "test" {
  ...
+  min_tls_version      = "TLS1_2"
  ...
}
----


*ARM Template* 


* *Resource:* Microsoft.Storage/storageAccounts
* *Arguments:* minimumTlsVersion To configure the minimum TLS version for a storage account with a template, create a template with the MinimumTLSVersion property set to TLS1_0, TLS1_1, or TLS1_2.


[source,go]
----
{
    "$schema": "https://schema.management.azure.com/schemas/2015-01-01/deploymentTemplate.json#",
    "contentVersion": "1.0.0.0",
    "parameters": {},
    "variables": {
        "storageAccountName": "[concat(uniqueString(subscription().subscriptionId), 'tls')]"
    },
    "resources": [
        {
        "name": "[variables('storageAccountName')]",
        "type": "Microsoft.Storage/storageAccounts",
        "apiVersion": "2019-06-01",
        "location": "<location>",
        "properties": {
            "minimumTlsVersion": "TLS1_2"
        },
        "dependsOn": [],
        "sku": {
          "name": "Standard_GRS"
        },
        "kind": "StorageV2",
        "tags": {}
        }
    ]
}
----


---

## Azure Cosmos DB key based authentication is enabled

**Prisma Cloud Policy ID:** 8fc7b6c0-d6c2-4f29-ad98-d837e7a74ec7

**Checkov ID:** CKV_AZURE_132

**Severity:** LOW

**Subtype:** Build,

**Frameworks:** ARM, Terraform, Bicep, TerraformPlan

### Description

In 2019, Microsoft added a feature called Jupyter Notebook to Cosmos DB that lets customers visualize their data and create customized views.
The feature was automatically turned on for all Cosmos DBs in February 2021.
A series of misconfigurations in the notebook feature opened up a new attack vector - the notebook container allowed for a privilege escalation into other customer notebooks.
As a result, an attacker could gain access to customers`' Cosmos DB primary keys and other highly sensitive secrets such as the notebook blob storage access token.
For more details visit - https://msrc-blog.microsoft.com/2021/08/27/update-on-vulnerability-in-the-azure-cosmos-db-jupyter-notebook-feature/
One way to reduce risk is to prevent management plane changes for clients using key based authentication.
CosmosDB access keys are mainly used by applications to access data in CosmosDB containers.
It is rare for organizations to have use cases where the keys are used to make management changes.

### Fix - Buildtime


*Terraform* 


* *Resource:* azurerm_cosmosdb_account
* *Arguments:*  access_key_metadata_writes_enabled


[source,go]
----
resource "azurerm_cosmosdb_account" "db" {
  name                = "db"
  ...
+ access_key_metadata_writes_enabled = false
}
----



*ARM Templates* 


* *Resource:* encryptionOperation
* *Arguments:* EnableEncryption


[source,go]
----
{
  "$schema": "https://schema.management.azure.com/schemas/2018-05-01/subscriptionDeploymentTemplate.json#",
  "contentVersion": "1.0.0.0",
    ...
  "resources": [
    {
      "type": "Microsoft.DocumentDB/databaseAccounts",
      "apiVersion": "2018-07-01",
      "name": "db",
      "properties": {
        ...
+       "disableKeyBasedMetadataWriteAccess": true,
      }
    }
  ]
}
----


---

## Azure ACR admin account is enabled

**Prisma Cloud Policy ID:** bd5b9e38-6dbb-4a53-995f-999bbad09932

**Checkov ID:** CKV_AZURE_137

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

This policy checks to ensure that the admin account for Azure Container Registry (ACR) is disabled. The admin account is a legacy authentication method and it provides full permissions to the entire ACR. This is a potential security risk as if the admin account credentials are compromised, it can lead to unauthorized access and manipulation of the container images and repositories. Hence, it is recommended to disable the ACR admin account and use individual Azure AD identities for authentication for greater security control.

### Fix - Buildtime

*Terraform*

To fix the policy violation, we need to explicitly disable the admin user in your Azure ACR settings like so:

[source,go]
----
resource "azurerm_container_registry" "example" {
  name                     = "example"
  resource_group_name      = azurerm_resource_group.example.name
  location                 = azurerm_resource_group.example.location
  sku                      = "standard"
  admin_enabled            = false
}
----

In the above code, the "admin_enabled" property is explicitly set to False. This is secure because it disables the creation of an admin account, which is a highly privileged role that's often subject to attacks. Disabling this ensures that the access is limited, improving the security of this resource.



---

## Azure AKS cluster nodes have public IP addresses

**Prisma Cloud Policy ID:** fc72e718-8ead-474a-af29-11353df921f3

**Checkov ID:** CKV_AZURE_143

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

This policy is verifying that Azure Kubernetes Service (AKS) cluster nodes are not assigned public IP addresses. Having a public IP address can be problematic as it exposes the nodes to the internet, which could potentially lead to unauthorized access or malicious attacks. It's a recommended best practice to limit exposure to the web in order to reduce the surface area for these potential threats.

### Fix - Buildtime

*Terraform*


To fix this issue, add the Service annotation "service.beta.kubernetes.io/azure-load-balancer-internal" and set it to "true" in the Kubernetes service configuration. This will ensure AKS cluster nodes do not have public IP addresses.

[source,go]
----
apiVersion: v1
kind: Service
metadata:
  annotations:
    service.beta.kubernetes.io/azure-load-balancer-internal: "true"
  name: internal-app
  labels:
    app: internal-app
spec:
  type: LoadBalancer
  ports:
  - port: 80
  selector:
    app: internal-app
----

By setting the "service.beta.kubernetes.io/azure-load-balancer-internal" annotation to "true", it ensures that the Azure load balancer that is automatically created will be internal, which means the IPs of the nodes will not be exposed publicly. This improves the security of your application by reducing the exposure to attack vectors.



---

## Azure Spring Cloud service is not configured with virtual network

**Prisma Cloud Policy ID:** fd46d0ca-5258-48c6-a5a3-758df622f830

**Checkov ID:** 

**Severity:** MEDIUM

**Subtype:** Run,Build

**Frameworks:** Terraform, TerraformPlan, ARM

### Description

This policy detects whether Azure Spring Cloud is configured with a Virtual Network. By leveraging a Virtual Network, you can isolate and secure Azure Spring Cloud within your own virtual network environment. This helps protect your resources and enables you to have more control over network traffic.

### Fix - Buildtime

*Terraform*

* *Resource:* azurerm_spring_cloud_service
* *Arguments:* sku_name, network.service_runtime_subnet_id

[source,go]
----
provider "azurerm" {
  features {}
}

resource "azurerm_virtual_network" "example" {
  name                = "example-vnet"
  address_space       = ["10.0.0.0/16"]
  location            = "East US"
  resource_group_name = "example-resources"
}

resource "azurerm_subnet" "example" {
  name                 = "example-subnet"
  resource_group_name  = "example-resources"
  virtual_network_name = azurerm_virtual_network.example.name
  address_prefixes     = ["10.0.1.0/24"]
}

resource "azurerm_spring_cloud_service" "example" {
  name                = "example-spring-cloud-service"
  resource_group_name = "example-resources"
  location            = "East US"
  sku_name            = "S0" # SKU is not B0

  network {
    service_runtime_subnet_id = azurerm_subnet.example.id
    # app_subnet_id can also be included if needed
  }
  
  # Include other necessary configurations
}
----

This configuration includes a virtual network and a subnet. Then it creates an Azure Spring Cloud service that references the subnet ID under the network block with service_runtime_subnet_id, ensuring the Spring Cloud service is configured with a Virtual Network. The sku_name is set to S0, which is different from B0. As a result, this satisfies both conditions of the Checkov policy: it ensures the SKU is not B0 and the Spring Cloud service is associated with a subnet in a Virtual Network.


---

## Azure Automation account configured with overly permissive network access

**Prisma Cloud Policy ID:** 0867c7e0-8f23-40e9-abb9-21403a43b4ab

**Checkov ID:** 

**Severity:** MEDIUM

**Subtype:** Run,Build

**Frameworks:** Terraform,TerraformPlan

### Description

This policy checks if Azure Automation accounts have overly permissive network access. Azure Automation is a service in Azure that allows you to automate frequent, time-consuming, and error-prone cloud management tasks. This policy checks whether the Azure Automation service has been given more network access permissions than necessary.

Having overly permissive network access is bad because it exposes the automation service and hence the resources being managed to potential threats. If an attacker gains access, they may be able to use the automation account and its permissions to manipulate resources or data, perform actions detrimental to the system, or gain access to sensitive information. 

Ensuring that the Azure Automation account follows the principle of least privilege, where it only has the minimum permissions necessary to perform its tasks, reduces the potential attack surface and enhances security.

### Fix - Buildtime

*Terraform*

* *Resource:* azurerm_automation_account
* *Arguments:* public_network_access_enabled

You must set the public_network_access_enabled attribute to false in your azurerm_automation_account resource. This configuration restricts the Azure Automation account from being accessed over the public internet. Here's an example Terraform configuration for an Azure Automation account with restricted network access:

[source, go]
----
resource "azurerm_automation_account" "example" {
  name                = "example-automation-account"
  location            = "East US"
  resource_group_name = "example-resources"

  sku_name = "Basic"

  public_network_access_enabled = false
}

----

In this Terraform example, an azurerm_automation_account resource is defined with public_network_access_enabled set explicitly to false. This setting ensures the automation account can only be accessed through private endpoints within the Azure network.



---

## Azure SQL database Transparent Data Encryption (TDE) encryption disabled

**Prisma Cloud Policy ID:** 5a772daf-17c0-4a20-a689-2b3ab3f33779

**Checkov ID:** 

**Severity:** LOW

**Subtype:** Run,Build

**Frameworks:** Terraform,TerraformPlan

### Description

This policy is checking to make sure that Transparent Data Encryption (TDE) is enabled for Azure SQL databases. TDE is a security feature that provides real-time encryption and decryption of data and log files to protect information at rest. If TDE is not enabled, the data stored in the Azure SQL Database could be at risk for unauthorized access or data breaches. Therefore, enabling TDE helps in maintaining the confidentiality and integrity of the data by ensuring that it can only be accessed, read or modified by authorized entities.

### Fix - Buildtime

*Terraform*

* *Resource:* azurerm_mssql_database
* *Arguments:* transparent_data_encryption_enabled

To fix the issue of Transparent Data Encryption (TDE) not being enabled on your Azure SQL database, you just need to set the argument `transparent_data_encryption` to `enabled` in your Terraform script. 

Secure code example:

[source,go]
----
resource "azurerm_mssql_database" "tde" {
  ...
  transparent_data_encryption_enabled = true
  ...
}
----

The above Terraform code is secure based on the policy because it enables Transparent Data Encryption on the database by setting `transparent_data_encryption_enabled` to `true`. This means data stored on the SQL server will be automatically encrypted, helping to protect against the threat of malicious activity, ensuring data privacy, and meeting regulatory compliance.



---

## Azure PostgreSQL database flexible server configured with overly permissive network access

**Prisma Cloud Policy ID:** cdb612cb-5629-4e0b-a028-8ce69d01104c

**Checkov ID:** 

**Severity:** MEDIUM

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

This policy is verifying that Azure PostgreSQL Flexible server is not set up with excessively permissive network access. The policy is important because overly permissive network access can potentially expose the database server to a wider range of threats. It offers an increased attack surface for unauthorized individuals or programs to exploit. If network access isn't restricted, it can lead to data breaches or unauthorized alterations to the database, compromising the privacy, security and integrity of the data hosted on the server. Hence, it is recommended to provide only necessary access permissions to maintain the lowest level of risk and exposure.

### Fix - Buildtime

*Terraform*

* *Resource:* azurerm_postgresql_flexible_server_firewall_rule
* *Arguments:* start_ip_address, end_ip_address

Your Terraform configuration should define azurerm_postgresql_flexible_server_firewall_rule resources with start_ip_address and end_ip_address values that do not allow access from any IP address (0.0.0.0 to 255.255.255.255). Here's how you might configure it:

[source,go]
----
resource "azurerm_postgresql_flexible_server_firewall_rule" "example" {
  name                = "example-firewall-rule"
  resource_group_name = azurerm_resource_group.example.name
  server_name         = azurerm_postgresql_flexible_server.example.name
+ start_ip_address    = "10.0.0.4"  // Specific IP or range, not 0.0.0.0
+ end_ip_address      = "10.0.0.20" // Specific IP or range, not 255.255.255.255
}
----

Remember to replace the example IP addresses with the actual IP ranges that should be allowed to access your server.


---

## Azure ACR HTTPS not enabled for webhook

**Prisma Cloud Policy ID:** 9a28b0fb-67cd-4de9-80b0-702bc0ca6177

**Checkov ID:** 

**Severity:** MEDIUM

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

Ensure that Azure Container Instances are configured with a managed identity. This configuration is crucial to augment the security of the container instance through the provision of an identity for Azure resources. It gives the developer the ability to manage credentials directly through Azure instead of creating and maintaining security credentials manually. If not set properly, security credentials may be exposed or misused, which can lead to a significant security risk such as unauthorized access or data breach. Thus, having the container instance managed by Azure greatly enhances the security and compliance of your operations.

### Fix - Buildtime

*Terraform*

* *Resource:* azurerm_container_group
* *Arguments:* identity.type

To fix the issue, you need to enable the managed identity for Azure Container Instances by adding a `identity` block with `type` set.

[source,hcl]
----
resource "azurerm_container_group" "example" {
  name                = "example-continst"
  location            = azurerm_resource_group.example.location
  resource_group_name = azurerm_resource_group.example.name
  os_type             = "Linux"

+ identity {
+   type = "SystemAssigned"
+ }

  container {
    // other configurations
  }
}
----



---

## Azure AKS cluster Azure CNI networking not enabled

**Prisma Cloud Policy ID:** ac313c08-1f79-4e55-96e4-49c20064bff0

**Checkov ID:** 

**Severity:** INFO

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

This policy is checking to ensure that an Azure Kubernetes Service (AKS) cluster has Azure Container Network Interface (CNI) networking enabled. If not enabled, it presents a security risk. Azure CNI is a networking interface for connecting containers managed by Kubernetes. It allows them to have an IP address that is safe and secure from the Azure network, allowing the pods to directly access services over the Azure Virtual Network infrastructure. This reduces the risk of network intrusion and simplifies the network management within the cluster, thereby improving overall security.

### Fix - Buildtime

*Terraform*

* *Resource:* azurerm_kubernetes_cluster
* *Arguments:* network_profile.network_plugin

To fix this issue, you need to specify `azure` as the value of `network_plugin` in the `network_profile` block under `azurerm_kubernetes_cluster` resource.

[source,go]
----
resource "azurerm_kubernetes_cluster" "aks_example" {
  // other configuration

  network_profile {
    network_plugin = "azure"
    // other configuration
  }
}
----

The above code is secure because it uses Azure Container Networking Interface (CNI) for networking which provides VNET networking capabilities to Pods in Azure Kubernetes Service(AKS). This grants pods with their own IP addresses from a subnet and full network access to other network resources. This can be essential for running security-sensitive workloads or workloads requiring network policies.



---

## Azure Container Instance not configured with the managed identity

**Prisma Cloud Policy ID:** a9b38d9b-a4df-4f60-bf87-c24d105d2bd9

**Checkov ID:** 

**Severity:** INFO

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

This policy checks that the Azure Container Registry (ACR) has HTTPS (Hypertext Transfer Protocol Secure) enabled for its webhook. It's crucial for security reasons as enabling HTTPS ensures that the data transferred between the ACR and the webhook endpoint is encrypted and secure. Without HTTPS, the data could potentially be intercepted and exploited by malicious actors, leading to sensitive information leaks or breaches.

### Fix - Buildtime

*Terraform*

* *Resource:* azurerm_container_registry_webhook
* *Arguments:* service_uri

To fix the issue, you have to configure your Azure Container Registry (ACR) to use HTTPS for webhook communications. This involves declaring it within your respective provider section or alternatively within the resource. You can ensure this with the `service_uri` attribute:

[source,hcl]
----
resource "azurerm_container_registry_webhook" "example" {
  name                = "example-acrwebhook"
  location            = azurerm_resource_group.example.location
  resource_group_name = azurerm_resource_group.example.name
  registry_name       = azurerm_container_registry.example.name
  
  service_uri = "https://example.com/api/webhook"
  
  ...
}
----

This code is secure because it ensures that HTTPS is used to communicate with the webhook's `service_uri`, which is a requirement for modern web services. This ensures your ACR webhook communications are encrypted and secure against potential man-in-the-middle (MITM) attacks.



---

## Azure Virtual Network subnet is not configured with a Network Security Group

**Prisma Cloud Policy ID:** d3ed9388-fa76-44b7-ac6f-72503b6340e0

**Checkov ID:** 

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

This policy checks whether a Virtual Network (VNET) subnet in the Azure environment is configured with a Network Security Group (NSG). The NSG includes rules to allow or deny traffic to a subnet, providing security for the VNET. If a subnet is not associated with an NSG, it may be exposed to potential cybersecurity threats. Therefore, not having a NSG for a VNET subnet is considered a security risk.

### Fix - Buildtime

*Terraform*

* *Resource:* azurerm_subnet, azurerm_network_security_group, azurerm_subnet_network_security_group_association
* *Arguments:* name, subnet_id

To fix this issue, you need to associate your Azure Virtual Network (VNet) subnet with a Network Security Group (NSG).

[source,hcl]
----
resource "azurerm_network_security_group" "example" {
  name                = "example-nsg"
  location            = azurerm_resource_group.example.location
  resource_group_name = azurerm_resource_group.example.name
}

resource "azurerm_subnet_network_security_group_association" "example" {
  subnet_id                 = azurerm_subnet.example.id
  network_security_group_id = azurerm_network_security_group.example.id
}
----
The above configuration shows how to create an NSG and attach it to a subnet. Applying policies via Network Security Groups helps to restrict inbound, outbound traffic that is operating to and from resources connected to Azure VNets.

By associating an NSG to a subnet, you define rules for inbound and outbound traffic. This improves security by ensuring that only allowed traffic is permitted into and out of the subnet.



---

## Azure Key vault Private endpoint connection is not configured

**Prisma Cloud Policy ID:** a03ae1cb-c130-46cb-97ae-02cceab10b07

**Checkov ID:** 

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

This policy is checking to ensure that a private endpoint is configured to a key vault in an Azure environment. Without a private endpoint configured, data stored in the key vault could be accessed, intercepted or altered by unauthorized individuals or systems, posing a significant security risk. A private endpoint provides a secure network path over Azureâ€™s private network, enhancing security by minimizing exposure to potential threats.

### Fix - Buildtime

*Terraform*

* *Resource:* azurerm_key_vault, azurerm_private_endpoint

Requires an Azure Key Vault to be connected to a private endpoint, you need to create both an azurerm_key_vault resource and an azurerm_private_endpoint resource and establish a connection between them in your Terraform configuration. Here is how to do it:

[source,hcl]
----
resource "azurerm_virtual_network" "example" {
  name                = "example-vnet"
  address_space       = ["10.0.0.0/16"]
  location            = azurerm_resource_group.example.location
  resource_group_name = azurerm_resource_group.example.name
}

resource "azurerm_subnet" "example" {
  name                 = "example-subnet"
  resource_group_name  = azurerm_resource_group.example.name
  virtual_network_name = azurerm_virtual_network.example.name
  address_prefixes     = ["10.0.0.0/24"]
  private_endpoint_network_policies_enabled = false
}

resource "azurerm_key_vault" "example" {
  name                        = "example-keyvault"
  location                    = azurerm_resource_group.example.location
  resource_group_name         = azurerm_resource_group.example.name
  sku_name                    = "standard"
  tenant_id                   = "00000000-0000-0000-0000-000000000000"
  soft_delete_enabled         = true
  purge_protection_enabled    = true
  network_acls {
    default_action             = "Deny"
    bypass                     = "AzureServices"
  }
}

resource "azurerm_private_endpoint" "example" {
  name                = "example-private-endpoint"
  location            = azurerm_resource_group.example.location
  resource_group_name = azurerm_resource_group.example.name
  subnet_id           = azurerm_subnet.example.id

  private_service_connection {
    name                           = "example-private-connection"
    is_manual_connection           = false
    private_connection_resource_id = azurerm_key_vault.example.id
    subresource_names              = ["vault"]
  }
}
----



---

## Azure Storage account is not configured with private endpoint connection

**Prisma Cloud Policy ID:** f32919fb-62a7-498a-83dd-e31e60ceda29

**Checkov ID:** 

**Severity:** MEDIUM

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

This policy is designed to ensure that a storage account is properly configured with a private endpoint. The private endpoint facilitates a secure connection over a private network, rather than the public internet. 

If a storage account is not configured with a private endpoint, it poses a security risk as it might be accessible over the public internet. Unauthorized third parties could potentially gain access to the stored data, which may contain sensitive or proprietary information. Hence, it's crucial for the storage account to be properly configured with a private endpoint to maintain network security and data privacy.

### Fix - Buildtime

*Terraform*

* *Resource:* azurerm_storage_account, azurerm_private_endpoint

To fix this issue, configure your Azure storage account with a private endpoint.

[source,hcl]
----
resource "azurerm_storage_account" "example" {
  name                     = "examplestoracc"
  resource_group_name      = azurerm_resource_group.example.name
  location                 = azurerm_resource_group.example.location
  account_tier             = "Standard"
  account_replication_type = "GRS"
  
  enable_https_traffic_only = true
}

resource "azurerm_private_endpoint" "example" {
  name                 = "example_private_endpoint"
  location             = azurerm_resource_group.example.location
  resource_group_name  = azurerm_resource_group.example.name
  subnet_id            = azurerm_subnet.example.id
  
  private_service_connection {
    name                           = "example_psc"
    is_manual_connection           = false
    private_connection_resource_id = azurerm_storage_account.example.id
    subresource_names              = ["blob"]
  }  
}
----

In the above code, a private endpoint `example_private_endpoint` is configured for the storage account `examplestoracc`. The `private_service_connection` block connects the storage account to the private endpoint securely. The `subresource_names` item is set to `blob` to specify that the endpoint is for blob storage. Configuring a storage account with a private endpoint ensures that network traffic between the storage account and the endpoint remains within the Azure network, which significantly reduces the risk of data exfiltration.



---

## Azure SQL Server allow access to any Azure internal resources

**Prisma Cloud Policy ID:** 0faffeb6-dbcd-4715-be6e-f9cadc64cfeb

**Checkov ID:** 

**Severity:** INFO

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

This policy pertains to Azure SQL server firewall settings and it checks to ensure the firewall is not set in an overly permissive way. This means that the firewall settings should not allow unrestricted access from any IP address to your SQL server. Allowing such wide-reaching access is bad because it significantly increases the security risk by offering potential hackers numerous opportunities to exploit your system. Instead, access should be limited to specific, trusted IP addresses to maintain a robust security posture.

### Fix - Buildtime

*Terraform*

* *Resource:* azurerm_sql_firewall_rule
* *Arguments:* start_ip_address, end_ip_address

To fix this policy issue, you should define firewall rules to restrict source IP ranges of Azure SQL server. The start and end IP address in the firewall rule should not be from 0.0.0.0 to 255.255.255.255 except when the access type is AzureServices.

[source,hcl]
----
resource "azurerm_sql_firewall_rule" "example" {
  name                = "firewall_rule"
  resource_group_name = azurerm_resource_group.example.name
  server_name         = azurerm_sql_server.example.name
  start_ip_address    = "40.112.8.12"
  end_ip_address      = "40.112.8.12"
}
----

The provided code now follows security best practices by employing input validation for the IP range. It restricts the IP range to a single IP instead of allowing all, thus reducing the risk of unauthorized access. A smaller IP range minimizes the surface area for attacks and decreases the chance that traffic comes from undesirable locations.



---

## Azure Recovery Services vault is not configured with managed identity

**Prisma Cloud Policy ID:** aa72a7b0-65f3-4e15-8b62-fb3b6886f67a

**Checkov ID:** 

**Severity:** INFO

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

This policy checks to verify if the Azure Recovery Services Vault is configured with a managed identity. A managed identity in Azure is a secure and scalable solution for app authentication, and can be auto-managed by Azure, helping developers avoid the process of managing authentication by themselves. Therefore, if the Azure Recovery Services Vault is not configured with a managed identity, it could lead to improper access control and poorly managed authentication credentials, which may expose your app to security risks.

### Fix - Buildtime

*Terraform*

* *Resource:* azurerm_recovery_services_vault
* *Arguments:* identity.type

To fix this issue, you need to configure the Azure Recovery Services vault with a managed identity. This is done by setting the property "identity" and "type" in the terraform configuration.

[source,hcl]
----
resource "azurerm_recovery_services_vault" "example" {
  name                = "example-recovery-vault"
  location            = azurerm_resource_group.example.location
  resource_group_name = azurerm_resource_group.example.name
  soft_delete_enabled = false
  identity {
    type = "SystemAssigned"
  }
}
----

The code is secure because it assigns the Azure Recovery Services vault a managed identity. Managed identities provide an identity for applications to use when connecting to resources that support Azure Active Directory (Azure AD) authentication. They eliminate the need for developers to manage credentials, making the connection more secure.



---

## Azure Automation account is not configured with managed identity

**Prisma Cloud Policy ID:** 76edf731-a606-4409-86a9-6f71209b6681

**Checkov ID:** 

**Severity:** INFO

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

This policy is checking if an Azure automation account is configured with managed identity. Azure automation account enables managing Azure resources. If not handled with managed identities, it can pose a significant security risk as it reduces the control and security boundary around the resources. Not using managed identity can lead to human errors, non-compliance to security standards, or exposure of sensitive data or resources. Therefore, it's bad to run an Azure automation account without configuring a managed identity. An identity should be assigned to limit the exposure and increase the security of Azure resources.

### Fix - Buildtime

*Terraform*

* *Resource:* azurerm_automation_account
* *Arguments:* identity.type

To fix the issue, you need to enable the managed identity feature for the Azure Automation Account in your Terraform code. Specify 'identity' block with type 'SystemAssigned' in your 'azurerm_automation_account' resource as below:

[source,hcl]
----
resource "azurerm_automation_account" "example" {
  name                = "example-automation-account"
  location            = azurerm_resource_group.example.location
  resource_group_name = azurerm_resource_group.example.name

  sku_name = "Basic"

  identity {
    type = "SystemAssigned"
  }
  
}
----

The above code is secure because it enables a Managed Identity for the Azure Automation Account. A Managed Identity provides an Azure service with an automatically managed identity which is used to authenticate, grant and manage permissions to services supporting Azure Active Directory authentication. This reduces the need for storing credentials in code and hence decreases the risk of credentials being compromised.



---

## Azure MariaDB database server not using latest TLS version

**Prisma Cloud Policy ID:** ba4d0c4a-e02b-4f89-a916-f5fdfeb83f7a

**Checkov ID:** 

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

This policy is checking to ensure that the Azure MariaDB server is using the latest version of TLS (Transport Layer Security), which is version 1.2. This is important because using outdated versions can expose the server to known vulnerabilities and security threats. TLS is a protocol used for securing communication over a network by encrypting the data sent between two systems to prevent potential eavesdropping, tampering, or message forgery. If an older version of TLS is used, it could lead to compromised data and impact the privacy and integrity of data transmission. Therefore, it is vital to guarantee the usage of the most recent version.

### Fix - Buildtime

*Terraform*

* *Resource:* azurerm_mariadb_server
* *Arguments:* ssl_enforcement_enabled, ssl_minimal_tls_version_enforced

To fix this issue, you should ensure that the 'ssl_enforcement' option is set to "Enabled" and the 'ssl_minimal_tls_version_enforced' option is set to "TLS1_2" in the Azure MariaDB server block. 

[source,hcl]
----
resource "azurerm_mariadb_server" "example" {
  ...
  ssl_enforcement_enabled          = true
  ssl_minimal_tls_version_enforced = "TLS1_2"
}
----

The above code is secure because it enforces SSL/TLS by making sure that all data flowing between the client and the server is encrypted. Furthermore, it enforces the server to use the latest and most secure version of TLS, the TLS 1.2. Using the latest version of TLS (1.2) or higher to encrypt data-in-transit is particularly crucial, because it offers enhanced security over older versions.



---

## Azure Storage account soft delete is disabled

**Prisma Cloud Policy ID:** f5a29936-659e-48a8-8110-783411bf6a9c

**Checkov ID:** 

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

This policy is checking to see if the soft-delete feature is enabled on Azure storage accounts. It's important to have soft-delete enabled because it provides a safeguard against accidental deletion of data. It keeps deleted data available for recovery for a certain period, preventing any loss due to human error, programmatic errors, or malicious activities. Without this feature, deleted data is irretrievable, potentially causing data loss which can have severe consequences for businesses.

### Fix - Buildtime

*Terraform*

* *Resource:* azurerm_storage_account
* *Arguments:* blob_properties.delete_retention_policy.days, blob_properties.delete_retention_policy, account_kind

To fix this issue, you need to enable the soft-delete option in the configuration of your Azure storage account. 

[source,hcl]
----
resource "azurerm_storage_account" "example" {
  name                     = "examplestoracc"
  resource_group_name      = azurerm_resource_group.example.name
  location                 = azurerm_resource_group.example.location
  account_tier             = "Standard"
  account_replication_type = "GRS"

  blob_properties {
    delete_retention_policy {
      days = 7
    }
  }
}
----

In the resource block "azurerm_storage_account", the sub-block "blob_properties" contains a "delete_retention_policy" block. This block contains an attribute called days. When you set a number for this attribute, it specifies the number of days the deleted blobs should be retained in the Storage account. In the example above, it is set to 7 days. If the value of "days" is set to 0, soft delete is disabled for the Azure Storage account. 

By enabling soft-delete, this gives you the opportunity to restore the blob data when it is accidentally deleted. It is a layer of protection that can serve as a backup. This increases the security of your data stored on Azure.



---

## Azure Virtual machine configured with public IP and serial console access

**Prisma Cloud Policy ID:** 07ab86da-6972-48f9-abf2-3a8ceb74d524

**Checkov ID:** 

**Severity:** LOW

**Subtype:** Run,Build

**Frameworks:** Terraform,TerraformPlan

### Description

This policy is checking to ensure that Azure Virtual Machines are not configured with both public IP and serial console access. It is bad because having both settings enabled can expose the virtual machine to unnecessary risks. 

A public IP exposes the VM to the internet, which increases its vulnerability to attacks. On the other hand, enabling serial console access gives individuals the ability to control and configure the VM via the command line or terminal. If both of these features are enabled, an attacker who gains access to the VM can easily control the entire system, leading to potential data breaches, system failures, and other severe consequences. 

Therefore, this policy aims to minimize risk by checking these configurations and ensuring they are not both enabled. It is advisable to limit those VM's exposure to the public internet and restricting console access to a few necessary and trusted individuals.

### Fix - Buildtime

*Terraform*

* *Resource:* azurerm_network_interface
* *Arguments:* boot_diagnostics, ip_configuration.public_ip_address_id

To fix this issue, you need to remove the allocation of the public IP to the Azure VM and disable serial console access.

[source,go]
----
resource "azurerm_network_interface" "example" {
  name                = "example-nic"
  location            = azurerm_resource_group.example.location
  resource_group_name = azurerm_resource_group.example.name

  ip_configuration {
    name                          = "internal"
    subnet_id                     = azurerm_subnet.example.id
    private_ip_address_allocation = "Dynamic"
-   public_ip_address_id          = ""
  }
}

resource "azurerm_linux_virtual_machine" "example" {
  admin_ssh_key {
    username                    = "adminuser"
    public_key                  = file("~/.ssh/id_rsa.pub")
  }

  disable_password_authentication = true
}
----



---

## Azure Storage account configured with Shared Key authorization

**Prisma Cloud Policy ID:** f5c4ddc4-52fc-4c52-9a60-5c40b845a683

**Checkov ID:** 

**Severity:** LOW

**Subtype:** Run,Build

**Frameworks:** Terraform,TerraformPlan

### Description

This policy is checking for any instance where a storage account is configured with Shared Key authorization. This is a poor security practice as Shared Key authorization utilizes a single key for both read and write permissions, leading to potential security breaches. If the shared key is compromised, the attacker will have full access to the storage account. Therefore, it's ideal to use separate keys for different operations or use a more secure method of authorization like Azure AD based authorization.

### Fix - Buildtime

*Terraform*

* *Resource:* azurerm_storage_account
* *Arguments:* shared_access_key_enabled

To fix this issue, you should configure Azure Storage Service to use Azure Active Directory (Azure AD) for data plane authorization instead of shared key authorization. You can do this by ensuring that `shared_access_key_enabled` is set to disabled when creating a storage account.

[source,go]
----
resource "azurerm_storage_account" "example" {
  name                     = "storageaccountname"
  ...
  shared_access_key_enabled = false
}
----



---

## Azure Storage account not configured with SAS expiration policy

**Prisma Cloud Policy ID:** 8527f09d-effd-40b7-a897-14dc1558270a

**Checkov ID:** 

**Severity:** LOW

**Subtype:** Run,Build

**Frameworks:** Terraform,TerraformPlan

### Description

This policy identifies Azure Storage accounts not configured with SAS expiration policy.

A Shared Access Signature (SAS) expiration policy specifies a recommended interval over which the SAS is valid. SAS expiration policies apply to a service SAS or an account SAS. When a user generates service SAS or an account SAS with a validity interval that is larger than the recommended interval, they'll see a warning. If Azure Storage logging with Azure Monitor is enabled, then an entry is written to the Azure Storage logs. It is recommended that you limit the interval for a SAS in case it is compromised.

For more details:
https://learn.microsoft.com/en-us/azure/storage/common/sas-expiration-policy

### Fix - Buildtime

*Terraform*

* *Resource:* azurerm_storage_account
* *Arguments:* shared_access_key_enabled, sas_policy.expiration_period

To mitigate this issue, implement one of the following options:
 
* Set the `shared_access_key_enabled` attribute in the `azurerm_storage_account` resource to 'false'
* Configure a `sas_policy` with a defined `expiration_period` if the `shared_access_key_enabled` attribute is set to 'true'


Example:

[source,go]
----
resource "azurerm_storage_account" "example" {
  ...
  shared_access_key_enabled = true

+  sas_policy {
+    expiration_period = "01.12:00:00"
+  }
}
----


---

## Azure PostgreSQL servers not configured with private endpoint

**Prisma Cloud Policy ID:** d670580e-266a-44bb-9f31-6d3dd548eb68

**Checkov ID:** 

**Severity:** MEDIUM

**Subtype:** Run,Build

**Frameworks:** Terraform,TerraformPlan

### Description

This policy checks whether Azure PostgreSQL database servers are configured with private endpoints. Private endpoint connections are crucial for ensuring secure communication, as they establish exclusive, private connectivity to Azure Database for PostgreSQL. Configuring a private endpoint restricts access to traffic originating from known networks, preventing entry from potentially malicious or unknown IP addresses, including those within Azure. It is recommended to establish a private endpoint to ensure secure communication for your Azure PostgreSQL database.

### Fix - Buildtime

*Terraform*

* *Resource:* azurerm_postgresql_server, azurerm_private_endpoint
* *Arguments:* private_connection_resource_id

To fix this issue and establish secure communication with your network, configure your Azure PostgreSQL Server with a private endpoint.

[source,go]
----
resource "azurerm_private_endpoint" "example" {
  name                 = "postgresqlprivateendpoint"
  location             = azurerm_resource_group.example.location
  resource_group_name  = azurerm_resource_group.example.name
  subnet_id            = azure_subnet.example.id

  private_service_connection {
    name                           = "postgresqlprivateserviceconnection"
    private_connection_resource_id = azurerm_postgresql_server.example.id
    subresource_name               = "postgresqlServer"
    is_manual_connection           = false
  }
}
----

This code enhances security by establishing a private endpoint for the PostgreSQL server, restricting access to specific networks and eliminating exposure to the public internet, thereby reducing the risk of potential attacks. The private endpoint uses a private IP address from your VNet, integrating the service into your VNet. All traffic to the service is routed through the private endpoint, eliminating the need for gateways, NAT devices, or encrypted Express Route or VPN connections.


---

## Azure Database for MariaDB not configured with private endpoint

**Prisma Cloud Policy ID:** 4c9e653c-2110-4719-b333-be3d8d078b71

**Checkov ID:** 

**Severity:** MEDIUM

**Subtype:** Run,Build

**Frameworks:** Terraform,TerraformPlan

### Description

This policy checks whether Azure MariaDB database servers are configured with private endpoints. Private endpoint connections are essential for ensuring secure communication, establishing exclusive, private connectivity to Azure Database for MariaDB. Configuring a private endpoint ensures access only from recognized networks, preventing entry from potentially malicious or unknown IP addresses, including those within Azure. It is recommended to establish a private endpoint to enhance the security of communication for your Azure MariaDB database.

### Fix - Buildtime

*Terraform*

* *Resource:* azurerm_mariadb_server, azurerm_private_endpoint
* *Arguments:* private_connection_resource_id

To fix this issue and establish secure communication with your network, configure your Azure MariaDB server with a private endpoint, by adding a private_connection_resource_id connection to the azurerm_mariadb_server service.

[source,go]
----
resource "azurerm_mariadb_server" "example" {
  ...
}

resource "azurerm_private_endpoint" "example" {
  ...

  private_service_connection {
    ...
    private_connection_resource_id = azurerm_mariadb_server.pass.id
    ...
  }
}
----

This code enhances Azure MariaDB server security by enabling a private endpoint connection. The private endpoint allows secure connections from clients in the same Azure virtual network or peered virtual networks. This control over access to the MariaDB server prevents exposure to the public internet, helping to reduce the threat of data leakage and external threats.



---

## Azure Database for MySQL server not configured with private endpoint

**Prisma Cloud Policy ID:** 19c4d9f1-a1fd-4e53-a3ca-4eedc720ec36

**Checkov ID:** 

**Severity:** MEDIUM

**Subtype:** Run,Build

**Frameworks:** Terraform,TerraformPlan

### Description

This policy checks whether Azure MySQL database servers are configured with private endpoints. Private endpoint connections are essential for ensuring secure communication, establishing exclusive, private connectivity to Azure Database for MySQL. Configuring a private endpoint ensures access only from recognized networks, preventing entry from potentially malicious or unknown IP addresses, including those within Azure. It is recommended to establish a private endpoint to enhance the security of communication for your Azure MySQL database.

### Fix - Buildtime

*Terraform*

* *Resource:* azurerm_mysql_server, azurerm_private_endpoint
* *Arguments:* private_connection_resource_id

To fix this issue and establish secure communication with your network, configure your Azure MySQL server with a private endpoint.

[source,go]
----
resource "azurerm_mysql_server" "example" {
  name                = "example-mysql-server"
  //...
}

resource "azurerm_private_endpoint" "example" {
  name                = "example-private-endpoint"
  location            = azurerm_resource_group.example.location
  resource_group_name = azurerm_resource_group.example.name
  subnet_id           = azurerm_subnet.example.id

  private_service_connection {
    name                           = "example-privateserviceconnection"
    private_connection_resource_id = azurerm_mysql_server.example.id
    subresource_name               = "mysqlServer"
    is_manual_connection           = false
  }
}
----

This code enhances Azure MySQL server security by enabling a private endpoint connection. The private endpoint allows secure connections between your virtual network and the service, traversing exclusively over the Azure network. This prevents exposure to the public internet, and helps to reduce the threat of data leakage and external threats.



---

## Azure SQL Database server not configured with private endpoint

**Prisma Cloud Policy ID:** 857ef0a9-b6e1-4a2a-9ac5-6de2ef0052ec

**Checkov ID:** 

**Severity:** MEDIUM

**Subtype:** Run,Build

**Frameworks:** Terraform,TerraformPlan

### Description

This policy checks whether Azure SQL database servers are configured with private endpoints. Private endpoint connections are essential for ensuring secure communication, establishing exclusive, private connectivity to Azure Database for SQL. Configuring a private endpoint ensures access only from recognized networks, preventing entry from potentially malicious or unknown IP addresses, including those within Azure. It is recommended to establish a private endpoint to enhance the security of communication for your Azure SQL database.

### Fix - Buildtime

*Terraform*

* *Resource:* azurerm_mssql_server, azurerm_private_endpoint
* *Arguments:* private_connection_resource_id

To fix this issue and establish secure communication with your network, configure your Microsoft SQL server with a private endpoint. This ensures that your server is not publicly accessible and can only be accessed from within your virtual network.

The following is a script to create a Microsoft SQL server with a private endpoint. 

[source,go]
----
resource "azurerm_private_endpoint" "example" {
  name                = "example-endpoint"
  location            = azurerm_resource_group.example.location
  resource_group_name = azurerm_resource_group.example.name
  subnet_id           = azurerm_subnet.example.id

  private_service_connection {
    name                           = "example-connection"
    is_manual_connection           = false
    private_connection_resource_id = azurerm_sql_server.example.id
    subresource_name               = "sqlServer"
  }
}

resource "azurerm_sql_server" "example" {
  ...
}
----

This code enhances your Microsoft SQL server security by enabling a private endpoint connection. The private endpoint allows secure connections between your virtual network and the service, traversing exclusively over the Microsoft network. This prevents exposure to the public internet, and helps to reduce the threat of data leakage and external threats.



---

## Azure Synapse Workspace vulnerability assessment is disabled

**Prisma Cloud Policy ID:** f0f026d1-72ee-47dd-9543-53fe130f2471

**Checkov ID:** 

**Severity:** MEDIUM

**Subtype:** Run,Build

**Frameworks:** Terraform,TerraformPlan

### Description

This policy checks whether the 'Vulnerability Assessment' setting in Azure Synapse workspaces is disabled. The Vulnerability Assessment service scans Synapse workspaces for known security vulnerabilities, highlighting deviations from best practices, including misconfigurations, excessive permissions, and unprotected sensitive data. It is recommended to enable the Vulnerability Assessment on Synapse workspaces for enhanced security.

### Fix - Buildtime

*Terraform*

* *Resource:* azurerm_synapse_workspace_security_alert_policy, azurerm_synapse_workspace, azurerm_synapse_workspace_vulnerability_assessment
* *Arguments:* workspace_security_alert_policy_id

To fix this issue, enable the 'Vulnerability Assessment' setting in your Azure Synapse workspace.

[source,go]
----
resource "azurerm_synapse_workspace" "synapse_ws_pass_1" {
  ...
}

resource "azurerm_synapse_workspace_security_alert_policy" "synapse_ws_policy_1" {
  synapse_workspace_id       = azurerm_synapse_workspace.synapse_ws_pass_1.id
  policy_state               = "Enabled"

  ...
}

resource "azurerm_synapse_workspace_vulnerability_assessment" "va_pass" {
  workspace_security_alert_policy_id = azurerm_synapse_workspace_security_alert_policy.synapse_ws_policy_1.id
  ...

  recurring_scans {
    enabled = true
  }
}
----

This code enhances security by activating the 'Vulnerability Assessment' feature on Azure Synapse. This feature proactively identifies, tracks, and assists in remediating potential database vulnerabilities, thereby enhancing the security of your Synapse workspace. The feature can be scheduled for weekly scans, utilizing a Storage Account to store the detected vulnerabilities.



---

## Anonymous blob access configured in Azure storage account

**Prisma Cloud Policy ID:** 911ed536-2b76-4cd3-b6a9-b9301e600046

**Checkov ID:** 

**Severity:** MEDIUM

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

This policy checks whether a storage account is configured to allow anonymous access to blob data. Anonymous access to blob data permits anyone on the internet to access or view the stored data without the need for any authentication. This poses a potential risk, as it exposes sensitive data to the public, increasing the likelihood of data leaks and privacy breaches.

### Fix - Buildtime

*Terraform*

* *Resource:* azurerm_storage_account
* *Arguments:* allow_nested_items_to_be_public

To fix the issue, disable anonymous access to the blob content of your storage account: Set the `allow_nested_items_to_be_public` attribute to `false`. This ensures that no one can read blob content without proper authentication and authorization.


[source,go]
----
resource "azurerm_storage_account" "storage_account" {
    ...
    allow_nested_items_to_be_public = false
}
----

This code sets the `allow_nested_items_to_be_public` attribute to `false`, disabling anonymous access to the blob content.

---

## Azure Databricks Workspaces not using customer-managed key for root DBFS encryption

**Prisma Cloud Policy ID:** 5495b666-049c-496b-bfda-9ee9c2449d36

**Checkov ID:** 

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan,ARM,Bicep

### Description

This policy checks whether Databricks Workspaces leverage a customer-managed key for root DBFS encryption. DBFS (Databricks File System) is the distributed file system used by Databricks clusters. Encrypting the root DBFS adds an extra layer of security, ensuring that even in the event of unauthorized access, the data remains inaccessible and secure. Customer-managed keys enhance security by giving you control over encryption, strengthening your security posture.

### Fix - Buildtime

*Terraform*

* *Resource:* azurerm_databricks_workspace,azurerm_databricks_workspace_root_dbfs_customer_managed_key
* *Arguments:* sku,customer_managed_key_enabled

Set the `customer_managed_key_enabled` attribute to `true` during Azure Databricks workspace creation. This enables customer-managed key encryption for your DBFS root data at rest.

[source,go]
----
resource "azurerm_databricks_workspace" "databricks_workspace_good" {
  ...
  customer_managed_key_enabled = true
}

resource "azurerm_databricks_workspace_root_dbfs_customer_managed_key" "databricks_workspace_good" {
  workspace_id     = azurerm_databricks_workspace.databricks_workspace_good.id
  key_vault_key_id = "123456"
}
----

*ARM*

* *Resource:* Microsoft.Databricks/workspaces
* *Arguments:* prepareEncryption/value

Set the `customer_managed_key_enabled` attribute to `true` during Azure Databricks workspace creation. This enables customer-managed key encryption for your DBFS root data at rest.

[source,json]
----
"resources": [
  {
    "type": "Microsoft.Databricks/workspaces",
    "properties": {
      ...
      "parameters": {
        "prepareEncryption": {
+          "value": true
        },
+        "encryption": {
+          "value": {
+            ...
+          }
        },
      }
    }
  }
]
----

---

## Azure Machine learning workspace configured with overly permissive network access

**Prisma Cloud Policy ID:** 76b345ae-d738-4485-8cfc-ed0c265ea016

**Checkov ID:** 

**Severity:** HIGH

**Subtype:** Run,Build

**Frameworks:** Terraform,TerraformPlan,ARM,Bicep

### Description

This policy detects whether the Azure Machine Learning workspace is configured with overly permissive network access. Such unrestricted access creates security vulnerabilities. Excessive network access permissions allow individuals or systems to access and potentially manipulate the workspace, allowing malicious actors to exploit these weaknesses to gain unauthorized access potentially leading to data breaches or manipulation of the machine learning process itself. This unauthorized access could compromise models, leading to flawed outputs or biased results. Additionally, sensitive data stored or processed within the workspace might be exfiltrated if network access isn't properly restricted.

### Fix - Buildtime

*Terraform*

* *Resource:* azurerm_machine_learning_workspace
* *Arguments:* public_network_access_enabled

Ensure that the Azure Machine Learning workspace does not have unrestricted public network access. To achieve this, set the `public_network_access_enabled` property to false. This will deny public network access to the workspace from outside the virtual network, enhancing the overall security posture.

[source,go]
----
resource "azurerm_machine_learning_workspace" "workspace" {
  ...
+  public_network_access_enabled = false
}
----

*ARM*

[source,json]
----
{
  "$schema": "https://schema.management.azure.com/schemas/2019-04-01/deploymentTemplate.json#",
  "contentVersion": "1.0.0.0",
  "resources": [
    {
      "type": "Microsoft.MachineLearningServices/workspaces",
      "apiVersion": "2022-12-01",
      ...
      "properties": {
+        "publicNetworkAccess": "Disabled"
      }
    }
  ]
}
----

---

## Azure Storage Account storing Machine Learning workspace high business impact data is publicly accessible

**Prisma Cloud Policy ID:** c88ad039-ca17-4371-a7e0-47b9eb33336e

**Checkov ID:** 

**Severity:** HIGH

**Subtype:** Run,Build

**Frameworks:** Terraform,TerraformPlan

### Description

This policy checks whether Azure Storage Accounts for Machine Learning workspaces are publicly accessible. Public access to these accounts storing sensitive business data poses a significant security risk. Leaks or misuse could lead to financial and reputational damage. By ensuring private access, this policy safeguards data confidentiality and integrity.

### Fix - Buildtime

*Terraform*

* *Resource:* azurerm_machine_learning_workspace,azurerm_storage_account
* *Arguments:* public_network_access_enabled,high_business_impact

1. Block all network access using storage account network rules.
2. Grant access only to authorized users by adding exceptions for specific IP addresses or ranges.

[source,go]
----
resource "azurerm_storage_account" "pass" {
  ...
  public_network_access_enabled = false
}

resource "azurerm_machine_learning_workspace" "pass2" {
  ...
  storage_account_id      = azurerm_storage_account.pass.id
  ...
  high_business_impact = true
}
----



---

## Azure Synapse SQL Pool does not have a security alert policy

**Prisma Cloud Policy ID:** 1db278f2-6401-401d-95d2-3b8d1db49356

**Checkov ID:** 

**Severity:** INFO

**Subtype:** Build

**Frameworks:** Terraform, TerraformPlan

### Description

This policy detects whether a Synapse SQL Pool has a security alert policy configured. A security alert policy is used to set up alerts for specific security incidents, abnormal activities, and threats in the SQL pool. This is crucial for real-time monitoring and maintaining the security posture of a Synapse workspace, helping to ensure the protection of your data.

### Fix - Buildtime

*Terraform*

* *Resource:* azurerm_synapse_sql_pool
* *Arguments:* azurerm_synapse_sql_pool_security_alert_policy

Configure a security alert policy for your Synapse SQL Pool. Associate each `azurerm_synapse_sql_pool` resource with a `azurerm_synapse_sql_pool_security_alert_policy` block. This block defines the security alert policies for the pool.

In this example, a security alert policy for an Azure Synapse SQL Pool is configured using Terraform templates.

[source,go]
----
resource "azurerm_synapse_sql_pool" "example" {
  name                 = "examplesqlpool"
  ...
}

+ resource "azurerm_synapse_sql_pool_security_alert_policy" "example" {
+   sql_pool_id                = azurerm_synapse_sql_pool.example.id
+   policy_state               = "Enabled"
+   ...
+ }
----


---

## Azure Synapse SQL Pool vulnerability assessment disabled

**Prisma Cloud Policy ID:** b7e5346e-dfec-43ba-956d-9e5f06f1e9d1

**Checkov ID:** 

**Severity:** INFO

**Subtype:** Build

**Frameworks:** Terraform, TerraformPlan

### Description

This policy detects whether a Synapse SQL Pool in an Azure environment has a vulnerability assessment enabled. Vulnerability assessments are essential for maintaining a strong security posture. They help mitigate potential security risks by detecting vulnerabilities and providing recommendations for addressing them. Without vulnerability assessments, your Synapse SQL Pool could be exposed to security threats, potentially leading to data breaches, loss, or other cyberattacks.

Monitoring and maintaining the security of your database services is crucial for protecting sensitive data and complying with regulatory standards. Vulnerability assessments play a vital role in achieving this by proactively identifying and mitigating potential risks.

### Fix - Buildtime

*Terraform*

* *Resource:* azurerm_synapse_sql_pool
* *Arguments:* azurerm_synapse_sql_pool_security_alert_policy, recurring_scans.*.enabled

Ensure that all `azurerm_synapse_sql_pool` resources have an associated `azurerm_synapse_sql_pool_security_alert_policy` block with recurring security scans (`recurring_scans.property`) enabled.

In this example, an `azurerm_synapse_sql_pool_vulnerability_assessment` resource is configured to enable automatic vulnerability scanning for your Synapse SQL Pool. This ensures your pool is regularly checked for potential security weaknesses.

[source,go]
----
resource "azurerm_synapse_sql_pool_vulnerability_assessment" "example" {
+   sql_pool_security_alert_policy_id = azurerm_synapse_sql_pool_security_alert_policy.example.id
  ...
  recurring_scans {
+    enabled                           = true
    ...
  }
}
----


---

## Azure Synapse Workspace missing extended audit logs

**Prisma Cloud Policy ID:** f62ba5d5-77ec-464c-92d9-572763798676

**Checkov ID:** 

**Severity:** INFO

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

This policy detects whether extended audit logs are disabled on an Azure Synapse Workspace. Logging mechanisms are essential for tracking user actions, policy breaches, data access, and troubleshooting issues, making it a critical practice for maintaining security and compliance within Azure environments. Extended audit logs provide detailed records of access and activity within the workspace, which are crucial for monitoring and investigating potential security risks like unauthorized access or anomalies.

### Fix - Buildtime

*Terraform*

* *Resource:* azurerm_synapse_workspace
* *Arguments:* azurerm_synapse_workspace_extended_auditing_policy

Ensure that all `azurerm_synapse_workspace` resources are connected to a `azurerm_synapse_workspace_extended_auditing_policy`. In this example, extended audit logging is configured for your Terraform templates.

[source,go]
----
resource "azurerm_synapse_workspace" "example" {
  ...
}

resource "azurerm_synapse_workspace_extended_auditing_policy" "example" {
  synapse_workspace_id                    = azurerm_synapse_workspace.example.id
  ...
}
----



---

## Log monitoring disabled for Azure Synapse SQL Pool

**Prisma Cloud Policy ID:** 8837d8fa-2334-4035-b6ef-5edbdfbbd43d

**Checkov ID:** 

**Severity:** INFO

**Subtype:** Build

**Frameworks:** Terraform, TerraformPlan

### Description

This policy detects whether log monitoring is enabled for Synapse SQL Pools in Microsoft Azure. Log monitoring is an important security measure as it helps in tracking database activities, detecting suspicious behavior, and responding to potential security incidents. Without log monitoring, organizations may be unable to detect unauthorized access or misuse of data, making it harder to protect sensitive information and meet compliance requirements.

### Fix - Buildtime

*Terraform*

* *Resource:* azurerm_synapse_sql_pool, azurerm_synapse_sql_pool_extended_auditing_policy
* *Arguments:* log_monitoring_enabled

Ensure all `azurerm_synapse_sql_pool` resources are associated with an `azurerm_synapse_sql_pool_extended_auditing_policy` resource.

In this example, log monitoring for Azure Synapse SQL Pools is enforced using Terraform templates.

[source,go]
----
resource "azurerm_synapse_sql_pool" "example" {
  ...
}

resource "azurerm_synapse_sql_pool_extended_auditing_policy" "example" {
  sql_pool_id                             = azurerm_synapse_sql_pool.example.id
-  log_monitoring_enabled = false
+  log_monitoring_enabled = true
}
----



---

## Azure Spring Cloud app end-to-end TLS is disabled

**Prisma Cloud Policy ID:** 424a5e77-8997-47d9-b0e0-daaca8b81b01

**Checkov ID:** 

**Severity:** LOW

**Subtype:** Run,Build

**Frameworks:** Terraform,Terraform Plan

### Description

This policy detects whether Azure Spring Cloud apps disable end-to-end TLS encryption. Disabling end-to-end TLS leaves your application traffic vulnerable, as data transmitted within your Azure Spring Cloud environment may be exposed to unauthorized access and interception. As a security best practice, it is strongly recommended to enable end-to-end TLS to protect your Spring Cloud application traffic. Enabling end-to-end TLS secures all traffic flowing between the ingress controller and your applications.

### Fix - Buildtime

*Terraform*

* *Resource:* azurerm_spring_cloud_service, azurerm_spring_cloud_app
* *Arguments:* tls_enabled

To mitigate this issue, set the `tls_enabled` attribute to true within your Terraform configurations for Azure Spring Cloud applications.

Example:

[source,go]
----
resource "azurerm_spring_cloud_app" "example" {
  ...
+ tls_enabled         = true
}
----


---

## Azure MySQL Flexible Server not configured with private endpoint

**Prisma Cloud Policy ID:** 

**Checkov ID:** 

**Severity:** MEDIUM

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

This policy checks whether Azure MySQL Flexible Server is configured to use a private endpoint. Private endpoints allow secure connections to Azure services over a private IP address within a virtual network, preventing exposure to the public internet.

Failing to configure private endpoints for Azure MySQL Flexible Server can lead to several security issues, including unauthorized access and data breaches. When databases are accessible over the public internet, they are more vulnerable to attacks, increasing the risk of exploitation by malicious actors. By using private endpoints, organizations can enhance their security posture, ensuring that data communication is restricted to trusted private networks and significantly reducing the attack surface.

### Fix - Buildtime

*Terraform*

To comply with the policy, ensure that your Azure MySQL Flexible Server is configured with a private endpoint. This involves creating a `private_endpoint_connection` block within your `azurerm_mysql_flexible_server` resource to secure the server's connection and ensure it does not expose any public IP addresses.

[source,go]
----
resource "azurerm_mysql_flexible_server" "example" {
  name                = "example"
  ...
}

+ resource "azurerm_private_endpoint" "example" {
+   ...
+   private_service_connection {
+     ...
+     private_connection_resource_id = azurerm_mysql_flexible_server.example.id
+   }
+ }
----



---

## PostgreSQL Flexible Server not configured with private endpoint

**Prisma Cloud Policy ID:** 

**Checkov ID:** 

**Severity:** MEDIUM

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

The policy checks whether PostgreSQL Flexible Server instances are configured with a private endpoint. A private endpoint allows secure access to the database server over a private network instead of the public internet.

Not configuring the PostgreSQL Flexible Server with a private endpoint can expose the database to unauthorized access and vulnerabilities. This creates a significant security risk as sensitive data may be accessible to potential attackers who could exploit the public endpoint. Utilizing a private endpoint helps to isolate the database from the public internet, thereby enhancing security and reducing the attack surface.

### Fix - Buildtime

*Terraform*

Ensure that your PostgreSQL Flexible Server is configured with a private endpoint. This can be done by adding a `azurerm_private_endpoint` block that is connected to the `azurerm_postgresql_flexible_server` resource.

[source,go]
----
resource "azurerm_postgresql_flexible_server" "example" {
  name                = "example"
  ...
}

+ resource "azurerm_private_endpoint" "example" {
+   ...
+   private_service_connection {
+     ...
+     private_connection_resource_id = azurerm_postgresql_flexible_server.example.id
+   }
+ }
----



---

## Backend of the API management system does not utilize HTTPS

**Prisma Cloud Policy ID:** bd236c38-9ebd-406b-af21-c1147994fb00

**Checkov ID:** CKV_AZURE_215

**Severity:** HIGH

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

This policy, identified by CKV_AZURE_215, falls under the category of encryption checks. It is verifying that the API management backend is using HTTPS protocol for communication and connectivity. 

Why is this important? HTTPS ensures that all data communication between the client and server is encrypted and secure. Using unsecured protocols like HTTP can expose sensitive data to potential eavesdropping, manipulation, or cyberattacks. Implementing HTTPS is a basic yet essential step in maintaining security and safeguarding data in transit, hence non-compliance with this policy might lead to potential security risks.

### Fix - Buildtime

*Terraform*

* *Resource:* azurerm_api_management_backend
* *Arguments:* url

To fix this issue, ensure that your API Management Backend uses HTTPS as defined in your Terraform configuration.

[source,go]
----
resource "azurerm_api_management_backend" "example" {
  resource_group_name  = azurerm_resource_group.example.name
  api_management_name = azurerm_api_management.example.name
  title       = "example"
  url         = "https://example.com"
}
----


---

## DenyIntelMode for Azure Firewalls is not set to Deny

**Prisma Cloud Policy ID:** 04bdfe76-d7ba-499b-8fb8-950128fe0882

**Checkov ID:** CKV_AZURE_216

**Severity:** HIGH

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan, ARM

### Description

This policy is checking whether the 'DenyIntelMode' is set to 'Deny' for Azure Firewalls. In an Azure environment, network security is paramount to protect against unauthorized access or security breaches. The 'DenyIntelMode' is a setting in Azure Firewalls which controls network traffic by filtering it against known threat intelligence-based filtering rules. If this setting is not set to 'Deny', it means that the firewall would not block network traffic from malicious IP addresses and domains, potentially introducing serious security risks such as data breaches, DDoS attacks, etc. Therefore, not having 'DenyIntelMode' set to 'Deny' is considered bad and non-compliant with best security practices.

### Fix - Buildtime

*Terraform*

* *Resource:* azurerm_firewall
* *Arguments:* threat_intel_mode

To fix the issue, you should set the `threat_intel_mode` attribute to `Deny` for Azure Firewalls.

[source,go]
----
resource "azurerm_firewall_policy" "example" {
  name                = "example"
  ...
  threat_intel_mode = "Deny"
}
----




---

## Azure Application gateways listener that allow connection requests over HTTP

**Prisma Cloud Policy ID:** f552fc4a-b210-4ec1-adfe-c29350a04f92

**Checkov ID:** CKV_AZURE_217

**Severity:** MEDIUM

**Subtype:** Run,Build

**Frameworks:** Terraform,TerraformPlan

### Description

This policy is checking to ensure that Azure Application Gateways do not allow connection requests over HTTP. HTTP is inherently insecure as it does not encrypt the data being transmitted between clients and servers. This means that data like user credentials, payment details, and other sensitive information can be intercepted and exploited by attackers. Therefore, it's important to only allow connections over HTTPS, which is a secure version of HTTP. HTTPS encrypts all data in transit, protecting it from being viewed by third parties.

### Fix - Buildtime

*Terraform*

* *Resource:* azurerm_application_gateway
* *Arguments:* http_listener.protocol

To fix this issue, you need to enforce HTTPS-only listener on your Azure Application Gateway. This can be achieved by changing the `protocol` field from `Http` to `Https` in your `azurerm_application_gateway` terraform configuration. 

[source,hcl]
----
resource "azurerm_application_gateway" "example" {
  ...
  frontend_port {
    name = "example"
    port = 443
  }

  http_listener {
    name                           = "example"
    frontend_ip_configuration_name = azurerm_public_ip.example.name
    frontend_port_name             = azurerm_application_gateway.example.frontend_port.name
+   protocol                       = "Https"
  }
  ...
}
----



---

## Azure Application Gateway is configured with SSL policy having TLS version 1.1 or lower

**Prisma Cloud Policy ID:** 8bf20934-38d6-419e-9e0e-b0c7b0c1d238

**Checkov ID:** CKV_AZURE_218

**Severity:** LOW

**Subtype:** Run,Build

**Frameworks:** Terraform,TerraformPlan

### Description

This policy is verifying that the Application Gateway in Azure is set to use secure protocols for communication while data is in transit. In short, it is ensuring that encrypted channels are used when data is moved across the network. It's essential for the security of data as unsecured protocols can potentially expose the data to risks such as unauthorized access, data leaks, or privacy breaches. Unencrypted data could be intercepted in transit and viewed or stolen by malicious actors, creating a significant security vulnerability. Therefore, only secure protocols should be used for in-transit communication to protect the data and maintain its confidentiality and integrity.

### Fix - Buildtime

*Terraform*

* *Resource:* azurerm_application_gateway
* *Arguments:* ssl_policy.policy_type

To fix this issue, you need to ensure that your Application Gateway resource is configured to use secure protocols for in transit communication, such as HTTPS. Your Terraform code will need to include a `ssl_policy` block within the `gateway` block, and specify a minimum version of `TLSv1_2`.

[source,hcl]
----
resource "azurerm_application_gateway" "example" {
  name                = "example-appgateway"
  location            = azurerm_resource_group.example.location
  resource_group_name = azurerm_resource_group.example.name

  ssl_policy {
    policy_type          = "Predefined"
    policy_name          = "AppGwSslPolicy20170401"
    disabled_protocols = [
      "TLSv1_0",
      "TLSv1_1",
    ]
  }
  ...
}
----



---

## Azure Firewall does not define a firewall policy

**Prisma Cloud Policy ID:** 51fbbaab-7f40-460f-8d0b-58f013138841

**Checkov ID:** CKV_AZURE_219

**Severity:** MEDIUM

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

This policy verifies whether a firewall policy has been defined on the Azure platform. Not adhering to this policy could potentially expose a network to unauthorized access. This is dangerous because without a firewall policy, there aren't any rules that check the incoming and outgoing network traffic. As a result, this can potentially allow malicious users to access or disrupt services within the network. Hence, it is crucial to define a firewall policy to enhance security and protect the integrity of the network.

### Fix - Buildtime

*Terraform*

* *Resource:* azurerm_firewall
* *Arguments:* firewall_policy_id

To fix this issue, you need to define and associate a firewall policy with your Azure Firewall.

[source,hcl]
----
resource "azurerm_firewall_policy" "example" {
  name                = "example"
  resource_group_name = azurerm_resource_group.example.name
  location            = azurerm_resource_group.example.location

  threat_intelligence_mode = "Alert"
}

resource "azurerm_firewall" "example" {
  name                = "example-firewall"
  location            = azurerm_resource_group.example.location
  resource_group_name = azurerm_resource_group.example.name
+ firewall_policy_id  = azurerm_firewall_policy.example.id

  ip_configuration {
    name                 = "configuration"
    subnet_id            = azurerm_subnet.example.id
    public_ip_address_id = azurerm_public_ip.example.id
  }
}
----



---

## Firewall policy does not have IDPS mode set to deny

**Prisma Cloud Policy ID:** 2d070655-6259-448f-b52a-2cf91a40f443

**Checkov ID:** CKV_AZURE_220

**Severity:** HIGH

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

This policy is assessing whether a firewall policy in Azure has the Intrusion Detection and Prevention System (IDPS) mode set to 'deny'. The IDPS is crucial for network security as it actively monitors for suspicious activities or policy violations and takes steps to prevent them. If the IDPS mode is not set to 'deny', it could leave the network vulnerable to potential threats or attacks. Setting the IDPS mode to 'deny' thus enhances security by automatically blocking any detected intrusions, thereby minimizing potential damage.

### Fix - Buildtime

*Terraform*

* *Resource:* azurerm_firewall_policy
* *Arguments:* intrusion_detection.mode


[source,go]
----
resource "azurerm_firewall_policy" "pass" {
  name                = "pass"
  resource_group_name = azurerm_resource_group.example.name
  location            = azurerm_resource_group.example.location
  intrusion_detection {
+    mode = "Deny"
  }
}----



---

## Event Hub Namespace not using TLS 1.2 or greater

**Prisma Cloud Policy ID:** 1f23b527-2f62-4ebb-bb71-129dc07c07d8

**Checkov ID:** CKV_AZURE_223

**Severity:** HIGH

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

This policy is ensuring that the Event Hub Namespace in Azure is utilizing at least TLS 1.2. TLS 1.2 is a security protocol for encrypting the transmission of data. Using older versions of TLS or other outdated security protocols can make a system more vulnerable to attacks. As such, systems that do not use at least TLS 1.2 are considered to be at a higher security risk.

### Fix - Buildtime

*Terraform*

* *Resource:* azurerm_eventhub_namespace
* *Arguments:* minimum_tls_version

To fix this issue, you should ensure that you use at least TLS 1.2 for Event Hub Namespace. Update the `minimum_tls_version` property in your Terraform code to "1.2".

[source,go]
----
resource "azurerm_eventhub_namespace" "example" {
  name                = "example-namespace"
  location            = azurerm_resource_group.example.location
  resource_group_name = azurerm_resource_group.example.name
  sku                 = "Standard"
  capacity            = "2"
  dedicated_cluster_id   = azurerm_eventhub_cluster.example.id
  auto_inflate_enabled   = true
  maximum_throughput_units = 1

+ minimum_tls_version   = "1.2"
}
----




---

## Ledger feature is disabled on the database

**Prisma Cloud Policy ID:** 2f9894aa-fc83-44ce-94bd-e2815263e0af

**Checkov ID:** CKV_AZURE_224

**Severity:** MEDIUM

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

This policy refers to the enabling of the Ledger feature in Azure databases. The Ledger feature is a way of recording all changes to the data within a database, maintaining a history of all data modifications. This is important for auditing, security, and data recovery purposes. If the Ledger feature is not enabled, it might lead to difficulties in tracking changes, detecting malicious activity, or recovering lost data. Therefore, it's bad practice not to activate this feature due to the potential security risks and data management issues.

### Fix - Buildtime

*Terraform*

* *Resource:* azurerm_mssql_database
* *Arguments:* ledger_enabled

To fix this issue, you have to modify the `azurerm_mssql_database` resource in the Terraform code to include the `ledger_enabled` argument and set it to `true`. 

[source,hcl]
----
resource "azurerm_mssql_database" "pass" {
  name           = "example-database"
  ...
+ ledger_enabled = true
}
----



---

## App Service Plan is not zone redundant

**Prisma Cloud Policy ID:** 089b5e2b-1f7b-4d7c-9472-98471c13c382

**Checkov ID:** CKV_AZURE_225

**Severity:** MEDIUM

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

This policy is checking to see if the App Service Plan for Azure is zone redundant. Zone redundancy means that the application's resources are distributed across multiple zones, which can protect against failures. If the plan isn't zone redundant, it could be a potential vulnerability. For instance, if there was an issue in one zone - like a natural disaster, power outage, or hardware failure - and the plan wasn't zone redundant, it could result in an application outage. Thus, not having an App Service Plan that is zone redundant could lead to service interruptions, which could negatively affect user experience, data, and potentially revenue.

### Fix - Buildtime

*Terraform*

* *Resource:* azurerm_service_plan
* *Arguments:* zone_balancing_enabled

To fix this issue, you need to ensure that your App Service Plan is geographically distributed and has a failover policy. This can be achieved by turning on the "zone_balancing_enabled" attribute in your Terraform configuration.

[source,hcl]
----
resource "azurerm_service_plan" "pass" {
  name                   = "example"
  resource_group_name    = azurerm_resource_group.example.name
  location               = azurerm_resource_group.example.location
  os_type                = "Linux"
  sku_name               = "P1v2"
+ zone_balancing_enabled = true
}
----



---

## Operating system disks are not ephemeral disks

**Prisma Cloud Policy ID:** 4c01c94c-8a64-4741-8a6f-a79e3ab75bd2

**Checkov ID:** CKV_AZURE_226

**Severity:** MEDIUM

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

This policy checks if ephemeral disks are being used for Operating System (OS) disks in Azure. The use of ephemeral disks for OS disks has several benefits including improved read/write speeds and reduced costs, as they are directly attached to the virtual machine and are not billed separately. Not using ephemeral disks could lead to slower application performance and increased costs.

### Fix - Buildtime

*Terraform*

* *Resource:* azurerm_kubernetes_cluster
* *Arguments:* default_node_pool.os_disk_type

To fix the issue, you should use ephemeral disks for OS disks in your Kubernetes configuration. This would mean using the azure provider in your Terraform plan to ensure that you are specifying the OS disk to be ephemeral.

[source,hcl]
----
resource "azurerm_kubernetes_cluster" "example" {
  ...
  default_node_pool {
    ...
    os_disk_type = "Ephemeral"
    ...
  }
  ...
}
----




---

## AKS cluster not encrypting temp disks, caches, and data flows

**Prisma Cloud Policy ID:** 3947af44-d2bf-4ae3-9d14-3543388a26ec

**Checkov ID:** CKV_AZURE_227

**Severity:** HIGH

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

This policy checks to verify if the Azure Kubernetes Service (AKS) cluster encrypts temporary disks, caches, and data flows. It's bad not to have encryption because it can lead to unauthorized data access or data loss. Encrypting these disk resources ensures that all data is unreadable by anyone without the correct encryption key, thereby mitigating risks related to data confidentiality and integrity. Without such a policy in place, sensitive data might be exposed to potential threats, making the system vulnerable to harmful security breaches.

### Fix - Buildtime

*Terraform*

* *Resource:* azurerm_kubernetes_cluster
* *Arguments:* default_node_pool.enable_host_encryption


[source,go]
----
resource "azurerm_kubernetes_cluster" "example" {
  ...
  default_node_pool {
+   enable_host_encryption = true
    ...
  }
}
----



---

## Azure Event Hub Namespace is not zone redundant

**Prisma Cloud Policy ID:** 950ce5b8-656c-4e0f-9555-85110cc0cbbd

**Checkov ID:** CKV_AZURE_228

**Severity:** MEDIUM

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

This policy is checking to ensure that an Azure Event Hub Namespace is set to be zone redundant. Zone redundancy means that data is replicated in multiple availability zones for backup and recovery purposes. If the Event Hub Namespace is not set to be zone redundant, it means that any localized glitch or failure in one zone could result in data loss or application unavailability, therefore leading to potential disruption in service. This can be extremely problematic, especially for mission-critical applications where continuous availability and data integrity are of utmost importance. To prevent this risk, it's essential to ensure redundancy across multiple zones.

### Fix - Buildtime

*Terraform*

* *Resource:* azurerm_eventhub_namespace
* *Arguments:* zone_redundant

Make the Azure Event Hub Namespace zone redundant. 

[source,go]
----
resource "azurerm_eventhub_namespace" "example" {
  name = "example-namespace"
  location = "West US 2"
  resource_group_name = azurerm_resource_group.example.name
  sku = "Standard"
+ zone_redundant = true
}
----



---

## Azure SQL Database Namespace is not zone redundant

**Prisma Cloud Policy ID:** 91bd3941-951c-419c-8fc8-1f5fdfa78af1

**Checkov ID:** CKV_AZURE_229

**Severity:** HIGH

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

This policy is verifying whether the Azure SQL Database Namespace is zone redundant. Zone redundancy is a crucial factor in ensuring high availability and disaster recovery if a zone failure occurs. When an Azure SQL Database namespace is not zone redundant, it may lead to potential data loss or unavailability in case of a zone-wide issue in Azure. Thus, to prevent any disruptions in service or data loss, it's essential to have this redundancy setup.

### Fix - Buildtime

*Terraform*

* *Resource:* azurerm_mssql_database
* *Arguments:* zone_redundant

To fix this issue, you need to set the `zone_redundant` parameter to `true` within the `azurerm_mssql_database` resource section of your Terraform code.

[source, go]
----
resource "azurerm_mssql_database" "example" {
  name                = "example-sql-db"
  resource_group_name = azurerm_resource_group.example.name
  server_name         = azurerm_sql_server.example.name
  location            = azurerm_resource_group.example.location
  edition             = "Standard"
  collation           = "SQL_Latin1_General_CP1_CI_AS"
  max_size_bytes      = "1073741824"
  zone_redundant      = true
}
----



---

## Standard Replication is not enabled

**Prisma Cloud Policy ID:** 67a06800-77a3-4497-9e11-b5a2a8e35de8

**Checkov ID:** CKV_AZURE_230

**Severity:** HIGH

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

This policy checks if Standard Replication is enabled. Standard Replication refers to the mechanism of storing multiple copies of data across regions to ensure their durability and availability. If this is not enabled, it can potentially lead to data loss in case of regional failures, compromising important business information and processes. Therefore, enabling Standard Replication is important for robust data recovery and backup strategies.

### Fix - Buildtime

*Terraform*

* *Resource:* azurerm_redis_cache
* *Arguments:* sku_name

To fix this issue, you need to set the `sku_name` attribute of the `azurerm_redis_cache` resource to `Standard` or `Premium`.

[source,hcl]
----
resource "azurerm_redis_cache" "example" {
  name                = "example"
  ...
  sku_name                 = "Standard"
}
----



---

## App Service Environment is not zone redundant

**Prisma Cloud Policy ID:** 0da2edec-f295-4452-8312-47912edfb1c8

**Checkov ID:** CKV_AZURE_231

**Severity:** MEDIUM

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

This policy is designed to verify if the App Service Environment is zone redundant. Zone redundancy refers to the distribution of resources across different geographical zones to ensure business continuity and disaster recovery. A lack of zone redundancy could lead to service disruptions if the zone hosting the App Service Environment faces any unexpected issues such as outages or natural disasters. Therefore, it's crucial to establish zone redundancy to prevent service availability issues and potential data loss.

### Fix - Buildtime

*Terraform*

* *Resource:* azurerm_app_service_environment_v3
* *Arguments:* zone_redundant

To fix this issue, you need to enable zone redundancy for the App Service Environment by setting the `zone_redundant` attribute to `true`. 

[source,hcl]
----
resource "azurerm_app_service_environment_v3" "example" {
  name                = "example-ase"
  // ...
  zone_redundant = true
}
----



---

## Non-Critical System Pods Run on System Nodes

**Prisma Cloud Policy ID:** 80543338-b3a9-4128-b8da-ff20617fa340

**Checkov ID:** CKV_AZURE_232

**Severity:** HIGH

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

This policy checks to ensure that only critical system pods are running on system nodes in a Kubernetes environment on Azure. This is important because allowing non-critical pods to run on system nodes can introduce security vulnerabilities, potential performance issues, and a decrease in reliability. If a non-critical pod is compromised, it could potentially impact the critical system pods by using up system resources or creating other issues due to cohabitation. As such, following this policy aids in ensuring system stability and security.

### Fix - Buildtime

*Terraform*

* *Resource:* azurerm_kubernetes_cluster
* *Arguments:* default_node_pool.only_critical_addons_enabled

To fix this issue, you need to ensure that only critical system pods are allowed to run on your system nodes. You can do this by adding the Pod Tolerations and Node Affinity settings.

[source,hcl]
----
resource "azurerm_kubernetes_cluster" "pass" {
  name                      = "example"

  default_node_pool {
    name                         = "defaultpool"
+   only_critical_addons_enabled = true
  }
}
----




---

## Azure Container Registry (ACR) not zone redundant

**Prisma Cloud Policy ID:** 9a454dce-8942-4afd-8351-44b68634ef01

**Checkov ID:** CKV_AZURE_233

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

This policy checks to ensure that the Azure Container Registry (ACR) is zone redundant, ensuring resource distribution across multiple zones within the same region. Zone redundancy is important as it guarantees high availability and resilience during zone-wide failures. Without zone redundancy, ACR may experience unavailability during zone-specific issues occur, disrupting services relying on it and potentially leading to substantial business disruptions.

### Fix - Buildtime

*Terraform*

* *Resource:* azurerm_container_registry
* *Arguments:* zone_redundancy_enabled

To fix this issue, in your Azure Container Registry (ACR) resource, set the zone_redundancy_enabled attribute to true.

[source,go]
----
resource "azurerm_container_registry" "acr" {
  ...
  sku                 = "Premium"
  ...
  georeplications {
    ...
    zone_redundancy_enabled = true
  }
}
----

This code enables Azure Container Registry (ACR) zone redundancy, by configuring the zone_redundancy_enabledsetting to 'true'. ACR data will be replicated across different zones within the region, providing highavailability and durability.


---

## Azure Microsoft Defender for Cloud set to Off for Resource Manager

**Prisma Cloud Policy ID:** 26ae483e-0df3-4721-833a-c2facfb4d2f2

**Checkov ID:** CKV_AZURE_234

**Severity:** MEDIUM

**Subtype:** Run,Build

**Frameworks:** Terraform,TerraformPlan

### Description

This policy checks to ensure that Azure Defender for the cloud is enabled for the Resource Manager. Azure Defender is a key security feature that provides threat protection for workloads across Azure, on-premises, and other cloud environments. The Resource Manager, being a central management component, must have Azure Defender enabled to prevent the risk of unauthorized access and potential harm to resources. Failure to do so increases the risk of potential threats and cyber attacks.

### Fix - Buildtime

*Terraform*

* *Resource:* azurerm_security_center_subscription_pricing
* *Arguments:* resource_type, tier


[source,go]
----
resource "azurerm_security_center_subscription_pricing" "example" {
  tier          = "Standard"
  resource_type = "Arm"
  ...
}
----

This code enables Azure Defender for Cloud, which is a cloud native security service, for the Resource Manager. Once enabled, Azure Defender extends Azure Security Center's capabilities to include workloads hosted within Azure Resource Manager.


---

## Azure Container Instance environment variable with regular value type

**Prisma Cloud Policy ID:** 743e8910-6a4c-466c-8ba2-d9c207a5efe6

**Checkov ID:** CKV_AZURE_235

**Severity:** LOW

**Subtype:** Run,Build

**Frameworks:** Terraform,TerraformPlan

### Description

This policy checks for Azure Container Instances (ACI) instances where environment variables are configured with regular values instead of using the secure values property.
Objects with secure values are designed to safeguard sensitive information such as passwords or keys for your application. Using secure values for environment variables is a more secure and flexible practice compared to embedding them in your container's image.

### Fix - Buildtime

*Terraform*

* *Resource:* azurerm_container_group
* *Arguments:* environment_variables

To fix this issue, ensure that environment variables in your Azure container are securely configured, avoiding the use of regular environment variables. Consider using 'secure_environment_variables' or alternative methods to enhance the security of your environment variables. It is recommended to specify the 'secureValue' property instead of the regular 'value' for the variable's type.

[source,go]
----
resource "azurerm_container_group" "fail_1" {
  ...

  init_container {
    ...
-    environment_variables = {
-      ENV_INIT_FAIL_1 = random_string.pud-random-str
-    }
 }
}
----



---

## Azure Cognitive Services account configured with local authentication

**Prisma Cloud Policy ID:** ff44b578-28d0-4d0f-a747-f4efe4e25e59

**Checkov ID:** CKV_AZURE_236

**Severity:** LOW

**Subtype:** Run,Build

**Frameworks:** Terraform,TerraformPlan

### Description

This policy checks whether local authentication is disabled in Azure Cognitive Services accounts. Local authentication, when enabled, allows any authenticated user to make changes, regardless of location. This can be risky because it doesn't enforce additional security measures beyond basic authentication, and can potentially lead to unauthorized access, data breaches, and other security issues. Disabling local authentication strengthens security by requiring users to utilize more secure methods.

### Fix - Buildtime

*Terraform*

* *Resource:* azurerm_cognitive_account
* *Arguments:* local_auth_enabled

Set the `local_auth_enabled` parameter to false for the cognitive services resource.

[source,go]
----
resource "azurerm_cognitive_account" "example" {
  ...
+  local_auth_enabled = false
}
----

*ARM*

* *Resource:* Microsoft.CognitiveServices/accounts
* *Arguments:* disableLocalAuth

Set the `disableLocalAuth` parameter to `True` for the cognitive services resource.

[source,yaml]
----
{
  ...
  "resources": [
    {
      "type": "Microsoft.CognitiveServices/accounts",
      "kind": "CognitiveServices",
      ...
      "properties": {
+        "disableLocalAuth": True
      }
    }
  ]
}
----


---

## Azure Container Registry dedicated data endpoint is disabled

**Prisma Cloud Policy ID:** 28f35a89-ce8c-4423-a057-6101244ffb49

**Checkov ID:** CKV_AZURE_237

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

This policy checks whether dedicated data endpoints are enables in Azure. Dedicated data endpoints enhance security by directing data connections through private IPs within your virtual network. Disabled endpoints expose data to the public internet, increasing the risk of interception or breaches. Enabling dedicated data endpoints strengthens your security posture.

### Fix - Buildtime

*Terraform*

* *Resource:* azurerm_container_registry
* *Arguments:* data_endpoint_enabled

Enable the dedicated data endpoints to limit data traffic to private IP addresses in your virtual network.

[source,go]
----
resource "azurerm_container_registry" "example" {
  ...
+  data_endpoint_enabled = true
}
----


---

## Azure Cognitive Services account is not configured with managed identity

**Prisma Cloud Policy ID:** 041ba0a8-ee0c-4bc7-91ed-4e244be5e086

**Checkov ID:** CKV_AZURE_238

**Severity:** INFO

**Subtype:** Run,Build

**Frameworks:** Terraform,TerraformPlan,ARM,Bicep

### Description

Configuring Azure Cognitive Services accounts with a managed identity enhances security by eliminating the need to store credentials in code or configuration files. It also provides seamless integration with other Azure services and simplifies the management of credentials.

### Fix - Buildtime

*Terraform*

* *Resource:* azurerm_cognitive_account
* *Arguments:* identity.type

To fix this issue, ensure that your Azure Cognitive Services account is configured with a managed identity in your Terraform configuration.

[source,go]
----
resource "azurerm_cognitive_account" "example" {
  ...
  identity {
+    type = "SystemAssigned"
  }
}
----

*ARM*

* *Resource:* Microsoft.CognitiveServices/accounts
* *Arguments:* identity.type

To fix this issue, ensure that your Azure Cognitive Services account is configured with a managed identity in your ARM configuration.

[source,json]
----
{
    "resources": [
        {
            "type": "Microsoft.CognitiveServices/accounts",
            ...
            "identity": {
+                "type": "SystemAssigned"
            },
        }
    ]
}
----

---

## Azure Synapse workspace administrator login password exposed

**Prisma Cloud Policy ID:** 183798ac-ef49-4e47-b192-e685fd7ddb2b

**Checkov ID:** CKV_AZURE_239

**Severity:** MEDIUM

**Subtype:** Build

**Frameworks:** Terraform, Terraform Plan, ARM, Bicep

### Description

This policy detects whether the administrator login password for an Azure Synapse workspace is exposed, checking for any instances where the password might be publicly accessible or improperly stored. Keeping administrator credentials secure is essential for maintaining the overall security and integrity of the Azure environment. Exposing such sensitive information can lead to unauthorized access, data breaches, and potential misuse of resources.

### Fix - Buildtime

Inject the administrator login password securely in your configuration instead of hardcoding it to fix the issue where an Azure Synapse Workspace password is exposed.

*Terraform*

* *Resource:* azurerm_synapse_workspace
* *Arguments:* sql_administrator_login_password

This example shows the Terraform configuration for an Azure Synapse workspace with the `sql_administrator_login` and `sql_administrator_login_password` attributes removed to avoid hardcoding sensitive information.


[source,go]
----
resource "azurerm_synapse_workspace" "example" {
  ...

-  sql_administrator_login              = "sqladminuser"
-  sql_administrator_login_password     = "H@Sh1CoR3!"
}
----


*ARM*

* *Resource:* Microsoft.Synapse/workspaces
* *Arguments:* sqlAdministratorLoginPassword

This example shows the ARM template configuration for an Azure Synapse workspace with the `sqlAdministratorLogin` and `sqlAdministratorLoginPassword` properties removed to prevent hardcoding sensitive information.

[source,json]
----
{
  ...
  "resources": [
    {
      "type": "Microsoft.Synapse/workspaces",
      ...
      "properties": {
-        "sqlAdministratorLogin": "sqladminuser",
-        "sqlAdministratorLoginPassword": "H@Sh1CoR3!",
----


---

## Azure Machine learning workspace is not configured with private endpoint

**Prisma Cloud Policy ID:** a8e6f787-f937-42eb-9f71-ffc4cb17ba8a

**Checkov ID:** CKV_AZURE_239

**Severity:** MEDIUM

**Subtype:** Build

**Frameworks:** ARM,Bicep

### Description

This policy detects whether an Azure Machine Learning workspace is configured with a private endpoint. Configuring a private endpoint for the Azure Machine Learning workspace is recommended to enhance security by restricting network access and preventing public internet access to the workspace.

### Fix - Buildtime

*ARM*

* *Resource:* Microsoft.MachineLearningServices/workspaces
* *Arguments:* managedNetwork.outboundRules

Configure the Azure Machine Learning workspace to use a private endpoint. To achieve this, add an outboundRule with the type set to PrivateEndpoint. This effectively directs traffic to the workspace solely through the secure private network connection.

[source,json]
----
{
    "$schema": "https://schema.management.azure.com/schemas/2019-04-01/deploymentTemplate.json#",
    "contentVersion": "1.0.0.0",
    "resources": [
      {
        "type": "Microsoft.MachineLearningServices/workspaces",
        "apiVersion": "2022-12-01",
        "name": "fail1",
        "location": "West US",
        "properties": {
          "managedNetwork": {
            "outboundRules": {
                "rule1": {
+                    "type": "PrivateEndpoint"
                }
            }
          }
        }
      }
    ]
  }
----


---

## Azure Synapse Workspace not encrypted with a Customer Managed Key (CMK)

**Prisma Cloud Policy ID:** 5e212f99-d52c-4546-b498-4ba6043ddaa2

**Checkov ID:** CKV_AZURE_240

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform, TerraformPlan, ARM, Bicep

### Description

This policy detects whether an Azure Synapse Workspace is encrypted with a CMK. Ensuring encryption with a CMK is crucial because it grants organizations greater control over the encryption keys used to protect their data. Using a CMK enhances security by allowing key rotation, revocation, and the ability to use an organization's own key management policies. This strengthens data protection within the Synapse Workspace. Unencrypted Synapse Workspaces pose a significant security risk. Sensitive data stored and processed within them is potentially exposed to unauthorized access and data breaches.

### Fix - Buildtime

*Terraform*

* *Resource:* azurerm_synapse_workspace
* *Arguments:* customer_managed_key/key_name

Secure your Azure Synapse Workspace data by enabling CMK encryption. Enable CMK encryption for your Azure Synapse Workspace by adding a `customer_managed_key` parameter to your `azurerm_synapse_workspace` resource.

In this example, CMK encryption in configured for your Azure Synapse Workspace within a Terraform template.


[source,go]
----
resource "azurerm_synapse_workspace" "example" {
  ...

+  customer_managed_key {
+    key_name           = "exKey"
+    ...
+  }
}
----

*ARM*

* *Resource:* Microsoft.Synapse/workspaces
* *Arguments:* encryption

In this example, an `encryption` property is added within the `Microsoft.Synapse/workspaces` resource definition of the JSON template. This encryption property will house the configuration for the CMK, significantly enhancing data security within the workspace.

[source,json]
----
{
  "type": "Microsoft.Synapse/workspaces",
  ...
  "properties": {
+    "encryption": {
+      "cmk": {
+        ...
+      }
+    },
    ...
  }
}
----


---

## Azure Synapse SQL pool not encrypted

**Prisma Cloud Policy ID:** a63251ce-dda8-406f-92b0-2adb43767a15

**Checkov ID:** CKV_AZURE_241

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform, TerraformPlan

### Description

This policy detects whether Synapse SQL pools in Microsoft Azure are unencrypted. Encryption is vital for protecting sensitive data from unauthorized access and breaches. By enforcing encryption, this policy safeguards the confidentiality and integrity of the data stored within the SQL pools. Without encryption, data becomes vulnerable to cyberattacks, potentially leading to data leaks, financial losses, and reputational damage.

### Fix - Buildtime

*Terraform*

* *Resource:* azurerm_synapse_sql_pool
* *Arguments:* data_encrypted

Enable encryption for your Azure Synapse SQL pool: Set the `data_encrypted` property to `true` within the corresponding `azurerm_synapse_sql_pool` resource definition.

To fix this issue, ensure that `data_encrypted` is set to `true` for your `azurerm_synapse_sql_pool` resource.

[source,go]
----
resource "azurerm_synapse_sql_pool" "example" {
  ...
+  data_encrypted = true
}
----


---

## Azure Synapse Spark Pool not using isolated compute

**Prisma Cloud Policy ID:** 727c6eb8-2516-43a2-8693-68e81da08258

**Checkov ID:** CKV_AZURE_242

**Severity:** INFO

**Subtype:** Build

**Frameworks:** Terraform, TerraformPlan, ARM, Bicep

### Description

This policy detects whether isolated compute is disabled for Synapse Spark pools in Azure. Isolated compute utilizes dedicated resources that are not shared with other customers. This isolation minimizes data breach and unauthorized access risks, enhancing security for your Spark pools. Enabling isolated compute is crucial for maintaining high security standards, especially when handling sensitive data or running critical applications within Synapse Spark pools.

### Fix - Buildtime

*Terraform*

* *Resource:* azurerm_synapse_spark_pool
* *Arguments:* compute_isolation_enabled

Enable isolated compute in your Azure Synapse Spark pool: Set the compute_isolation_enabled property to true in the pool's configuration.

[source,go]
----
resource "azurerm_synapse_spark_pool" "example" {
  ...
  compute_isolation_enabled = true
}
----


*ARM*

* *Resource:* Microsoft.Synapse/workspaces/bigDataPools
* *Arguments:* properties/isComputeIsolationEnabled

In this example, the `properties/isComputeIsolationEnabled` property is set to `true` within the `properties` section of the `Microsoft.Synapse/workspaces/bigDataPools` resource definition.

[source,json]
----
{
  ...
  "resources": [
    {
      "type": "Microsoft.Synapse/workspaces/bigDataPools",
      ...
      "properties": {
        ...
        "isComputeIsolationEnabled": true,
      }
    }
  ]
}
----



---

## Local users used for Azure Storage

**Prisma Cloud Policy ID:** dfbe5100-a365-4a05-9da2-c136f8dfd9e6

**Checkov ID:** CKV_AZURE_244

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

This policy detects whether local users are used within Azure Storage accounts. Local users can pose a security risk as they may have direct access to the storage account, which could lead to unauthorized data access or compromise if their credentials are exposed or not managed securely. The best practice is to use Azure Active Directory (AD) identities or managed identities for access control. Azure AD offers advanced security features, centralized management, and stronger authentication methods, reducing the risk of unauthorized access compared to local users, which rely solely on static credentials.

### Fix - Buildtime

*Terraform*

* *Resource:* azurerm_storage_account
* *Arguments:* local_user_enabled

Use Azure Active Directory or other centralized identity management solutions to control access to Azure Storage accounts. Relying on Azure AD reduces the dependency on static credentials. Avoid using local users, as they depend on static credentials, which can be less secure and harder to manage.

In this example, the configuration of the Azure Storage account is modified to disable the use of local users by switching the `local_user_enabled` setting from `true` to `false`, ensuring the use of centralized identity management.

[source,go]
----
resource "azurerm_storage_account" "fail" {
  ...
-  local_user_enabled       = true
+  local_user_enabled       = false
}
----



---

## Azure Container Instance is not configured with virtual network

**Prisma Cloud Policy ID:** d480c1d2-06b3-4e53-81c9-a21ed83cb5fc

**Checkov ID:** CKV_AZURE_245

**Severity:** LOW

**Subtype:** Run,Build

**Frameworks:** Terraform,Terraform Plan

### Description

This policy detects whether Azure Container Instances (ACI) are configured with a virtual network. When ACIs are not deployed within a virtual network, they become publicly accessible, creating a security risk as they are directly exposed to the internet. To mitigate this risk, it is strongly recommended to configure all your container instances within a virtual network. By doing so, you establish a secure and isolated environment where your containers can communicate securely with other resources within the virtual network, preventing potential unauthorized access.

### Fix - Buildtime

*Terraform*

* *Resource:* azurerm_container_group
* *Arguments:* ip_address_type

To remediate this issue, set the `ip_address_type`` attribute to Private or None in your Terraform configuration.

Example:

[source,go]
----
resource "azurerm_container_group" "example" {
  ...
-  ip_address_type = "Public"
+  ip_address_type = "Private"
}
----


---

## Azure AKS cluster HTTP application routing enabled

**Prisma Cloud Policy ID:** 0429670c-5d2d-4d0f-ab33-59eb5e000305

**Checkov ID:** CKV_AZURE_246

**Severity:** LOW

**Subtype:** Run,Build

**Frameworks:** Terraform,Terraform Plan

### Description

This policy detects whether ingress controllers in AKS clusters are configured to allow HTTP application routing. While convenient for development and testing within your AKS clusters, enabling HTTP application routing for production deployments can introduce security risks. Because publicly accessible DNS names are automatically created for application endpoints, using HTTP instead of HTTPS for these endpoints could expose sensitive data, as HTTP traffic is not encrypted.

### Fix - Buildtime

*Terraform*

* *Resource:* azurerm_kubernetes_cluster
* *Arguments:* http_application_routing_enabled

To mitigate this issue, set the `http_application_routing_enabled`` attribute to false in your Terraform configuration.

Example:

[source,go]
----
resource "azurerm_kubernetes_cluster" "example" {
  ...
-  http_application_routing_enabled = true
+  http_application_routing_enabled = false
}
----


---

## Azure Cognitive Services account hosted with OpenAI is not configured with data loss prevention

**Prisma Cloud Policy ID:** 4c4ae367-8609-4b55-ac11-e9d52849658a

**Checkov ID:** CKV_AZURE_247

**Severity:** HIGH

**Subtype:** Run,Build

**Frameworks:** Terraform,TerraformPlan

### Description

Azure Cognitive Services accounts hosted with OpenAI lacking data loss prevention settings risk unauthorized data exfiltration. This misconfiguration allows sensitive data processed by the service to be sent to unintended destinations.

OpenAI-hosted Azure Cognitive Services utilize outbound network connections. Without data loss prevention enabled, these connections are unrestricted, creating an opportunity for malicious actors to exploit misconfigured settings and exfiltrate sensitive data. An attacker could potentially leverage this to gain access to confidential information.

The impact of this misconfiguration includes data breaches, regulatory non-compliance, and reputational damage. Implementing data loss prevention is crucial for maintaining data confidentiality and integrity, minimizing the risk of sensitive information leakage.

To mitigate this risk, explicitly configure allowed outbound URLs within the Azure Cognitive Services account's data loss prevention settings. Restrict access only to trusted domains, regularly review and update these settings, and enforce the principle of least privilege to limit potential exposure.

### Fix - Buildtime

*Terraform*

Ensure that your Azure Cognitive Services has the  `outbound_network_access_restricted` argument set to `true` and has valid `fqdns`.

[source,go]
----
resource "azurerm_cognitive_account" "example" {
  ...
  kind                = "OpenAI"

+  outbound_network_access_restricted = true  # Restricted outbound
+  fqdns = ["openai.example.com"]  # Valid FQDN
}
----



---

## Azure Batch Account configured with overly permissive network access

**Prisma Cloud Policy ID:** ea27ffec-c8ba-4dbb-95e4-159b5350c94f

**Checkov ID:** CKV_AZURE_248

**Severity:** HIGH

**Subtype:** Run,Build

**Frameworks:** Terraform,TerraformPlan,ARM,Bicep

### Description

Azure Batch Accounts with unrestricted network access are vulnerable to unauthorized access and compromise. Publicly accessible Batch Accounts allow any entity to connect and potentially execute malicious code or exfiltrate data.

Azure Batch Accounts misconfiguration exposes the account to attacks from untrusted IPs. Malicious actors could exploit this open access to deploy malware, access sensitive data, or perform denial-of-service attacks. Restricting access mitigates these risks significantly.

The impact of this misconfiguration could include data breaches, unauthorized resource consumption, and service disruptions. Enforcing restricted network access ensures only authorized entities can interact with the Batch Account, enhancing security posture and reducing the attack surface.

Implement network restrictions using either an IP firewall to allow only specific IP addresses or address ranges, or by integrating with a Virtual Network for enhanced security. Regularly review and update these allowed IP addresses and Virtual Network configurations to maintain optimal security.

### Fix - Buildtime

*Terraform*

Ensure your Azure Batch account does not have public network access enabled by setting `public_network_access_enabled` to false and do not set `default_action` to `allow`.

[source,go]
----
resource "azurerm_batch_account" "example" {
  ...
-  public_network_access_enabled       = true
+  public_network_access_enabled       = false
  network_profile {
    account_access {
-      default_action = "allow"
    }
  }
}
----

*ARM*

Ensure your Azure Batch account does not have public network access enabled by setting `publicNetworkAccess` to disabled and do not set `defaultAction` to allow.

[source,json]
----
{
  ...
  "resources": [
    {
      "type": "Microsoft.Batch/batchAccounts",
      "apiVersion": "2024-02-01",
      "name": "example",
      "properties": {
-        "publicNetworkAccess": "Enabled",
        "networkProfile": {
          "accountAccess": {
-            "defaultAction": "Allow"
          }
        }
      }
    }
  ]
}
----



---

## Azure Storage Sync Service configured with overly permissive network access

**Prisma Cloud Policy ID:** ddf89efb-979f-412d-8e62-5ffa8d388e2c

**Checkov ID:** CKV_AZURE_250

**Severity:** HIGH

**Subtype:** Run,Build

**Frameworks:** Terraform,TerraformPlan

### Description

Azure Storage Sync Services with public network access are vulnerable to unauthorized access. Malicious actors could exploit this misconfiguration to gain entry and potentially compromise the entire network.

The Storage Sync Service manages registered servers and sync groups. Public network access exposes the service to brute-force attacks and other exploitation attempts from untrusted IPs. This bypasses network security controls, increasing the risk of data breaches and lateral movement within the environment.

Compromise could lead to data exfiltration, service disruption, and significant financial losses. Restricting network access to authorized entities only, using private endpoints, minimizes the attack surface and improves the overall security posture.

Implement private endpoints for Storage Sync Services. Restrict network access to only trusted IP addresses or virtual networks. Regularly review and update network configurations to maintain a strong security posture and prevent unauthorized access.

### Fix - Buildtime

*Terraform*

Ensure that the `incoming_traffic_policy` for your Azure Storage Sync Service is configured with the least privilege network access and not set to `AllowAllTraffic`.

[source,go]
----
resource "azurerm_storage_sync" "example" {
  ...
-  incoming_traffic_policy = "AllowAllTraffic"
}
----



---

## Azure VM disk configured with public network access

**Prisma Cloud Policy ID:** fa6e9e09-d02e-418a-a573-baed692391ed

**Checkov ID:** CKV_AZURE_251

**Severity:** HIGH

**Subtype:** Run,Build

**Frameworks:** Terraform,TerraformPlan

### Description

Azure Virtual Machine disks configured with public network access pose a significant security risk. Publicly accessible disks expose sensitive data to unauthorized access and potential breaches.

Azure Virtual Machine disks are storage resources attached to Virtual Machines. Enabling public network access allows any entity on the internet to access these disks, bypassing security controls. Attackers can exploit this misconfiguration to steal data, deploy malware, or gain unauthorized access to the Virtual Machine itself.

The impact of this misconfiguration includes data breaches, unauthorized data modification, and potential system compromise. Restricting access to trusted networks only significantly minimizes these risks. This best practice ensures that only authorized users and services can interact with the disks.

To mitigate this risk, disable public network access for all Azure Virtual Machine disks. Utilize Azure Private Link or other secure network configurations to provide controlled access to necessary resources. Regularly review and audit network configurations to identify and remediate any misconfigurations.

### Fix - Buildtime

*Terraform*

Ensure that the `public_network_access_enabled` setting is set to `false`.

[source,go]
----
resource "azurerm_managed_disk" "fail1" {
  ...
-  public_network_access_enabled = true 
+  public_network_access_enabled = false
}
----



---

## Azure subscriptions with custom roles does not have minimum permissions

**Prisma Cloud Policy ID:** c5aef549-9d4c-4217-a45f-19a9de8b3502

**Checkov ID:** CKV_AZURE_39

**Severity:** HIGH

**Subtype:** Build

**Frameworks:** ARM,Terraform,Bicep,TerraformPlan

### Description

Subscription ownership should not include permission to create custom owner roles.
The principle of least privilege should be followed and only necessary privileges be assigned instead of allowing full administrative access.
Classic subscription admin roles offer basic access management and include Account Administrator, Service Administrator, and Co-Administrators.
We recommend the minimum permissions necessary be given to subscription owner accounts initially.
Permissions can be added as needed by the account holder.
This ensures the account holder cannot perform actions which were not intended.
////

### Fix - Runtime


* CLI Command* 


To provide a list of the role identified, use the following command: `az role definition list`
Check for entries with * assignableScope* of * /* or a * subscription*, and an action of * * * **.
To verify the usage and impact of removing the role identified, use the following command: `az role definition delete --name "rolename"`
////
### Fix - Buildtime


*Terraform* 




*Option 1* 


* *Resource:* azurerm_role_definition
* *Arguments:* actions


[source,go]
----
resource "azurerm_role_definition" "example" {
    name        = "my-custom-role"
    scope       = data.azurerm_subscription.primary.id
    description = "This is a custom role created via Terraform"

    permissions {
    actions     = [
 -    "*"
 +    <selected actions>
     ]
    not_actions = []
    }

    assignable_scopes = [
    "/"
    ]
}
----


*Option 2*


* *Resource:* azurerm_role_definition
* *Arguments:* assignable_scopes


[source,json]
----
resource "azurerm_role_definition" "example" {
    name        = "my-custom-role"
    scope       = data.azurerm_subscription.primary.id
    description = "This is a custom role created via Terraform"
    permissions {
    actions     = [
     "*"
     ]
    not_actions = []
    }

    assignable_scopes = [
+    <narrower scopes than subscriptions>
-    "/"
-   data.azurerm_subscription.primary.id
-   resource.azurerm_subscription.primary.id
    ]
}
----


---

## Azure storage account logging for queues is disabled

**Prisma Cloud Policy ID:** fde9482f-3ac2-43f6-bda2-bf2013074acd

**Checkov ID:** CKV_AZURE_33

**Severity:** INFO

**Subtype:** Build

**Frameworks:** ARM,Terraform,Bicep,TerraformPlan

### Description

The *Azure Queue Storage* service stores messages that may be read by any client with access to the storage account.
A queue may contain an unlimited number of messages, each of which can be up to 64KB in size when using version 2011-08-18 or newer.
*Storage Logging* takes place server-side recording details in the storage account for both successful and failed requests.
These logs allow users to see the details of read, write, and delete operations against the queues.
*Storage Logging* log entries contain the following information about individual requests: timing information, for example start time, end-to-end latency, server latency, authentication details, concurrency information, and the size of request and response messages.
*Storage Analytics* logs contain detailed information about successful and failed requests to a storage service.
This information can be used to monitor individual requests and to diagnose issues with a storage service.
Requests are logged on a best-effort basis.
*Storage Analytics* logging is not enabled by default for your storage account.
////

### Fix - Runtime


* Azure Portal To change the policy using the Azure Portal, follow these steps:* 



. Log in to the Azure Portal at https://portal.azure.com.

. Navigate to * Storage Accounts*.

. Select the specific * Storage Account*.

. From the * Monitoring* (classic) section, select the * Diagnostics logs* (classic) blade.

. Set the * Status* to * On*.

. Select * Queue properties*.

. Navigate to the * Logging* section to enable * Storage Logging for Queue service*.

. Select * Read*, * Write* and * Delete* options.


* CLI Command* 


To enable the * Storage Logging for Queue service*, use the following command: `az storage logging update  --account-name & lt;storageAccountName>  --account-key & lt;storageAccountKey>  --services q  --log rwd  --retention 90 `
////
### Fix - Buildtime


*Terraform* 


* *Resource:* azurerm_storage_account
* *Arguments:* logging + hour_metrics + minute_metrics


[source,go]
----
resource "azurerm_storage_account" "example" {
    name                     = "example"
    resource_group_name      = data.azurerm_resource_group.example.name
    location                 = data.azurerm_resource_group.example.location
    account_tier             = "Standard"
    account_replication_type = "GRS"
    queue_properties  {
+   logging {
        delete                = true
        read                  = true
        write                 = true
        version               = "1.0"
        retention_policy_days = 10
    }
  }
}
----

The *logging* field should be enough to enable logging.
As Terraform apply might fail, it is recommended to also configure the *hour_metrics* and *minute_metrics* fields.


[source,go]
----
+   hour_metrics {
        enabled               = true
        include_apis          = true
        version               = "1.0"
        retention_policy_days = 10
    }
+   minute_metrics {
        enabled               = true
        include_apis          = true
        version               = "1.0"
        retention_policy_days = 10
    }
----


---

## Azure Storage Account 'Trusted Microsoft Services' access not enabled

**Prisma Cloud Policy ID:** 3d8d4e24-1336-4bc1-a1f3-15e680edca07

**Checkov ID:** CKV_AZURE_36

**Severity:** LOW

**Subtype:** Build

**Frameworks:** ARM, Terraform, Bicep, TerraformPlan

### Description

Some Microsoft services that interact with storage accounts operate from networks that cannot be granted access through network rules.
To help this type of service work as intended, you can allow the set of trusted Microsoft services to bypass the network rules.
These services will use strong authentication to access the storage account.
Allowing trusted Microsoft services grants access to the storage account for the following services: Azure Backup, Azure Site Recovery, Azure DevTest Labs, Azure Event Grid, Azure Event Hubs, Azure Networking, Azure Monitor and Azure SQL Data Warehouse (when registered in the subscription).
Turning on firewall rules for a storage account will block access to incoming requests for data, including from other Azure services, such as using the portal and writing logs.
Functionality can be re-enabled.
The customer can get access to services like Monitor, Networking, Hubs, and Event Grid by enabling *Trusted Microsoft Services* through exceptions.
Backup and Restore of Virtual Machines using unmanaged disks in storage accounts with network rules applied is supported by creating an exception.
////

### Fix - Runtime


* Azure Portal To change the policy using the Azure Portal, follow these steps:* 



. Log in to the Azure Portal at https://portal.azure.com.

. Navigate to * Storage Accounts*.

. For each storage account:  a) Navigate to * Settings* menu.
+
b) Click * Firewalls and virtual networks*.
+
c) For selected networks, select * Allow access*.
+
d) Select * Allow trusted Microsoft services to access this storage account*.
+
e) To apply changes,click * Save*.


* CLI Command* 


To update trusted Microsoft services, use the following command:
----
az storage account update
--name & lt;StorageAccountName>
--resource-group & lt;resourceGroupName>
--bypass AzureServices
----
////
### Fix - Buildtime


*Terraform* 


* *Resource:*  azurerm_storage_account  azurerm_storage_account_network_rules
* *Arguments:* bypass


[source,go]
----
resource "azurerm_storage_account" "example" {
    ...
+   bypass                     = ["AzureServices"]
    }
}
----



---

## Azure PostgreSQL Database Server 'Allow access to Azure services' enabled

**Prisma Cloud Policy ID:** 492e32db-49f1-495d-90f8-d1f84662d210

**Checkov ID:** 

**Severity:** INFO

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

When 'Allow access to Azure services' settings are enabled, PostgreSQL Database server will accept connections from all Azure resources as well as from other subscription resources.
It is recommended to use firewall rules or VNET rules to allow access from specific network ranges or virtual networks.
////

### Fix - Runtime


* In Azure Console* 



. Login to Azure console

. Navigate to 'Azure Database for PostgreSQL servers' dashboard

. Select the reported PostgreSQL server

. Go to 'Connection security' under 'Settings'

. Select 'No' for 'Allow access to Azure services' under 'Firewall rules'

. Click on 'Save'
////

### Fix - Buildtime


*Terraform* 




[source,go]
----
resource "azurerm_resource_group" "example" {
  name     = "example-resources"
  location = "West Europe"
}

resource "azurerm_sql_server" "sql_server_good" {
  name                         = "mysqlserver"
  resource_group_name          = azurerm_resource_group.example.name
  location                     = "West US"
  version                      = "12.0"
  administrator_login          = "4dm1n157r470r"
  administrator_login_password = "4-v3ry-53cr37-p455w0rd"
}

resource "azurerm_sql_firewall_rule" "firewall_rule_good" {
  name                = "FirewallRule1"
  resource_group_name = azurerm_resource_group.example.name
  server_name         = azurerm_sql_server.sql_server_good.name
  start_ip_address    = "10.0.17.62"
  end_ip_address      = "10.0.17.62"
}
----


---

## Azure Application Gateway Web application firewall (WAF) policy rule for Remote Command Execution is disabled

**Prisma Cloud Policy ID:** 0550cb51-be87-48c6-af1a-2bd1f91b8d91

**Checkov ID:** CKV_AZURE_135

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

Using a vulnerable version of Apache Log4j library might enable attackers to exploit a Lookup mechanism that supports making requests using special syntax in a format string which can potentially lead to a risky code execution, data leakage and more.
Set your Application Gateway (WAF) to prevent executing such mechanism using the rule definition below.
Learn more around https://nvd.nist.gov/vuln/detail/CVE-2021-44228[CVE-2021-44228]

### Fix - Buildtime


*Terraform* 


* *Resource:* azurerm_frontdoor_firewall_policy


[source,go]
----
resource "azurerm_web_application_firewall_policy" "example" {
  location            = "germanywestcentral"
  name                = "example"
  resource_group_name = "example"

  managed_rules {
    managed_rule_set {
      type    = "OWASP"
      version = "3.1"
    }
  }

  policy_settings {}
}
----



---

## Azure Monitor log profile does not capture all activities

**Prisma Cloud Policy ID:** 64f0ec41-cdcb-42e4-b556-eb66946a62ff

**Checkov ID:** CKV_AZURE_38

**Severity:** INFO

**Subtype:** Build

**Frameworks:** ARM,Terraform,Bicep,TerraformPlan

### Description

A log profile controls how the activity log is exported.
Configuring the log profile to collect logs for the categories *Write*, *Delete* and *Action* ensures that all control/management plane activities performed on the subscription are exported.
We recommend you configure the log profile to export all activities from the control/management plane.
////

### Fix - Runtime


* Azure Portal The Azure portal currently has no provision to check or set categories.* 




* CLI Command* 


To update an existing default log profile, use the following command: `az monitor log-profiles update --name default`
////
### Fix - Buildtime


*Terraform* 


* *Resource:* azurerm_monitor_log_profile
* *Arguments:* categories


[source,go]
----
resource "azurerm_monitor_log_profile" "example" {
    ...
    categories = [
 +   "Action",
 +   "Delete",
 +   "Write",
    ]
}
----


---

## Azure CosmosDB does not have Local Authentication disabled

**Prisma Cloud Policy ID:** 1bd00a0d-831d-4145-a986-59999733b079

**Checkov ID:** CKV_AZURE_140

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform

### Description

Disabling the admin account for your Azure Container Registry (ACR) can help improve the security of your registry.
The admin account has full access to all resources within the registry, and can make any changes to the registry and its contents.

### Fix - Buildtime


*Terraform* 


* *Resource:* azurerm_container_registry
* *Arguments:* admin_enabled


[source,go]
----
resource "azurerm_cosmosdb_account" "pass" {
  name                          = "pike-sql"
  location                      = "uksouth"
  resource_group_name           = "pike"
  offer_type                    = "Standard"
  kind                          = "GlobalDocumentDB"
  local_authentication_disabled = true
  enable_free_tier              = true

  consistency_policy {
    consistency_level       = "Session"
    max_interval_in_seconds = 5
    max_staleness_prefix    = 100
  }
----



---

## Azure ACR enables anonymous image pulling

**Prisma Cloud Policy ID:** a51f0c50-9178-413b-b23a-e21cd8f8e28b

**Checkov ID:** CKV_AZURE_138

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform

### Description

Disabling anonymous image pulling for your Azure Container Registry (ACR) can help improve the security of your registry.
When anonymous image pulling is enabled, anyone can pull images from your registry without needing to authenticate or have authorization.

### Fix - Buildtime


*Terraform* 


* *Resource:* azurerm_container_registry
* *Arguments:* anonymous_pull_enabled


[source,go]
----
resource "azurerm_container_registry" "ckv_unittest_pass_1" {
  name                   = "containerRegistry1"
  resource_group_name    = azurerm_resource_group.rg.name
  location               = azurerm_resource_group.rg.location
  sku                    = "Premium"
  anonymous_pull_enabled = false
}
----



---

## Azure Container registries Public access to All networks is enabled

**Prisma Cloud Policy ID:** d283949a-7a91-4cc6-883c-944013c38202

**Checkov ID:** CKV_AZURE_139

**Severity:** MEDIUM

**Subtype:** Build

**Frameworks:** Terraform

### Description

Disabling public network access improves security for your Azure Container Registry (ACRs).

### Fix - Buildtime


*Terraform* 


* *Resource:* azurerm_container_registry
* *Arguments:* public_network_access_enabled


[source,go]
----
resource "azurerm_container_registry" "ckv_unittest_pass" {
  name                          = "containerRegistry1"
  resource_group_name           = azurerm_resource_group.rg.name
  location                      = azurerm_resource_group.rg.location
  public_network_access_enabled = false
}
----



---

## Azure Redis Cache does not use the latest version of TLS encryption

**Prisma Cloud Policy ID:** d4827453-7559-4044-96fe-786493016357

**Checkov ID:** CKV_AZURE_148

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform

### Description

Disabling the public network access properly improves security by ensuring your Azure AKS cluster nodes can only be accessed from a non-public IP address.

### Fix - Buildtime


*Terraform* 


* *Resource:* azurerm_kubernetes_cluster
* *Arguments:* enable_node_public_ip (default is "false")


[source,go]
----
resource "azurerm_redis_cache" "pass" {
  name                = "timeout-redis"
  location            = "West Europe"
  resource_group_name = azurerm_resource_group.example_rg.name
  subnet_id           = azurerm_subnet.example_redis_snet.id

  family      = "P"
  capacity    = 1
  sku_name    = "Premium"
  shard_count = 1

  enable_non_ssl_port           = false
  minimum_tls_version           = "1.2"
  public_network_access_enabled = true

  redis_configuration {
    enable_authentication = true
    maxmemory_policy      = "volatile-lru"
  }
}
----



---

## Azure App service slot does not have debugging disabled

**Prisma Cloud Policy ID:** 410f5fac-b595-48c4-9cd1-eefabcb99616

**Checkov ID:** CKV_AZURE_155

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform

### Description

Disabling debugging for your Azure App Service slot can help improve the security of your app.
Debugging allows you to troubleshoot issues with your app by providing access to detailed information about how the app is functioning.
However, it can also make it easier for attackers to gain access to sensitive information about your app, such as its code and configuration.

### Fix - Buildtime


*Terraform* 


* *Resource:* azurerm_app_service_slot
* *Arguments:* remote_debugging_enabled (default is false)


[source,go]
----
resource "azurerm_app_service_slot" "pass2" {
  name                = "ted"
  app_service_name    = azurerm_app_service.example.name
  location            = azurerm_resource_group.example.location
  resource_group_name = azurerm_resource_group.example.name
  app_service_plan_id = azurerm_app_service_plan.example.id

  https_only = false #thedefault


  site_config {
    dotnet_framework_version = "v4.0"
    min_tls_version          = "1.2" #the default is 1.2
    remote_debugging_enabled = false  #default is false
  }

  app_settings = {
    "SOME_KEY" = "some-value"
  }

  connection_string {
    name  = "Database"
    type  = "SQLServer"
    value = "Server=some-server.mydomain.com;Integrated Security=SSPI"
  }
}
----



---

## Azure App's service slot does not use the latest version of TLS encryption

**Prisma Cloud Policy ID:** 9d64bfd7-afd2-44fa-bd86-7ecd76d3d82a

**Checkov ID:** CKV_AZURE_154

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform

### Description

The Transport Layer Security (TLS) protocol secures transmission of data between servers and web browsers, over the Internet, using standard encryption technology.
To follow security best practices and the latest PCI compliance standards, enable the latest version of TLS protocol (i.e.
TLS 1.2) for all your App service slots.

### Fix - Buildtime


*Terraform* 


* *Resource:* azurerm_app_service_slot
* *Arguments:* min_tls_version


[source,go]
----
resource "azurerm_app_service_slot" "pass2" {
  name                = "ted"
  app_service_name    = azurerm_app_service.example.name
  location            = azurerm_resource_group.example.location
  resource_group_name = azurerm_resource_group.example.name
  app_service_plan_id = azurerm_app_service_plan.example.id

  https_only = false #thedefault


  site_config {
    dotnet_framework_version = "v4.0"
    min_tls_version          = "1.2" #the default is 1.2
    remote_debugging_enabled = true  #default is false
  }

  app_settings = {
    "SOME_KEY" = "some-value"
  }

  connection_string {
    name  = "Database"
    type  = "SQLServer"
    value = "Server=some-server.mydomain.com;Integrated Security=SSPI"
  }
}
----



---

## Azure Built-in logging for Azure function app is disabled

**Prisma Cloud Policy ID:** c3c078fd-43db-4b13-b3f8-12b8da130e45

**Checkov ID:** CKV_AZURE_159

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform

### Description

It is recommended to have a proper logging process for Azure function app in order to track configuration changes conducted manually and programmatically and trace back unapproved changes.


//*Runtime - Buildtime*

### Fix - Buildtime


*Terraform* 


* *Resource:*  azurerm_function_app_slot
* *Arguments:* enable_builtin_logging


[source,go]
----
resource "azurerm_function_app_slot" "pass2" {
  name                       = "test-azure-functions-slot"
  location                   = azurerm_resource_group.example.location
  resource_group_name        = azurerm_resource_group.example.name
  app_service_plan_id        = azurerm_app_service_plan.example.id
  function_app_name          = azurerm_function_app.example.name
  storage_account_name       = azurerm_storage_account.example.name
  storage_account_access_key = azurerm_storage_account.example.primary_access_key
  enable_builtin_logging     = true
  site_config {
    http2_enabled = false
  }
  auth_settings {
    enabled = false
  }
}
----


---

## Azure Client Certificates are not enforced for API management

**Prisma Cloud Policy ID:** 3b025847-6774-45ed-9b4d-8d2f5e49f379

**Checkov ID:** CKV_AZURE_152

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform

### Description

By enforcing client certificates for API management, you can ensure that only clients that have a valid certificate are able to access your APIs.
This can help prevent unauthorized access to your APIs, and can also help protect against potential security threats such as data breaches or denial of service attacks.

### Fix - Buildtime


*Terraform* 


* *Resource:* azurerm_app_service
* *Arguments:* client_cert_enabled


[source,go]
----
resource "azurerm_app_service" "pass" {
  name                = "example-app-service"
  location            = azurerm_resource_group.example.location
  resource_group_name = azurerm_resource_group.example.name
  app_service_plan_id = azurerm_app_service_plan.example.id
  client_cert_enabled = true
  }
----


---

## Azure Cognitive Services account configured with public network access

**Prisma Cloud Policy ID:** 65cc30f0-f49c-4d12-a025-8390dc634b08

**Checkov ID:** CKV_AZURE_134

**Severity:** HIGH

**Subtype:** Build

**Frameworks:** Terraform

### Description

Disabling the public network access property improves security by ensuring your  Azure Cognitive Services can only be accessed from a private endpoint.
This configuration strictly disables access from any public address space outside of Azure IP range and denies all logins that match IP or virtual network-based firewall rules.

### Fix - Buildtime


*Terraform* 


* *Resource:* azurerm_cognitive_account
* *Arguments:* public_network_access_enabled


[source,go]
----
resource "azurerm_cognitive_account" "examplea" {
  name                = "example-account"
  location            = var.resource_group.location
  resource_group_name = var.resource_group.name
  kind                = "Face"
  public_network_access_enabled = false
  sku_name = "S0"
}
----



---

## Azure Cognitive Services does not Customer Managed Keys (CMKs) for encryption

**Prisma Cloud Policy ID:** 2f8c5bf7-682c-4efd-afbd-9a5fd6b5f1d9

**Checkov ID:** 

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform

### Description

This policy identifies Cognitive Services which are encrypted with default KMS keys and not with Keys managed by Customer.
It is a best practice to use customer managed KMS Keys to encrypt your Cognitive Services data.
It gives you full control over the encrypted data.


*Runtime - Buildtime*

### Fix - Buildtime


*Terraform* 


* *Resource:*  azurerm_cognitive_account_customer_managed_key
* *Arguments:* cognitive_account_id + key_vault_key_id


[source,go]
----
resource "azurerm_cognitive_account" "cognitive_account_good" {
  name                  = "example-account"
  location              = azurerm_resource_group.example.location
  resource_group_name   = azurerm_resource_group.example.name
  kind                  = "Face"
  sku_name              = "E0"
  public_network_access_enabled = false
}

resource "azurerm_key_vault" "good_vault" {
  name                     = "example-vault"
  location                 = azurerm_resource_group.example.location
  resource_group_name      = azurerm_resource_group.example.name
  tenant_id                = data.azurerm_client_config.current.tenant_id
  sku_name                 = "standard"
}

resource "azurerm_key_vault_key" "good_key" {
  name         = "example-key"
  key_vault_id = azurerm_key_vault.good_vault.id
  key_type     = "RSA"
  key_size     = 2048
  key_opts     = ["decrypt", "encrypt", "sign", "unwrapKey", "verify", "wrapKey"]
}

resource "azurerm_cognitive_account_customer_managed_key" "good_cmk" {
  cognitive_account_id = azurerm_cognitive_account.cognitive_account_good.id
  key_vault_key_id     = azurerm_key_vault_key.good_key.id
}
----


---

## Azure CosmosDB does not have Local Authentication disabled

**Prisma Cloud Policy ID:** 1bd00a0d-831d-4145-a986-59999733b079

**Checkov ID:** CKV_AZURE_140

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform

### Description

Disabling local authentication for Azure CosmosDB can help improve the security of your database.
Local authentication allows users to access the database using a local account and password, rather than an Azure Active Directory (Azure AD) account.
By disabling local authentication, you can ensure that all users must authenticate using an Azure AD account.
This can help prevent unauthorized access to the database, and can also help protect against potential security threats such as data breaches or unauthorized access.

### Fix - Buildtime


*Terraform* 


* *Resource:* azurerm_cosmosdb_account
* *Arguments:* local_authentication_disabled


[source,go]
----
resource "azurerm_cosmosdb_account" "pass" {
  name                          = "pike-sql"
  location                      = "uksouth"
  resource_group_name           = "pike"
  offer_type                    = "Standard"
  kind                          = "GlobalDocumentDB"
  local_authentication_disabled = true
  enable_free_tier              = true

  consistency_policy {
    consistency_level       = "Session"
    max_interval_in_seconds = 5
    max_staleness_prefix    = 100
  }
----



---

## Azure Data exfiltration protection for Azure Synapse workspace is disabled

**Prisma Cloud Policy ID:** f830d321-b08f-43b7-ba6f-0367b65b08e7

**Checkov ID:** CKV_AZURE_157

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform

### Description

Data exfiltration is the unauthorized transfer of data from a network or system, and can be a potential security threat.

Enabling data exfiltration protection for your Azure Synapse workspace can help prevent unauthorized access to your data.

### Fix - Buildtime


*Terraform* 


* *Resource:* azurerm_synapse_workspace
* *Arguments:* data_exfiltration_protection_enabled


[source,go]
----
resource "azurerm_synapse_workspace" "pass" {
  name                                 = "example"
  resource_group_name                  = azurerm_resource_group.example.name
  location                             = azurerm_resource_group.example.location
  storage_data_lake_gen2_filesystem_id = azurerm_storage_data_lake_gen2_filesystem.example.id
  sql_administrator_login              = "sqladminuser"
  sql_administrator_login_password     = "H@Sh1CoR3!"
  managed_virtual_network_enabled      = false
  data_exfiltration_protection_enabled = true
  aad_admin {
    login     = "AzureAD Admin"
    object_id = "00000000-0000-0000-0000-000000000000"
    tenant_id = "00000000-0000-0000-0000-000000000000"
  }

  tags = {
    Env = "production"
  }
}
----


---

## Azure Databricks workspace is public

**Prisma Cloud Policy ID:** c4997cfc-33ae-4277-b9f1-41b614b1ba31

**Checkov ID:** CKV_AZURE_158

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform

### Description

Disabling the public network access property improves security by ensuring your Azure Databricks workspace can only be accessed from a private endpoint.
This configuration strictly disables access from any public address space outside of Azure IP range and denies all logins that match IP or virtual network-based firewall rules.

### Fix - Buildtime


*Terraform* 


* *Resource:* azurerm_databricks_workspace
* *Arguments:* public_network_access_enabled


[source,go]
----
resource "azurerm_databricks_workspace" "pass" {
  name                          = "databricks-test"
  resource_group_name           = azurerm_resource_group.example.name
  location                      = azurerm_resource_group.example.location
  sku                           = "standard"
  public_network_access_enabled = false

  tags = {
    Environment = "Production"
  }
}
----



---

## Azure Function App doesn't use latest TLS version

**Prisma Cloud Policy ID:** 7c24e2c1-3ef1-49bf-aaf4-f1a8e5459186

**Checkov ID:** CKV_AZURE_145

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform

### Description

The Transport Layer Security (TLS) protocol secures transmission of data between servers and web browsers, over the Internet, using standard encryption technology.
To follow security best practices and the latest PCI compliance standards, enable the latest version of TLS protocol (i.e.
TLS 1.2) for all your Azure Function apps.

### Fix - Buildtime


*Terraform* 


* *Resource:* azurerm_function_app
* *Arguments:* site_config.min_tls_version


[source,go]
----
resource "azurerm_function_app" "pass2" {
  name                       = "test-azure-functions"
  location                   = azurerm_resource_group.example.location
  resource_group_name        = azurerm_resource_group.example.name
  app_service_plan_id        = azurerm_app_service_plan.example.id
  storage_account_name       = azurerm_storage_account.example.name
  storage_account_access_key = azurerm_storage_account.example.primary_access_key
  https_only                 = false

  site_config {
    dotnet_framework_version = "v4.0"
    scm_type                 = "LocalGit"
    min_tls_version          = 1.2
    ftps_state               = "AllAllowed"
    http2_enabled            = false
    cors {
      allowed_origins = ["*"]
    }
  }
}
----



---

## Azure HTTP (port 80) access from the internet is not restricted

**Prisma Cloud Policy ID:** 85be5381-9513-450c-8b26-f5f5f638af46

**Checkov ID:** CKV_AZURE_160

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform

### Description

Restricting access to Azure HTTP (port 80) from the internet can help improve the security of your resources.
Port 80 is used for HTTP traffic, and allowing access to it from the internet can expose your resources to potential security threats, such as malware, data breaches, and unauthorized access.

### Fix - Buildtime


*Terraform* 


* *Resource:* azurerm_network_security_rule
* *Arguments:* destination_port_range


[source,go]
----
resource "azurerm_network_security_rule" "https" {
  name                        = "example"
  access                      = "Allow"
  direction                   = "Inbound"
  network_security_group_name = "azurerm_network_security_group.example.name"
  priority                    = 100
  protocol                    = "Tcp"
  resource_group_name         = "azurerm_resource_group.example.name"

  destination_port_range = 443
  source_address_prefix  = "Internet"
}
----



---

## Azure Kubernetes Service (AKS) local admin account is enabled

**Prisma Cloud Policy ID:** 56b6a6d8-283f-4847-9fbc-7b93987117c4

**Checkov ID:** CKV_AZURE_141

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform

### Description

Disabling the local admin account for your Azure Kubernetes Service (AKS) cluster can help improve the security of your cluster.
The local admin account has full access to all resources within the cluster, and can make any changes to the cluster and its contents.

//

### Fix - Runtime


//*CLI Command* 



### Fix - Buildtime


*Terraform* 


* *Resource:* azurerm_kubernetes_cluster
* *Arguments:* local_account_disabled


[source,go]
----
resource "azurerm_kubernetes_cluster" "ckv_unittest_pass" {
  name                   = "example-aks1"
  location               = azurerm_resource_group.example.location
  resource_group_name    = azurerm_resource_group.example.name
  local_account_disabled = true

  default_node_pool {
    name       = "default"
    node_count = 1
    vm_size    = "Standard_D2_v2"
  }

  identity {
    type = "SystemAssigned"
  }

  tags = {
    Environment = "Production"
  }
}
----



---

## Azure Machine Learning Compute Cluster Local Authentication is enabled

**Prisma Cloud Policy ID:** 2ef37402-74b8-450f-887b-1fe6db41eb8e

**Checkov ID:** CKV_AZURE_142

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform

### Description

Disabling local authentication for Azure Machine Learning Compute Clusters can help improve the security of your clusters.
Local authentication allows users to access the cluster using a local account and password, rather than an Azure Active Directory (Azure AD) account.

//

### Fix - Runtime


//*CLI Command* 



### Fix - Buildtime


*Terraform* 


* *Resource:* azurerm_machine_learning_compute_cluster
* *Arguments:* local_auth_enabled


[source,go]
----
resource "azurerm_machine_learning_compute_cluster" "ckv_unittest_pass" {
  name                          = "example"
  location                      = "West Europe"
  vm_priority                   = "LowPriority"
  vm_size                       = "Standard_DS2_v2"
  machine_learning_workspace_id = azurerm_machine_learning_workspace.example.id
  local_auth_enabled            = false

  scale_settings {
    min_node_count                       = 0
    max_node_count                       = 1
    scale_down_nodes_after_idle_duration = "PT30S" # 30 seconds
  }

  identity {
    type = "SystemAssigned"
  }
}
----



---

## Azure Machine Learning Compute Cluster Minimum Nodes is not set to 0

**Prisma Cloud Policy ID:** 0199900b-03d9-4dc3-9d6b-272289f74a57

**Checkov ID:** CKV_AZURE_150

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform

### Description

Setting the minimum number of nodes for your Azure Machine Learning Compute Clusters to 0 can help reduce the cost of running the cluster when it is not in use.
When the minimum number of nodes is set to 0, the cluster is scaled down to 0 nodes when it is not in use, and no resources are consumed.
By setting the minimum number of nodes to 0, you can ensure that the cluster is not consuming resources when it is not in use, which can help reduce your costs.
This can be especially useful if you only need to use the cluster occasionally or on an as-needed basis.

### Fix - Buildtime


*Terraform* 


* *Resource:* azurerm_machine_learning_compute_cluster
* *Arguments:* scale_settings.min_node_count


[source,go]
----
resource "azurerm_machine_learning_compute_cluster" "ckv_unittest_pass" {
    name                          = "example"
    location                      = "West Europe"
    vm_priority                   = "LowPriority"
    vm_size                       = "Standard_DS2_v2"
    machine_learning_workspace_id = azurerm_machine_learning_workspace.example.id
    subnet_resource_id            = azurerm_subnet.example.id

    scale_settings {
        min_node_count                       = 0
        max_node_count                       = 1
        scale_down_nodes_after_idle_duration = "PT30S" # 30 seconds
    }
}
----


---

## Azure Machine Learning Workspace is publicly accessible

**Prisma Cloud Policy ID:** 9aa11e2f-5491-4782-81f3-a8508bde6366

**Checkov ID:** CKV_AZURE_144

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform

### Description

Disabling the public network access property improves security by ensuring your Azure Machine Learning Workspaces can only be accessed from a private endpoint.
This configuration strictly disables access from any public address space outside of Azure IP range and denies all logins that match IP or virtual network-based firewall rules.

### Fix - Buildtime


*Terraform* 


* *Resource:* azurerm_machine_learning_workspace
* *Arguments:* public_network_access_enabled


[source,go]
----
resource "azurerm_machine_learning_workspace" "ckv_unittest_pass" {
  name                          = "example-workspace"
  location                      = azurerm_resource_group.example.location
  resource_group_name           = azurerm_resource_group.example.name
  application_insights_id       = azurerm_application_insights.example.id
  key_vault_id                  = azurerm_key_vault.example.id
  storage_account_id            = azurerm_storage_account.example.id
  public_network_access_enabled = false

  identity {
    type = "SystemAssigned"
  }

  encryption {
    key_vault_id = azurerm_key_vault.example.id
    key_id       = azurerm_key_vault_key.example.id
  }
}
----



---

## Azure PostgreSQL Flexible Server does not enable geo-redundant backups

**Prisma Cloud Policy ID:** 9777c0b0-c852-452b-bc68-9b8da93b222a

**Checkov ID:** CKV_AZURE_136

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform

### Description

Azure PostgreSQL Flexible Server allows you to choose between locally redundant or geo-redundant backup storage in the General Purpose and Memory Optimized tiers.
When the backups are stored in geo-redundant backup storage, they are not only stored within the region in which your server is hosted, but are also replicated to a paired data center.
This provides better protection and ability to restore your server in a different region in the event of a disaster.
////

### Fix - Runtime
TBA
////

### Fix - Buildtime


*Terraform* 


* *Resource:* azurerm_postgresql_flexible_server
* *Arguments:* geo_redundant_backup_enabled


[source,go]
----
resource "azurerm_postgresql_flexible_server" "pass" {
  name                   = "example-psqlflexibleserver"
  resource_group_name    = "azurerm_resource_group.example.name"
  location               = "azurerm_resource_group.example.location"
  version                = "12"
  delegated_subnet_id    = "azurerm_subnet.example.id"
  private_dns_zone_id    = "azurerm_private_dns_zone.example.id"
  administrator_login    = "psqladmin"
  administrator_password = "H@Sh1CoR3!"
  zone                   = "1"

  storage_mb                   = 32768
  geo_redundant_backup_enabled = true

  sku_name   = "GP_Standard_D4s_v3"
  depends_on = ["azurerm_private_dns_zone_virtual_network_link.example"]

}
----



---

## Azure PostgreSQL does not use the latest version of TLS encryption

**Prisma Cloud Policy ID:** 60cb4ec2-7c4b-446d-a8a8-715172aa0974

**Checkov ID:** CKV_AZURE_147

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform

### Description

The Transport Layer Security (TLS) protocol secures transmission of data between servers and web browsers, over the Internet, using standard encryption technology.
To follow security best practices and the latest PCI compliance standards, enable the latest version of TLS protocol (i.e.
TLS 1.2) for all your PostgreSQL servers.

### Fix - Buildtime


*Terraform* 


* *Resource:* azurerm_postgresql_server
* *Arguments:* ssl_minimal_tls_version_enforced


[source,go]
----
resource "azurerm_postgresql_server" "pass" {
  name = "fail"

  public_network_access_enabled    = true
  ssl_enforcement_enabled          = true
  ssl_minimal_tls_version_enforced = "TLS1_2"
}
----


---

## Azure Redis Cache does not use the latest version of TLS encryption

**Prisma Cloud Policy ID:** d4827453-7559-4044-96fe-786493016357

**Checkov ID:** CKV_AZURE_148

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform

### Description

The Transport Layer Security (TLS) protocol secures transmission of data between servers and web browsers, over the Internet, using standard encryption technology.
To follow security best practices and the latest PCI compliance standards, enable the latest version of TLS protocol (i.e.
TLS 1.2) for all your Azure Redis Cache instances.

### Fix - Buildtime


*Terraform* 


* *Resource:* azurerm_redis_cache
* *Arguments:* minimum_tls_version


[source,go]
----
resource "azurerm_redis_cache" "pass" {
  name                = "timeout-redis"
  location            = "West Europe"
  resource_group_name = azurerm_resource_group.example_rg.name
  subnet_id           = azurerm_subnet.example_redis_snet.id

  family      = "P"
  capacity    = 1
  sku_name    = "Premium"
  shard_count = 1

  enable_non_ssl_port           = false
  minimum_tls_version           = "1.2"
  public_network_access_enabled = true

  redis_configuration {
    enable_authentication = true
    maxmemory_policy      = "volatile-lru"
  }
}
----



---

## Azure resources that support tags do not have tags

**Prisma Cloud Policy ID:** cbdcfe66-249f-4e7b-8184-eb8b77b33b49

**Checkov ID:** 

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

Many different types of Azure resources support tags.
Tags allow you to add metadata to a resource to help identify ownership, perform cost / billing analysis, and to enrich a resource with other valuable information, such as descriptions and environment names.
While there are many ways that tags can be used, we recommend you follow a tagging practice.
View Microsoft's recommended tagging best practices https://docs.microsoft.com/en-us/azure/cloud-adoption-framework/ready/azure-best-practices/naming-and-tagging[here].


[source,text]
----
{
 "azurerm_analysis_services_server
azurerm_api_management
azurerm_api_management_named_value
azurerm_api_management_property
azurerm_app_configuration
azurerm_app_service
azurerm_app_service_certificate
azurerm_app_service_certificate_order
azurerm_app_service_environment
azurerm_app_service_managed_certificate
azurerm_app_service_plan
azurerm_app_service_slot
azurerm_application_gateway
azurerm_application_insights
azurerm_application_insights_web_test
azurerm_application_security_group
azurerm_attestation_provider
azurerm_automation_account
azurerm_automation_dsc_configuration
azurerm_automation_runbook
azurerm_availability_set
azurerm_backup_policy_vm
azurerm_backup_protected_vm
azurerm_bastion_host
azurerm_batch_account
azurerm_bot_channels_registration
azurerm_bot_connection
azurerm_bot_web_app
azurerm_cdn_endpoint
azurerm_cdn_profile
azurerm_cognitive_account
azurerm_communication_service
azurerm_container_group
azurerm_container_registry
azurerm_container_registry_webhook
azurerm_cosmosdb_account
azurerm_custom_provider
azurerm_dashboard
azurerm_data_factory
azurerm_data_lake_analytics_account',
azurerm_data_lake_store
azurerm_data_share_account
azurerm_database_migration_project
azurerm_database_migration_service
azurerm_databox_edge_device
azurerm_databricks_workspace
azurerm_dedicated_hardware_security_module
azurerm_dedicated_host
azurerm_dedicated_host_group
azurerm_dev_test_global_vm_shutdown_schedule
azurerm_dev_test_lab
azurerm_dev_test_linux_virtual_machine
azurerm_dev_test_policy
azurerm_dev_test_schedule
azurerm_dev_test_virtual_network
azurerm_dev_test_windows_virtual_machine
azurerm_devspace_controller
azurerm_digital_twins_instance
azurerm_disk_access
azurerm_disk_encryption_set
azurerm_dns_a_record
azurerm_dns_aaaa_record
azurerm_dns_caa_record
azurerm_dns_cname_record
azurerm_dns_mx_record
azurerm_dns_ns_record
azurerm_dns_ptr_record
azurerm_dns_srv_record
azurerm_dns_txt_record
azurerm_dns_zone
azurerm_eventgrid_domain
azurerm_eventgrid_system_topic
azurerm_eventgrid_topic
azurerm_eventhub_cluster
azurerm_eventhub_namespace
azurerm_express_route_circuit
azurerm_express_route_gateway
azurerm_express_route_port
azurerm_firewall
azurerm_firewall_policy',
azurerm_frontdoor
azurerm_frontdoor_firewall_policy
azurerm_function_app
azurerm_function_app_slot
azurerm_hdinsight_hadoop_cluster
azurerm_hdinsight_hbase_cluster
azurerm_hdinsight_interactive_query_cluster
azurerm_hdinsight_kafka_cluster
azurerm_hdinsight_ml_services_cluster
azurerm_hdinsight_rserver_cluster
azurerm_hdinsight_spark_cluster
azurerm_hdinsight_storm_cluster
azurerm_healthcare_service
azurerm_hpc_cache
azurerm_image
azurerm_integration_service_environment
azurerm_iot_security_solution
azurerm_iot_time_series_insights_gen2_environment
azurerm_iot_time_series_insights_reference_data_set
azurerm_iot_time_series_insights_standard_environment
azurerm_iotcentral_application
azurerm_iothub
azurerm_iothub_dps
azurerm_ip_group
azurerm_key_vault
azurerm_key_vault_certificate
azurerm_key_vault_key
azurerm_key_vault_secret
azurerm_kubernetes_cluster
azurerm_kubernetes_cluster_node_pool
azurerm_kusto_cluster
azurerm_lb
azurerm_linux_virtual_machine
azurerm_linux_virtual_machine_scale_set
azurerm_local_network_gateway
azurerm_log_analytics_cluster
azurerm_log_analytics_linked_service
azurerm_log_analytics_saved_search
azurerm_log_analytics_solution
azurerm_log_analytics_storage_insights
azurerm_log_analytics_workspace
azurerm_logic_app_integration_account
azurerm_logic_app_workflow
azurerm_machine_learning_workspace
azurerm_maintenance_configuration
azurerm_managed_application
azurerm_managed_application_definition
azurerm_managed_disk
azurerm_management_group_template_deployment
azurerm_maps_account
azurerm_mariadb_server
azurerm_media_live_event
azurerm_media_services_account
azurerm_media_streaming_endpoint
azurerm_monitor_action_group
azurerm_monitor_action_rule_action_group
azurerm_monitor_action_rule_suppression
azurerm_monitor_activity_log_alert
azurerm_monitor_autoscale_setting
azurerm_monitor_metric_alert
azurerm_monitor_scheduled_query_rules_alert
azurerm_monitor_scheduled_query_rules_log
azurerm_monitor_smart_detector_alert_rule
azurerm_mssql_database
azurerm_mssql_elasticpool
azurerm_mssql_server
azurerm_mssql_virtual_machine
azurerm_mysql_server
azurerm_nat_gateway
azurerm_netapp_account
azurerm_netapp_pool
azurerm_netapp_snapshot
azurerm_netapp_volume
azurerm_network_connection_monitor
azurerm_network_ddos_protection_plan
azurerm_network_interface
azurerm_network_profile
azurerm_network_security_group
azurerm_network_watcher
azurerm_notification_hub
azurerm_notification_hub_namespace
azurerm_orchestrated_virtual_machine_scale_set
azurerm_point_to_site_vpn_gateway
azurerm_postgresql_server
azurerm_powerbi_embedded
azurerm_private_dns_a_record
azurerm_private_dns_aaaa_record
azurerm_private_dns_cname_record
azurerm_private_dns_mx_record
azurerm_private_dns_ptr_record
azurerm_private_dns_srv_record
azurerm_private_dns_txt_record
azurerm_private_dns_zone
azurerm_private_dns_zone_virtual_network_link
azurerm_private_endpoint
azurerm_private_link_service
azurerm_proximity_placement_group
azurerm_public_ip
azurerm_public_ip_prefix
azurerm_purview_account
azurerm_recovery_services_vault
azurerm_redis_cache
azurerm_redis_enterprise_cluster
azurerm_relay_namespace
azurerm_resource_group
azurerm_resource_group_template_deployment
azurerm_route_filter
azurerm_route_table
azurerm_search_service
azurerm_security_center_automation
azurerm_service_fabric_cluster
azurerm_service_fabric_mesh_application
azurerm_service_fabric_mesh_local_network
azurerm_service_fabric_mesh_secret
azurerm_service_fabric_mesh_secret_value
azurerm_servicebus_namespace
azurerm_shared_image
azurerm_shared_image_gallery
azurerm_shared_image_version
azurerm_signalr_service
azurerm_snapshot
azurerm_spatial_anchors_account
azurerm_spring_cloud_service
azurerm_sql_database
azurerm_sql_elasticpool
azurerm_sql_failover_group
azurerm_sql_server
azurerm_ssh_public_key
azurerm_stack_hci_cluster
azurerm_storage_account
azurerm_storage_sync
azurerm_stream_analytics_job
azurerm_subnet_service_endpoint_storage_policy
azurerm_subscription
azurerm_subscription_template_deployment
azurerm_synapse_spark_pool
azurerm_synapse_sql_pool
azurerm_synapse_workspace
azurerm_tenant_template_deployment
azurerm_traffic_manager_profile
azurerm_user_assigned_identity
azurerm_virtual_desktop_application_group
azurerm_virtual_desktop_host_pool
azurerm_virtual_desktop_workspace
azurerm_virtual_hub
azurerm_virtual_hub_security_partner_provider
azurerm_virtual_machine
azurerm_virtual_machine_extension
azurerm_virtual_machine_scale_set
azurerm_virtual_network
azurerm_virtual_network_gateway
azurerm_virtual_network_gateway_connection
azurerm_virtual_wan
azurerm_vmware_private_cloud
azurerm_vpn_gateway
azurerm_vpn_server_configuration
azurerm_vpn_site
azurerm_web_application_firewall_policy
azurerm_windows_virtual_machine
azurerm_windows_virtual_machine_scale_set",

}
----

### Fix - Buildtime


*Terraform* 


The example below shows how to tag a security group in Terraform.
The syntax is generally the same for any taggable resource type.


[source,go]
----
{
 "resource "azurerm_resource_group" "example" {
  name     = "example-resources"
  location = "West Europe"
}


resource "azurerm_managed_disk" "example" {
  name                 = "acctestmd"
  location             = "West US 2"
  resource_group_name  = azurerm_resource_group.example.name
  storage_account_type = "Standard_LRS"
  create_option        = "Empty"
  disk_size_gb         = "1"

+  tags = {
+    environment = "staging"
  }

}
",
 
}
----


---

## Azure Spring Cloud API Portal is not enabled for HTTPS

**Prisma Cloud Policy ID:** 82feaacd-2f2a-42ee-a6bd-f20d36f20489

**Checkov ID:** CKV_AZURE_161

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform

### Description

Enabling HTTPS for your Azure Spring Cloud API Portal can help improve the security of your API portal.
HTTPS is a secure protocol that encrypts data in transit, and using it can help prevent attackers from intercepting and reading your data.

### Fix - Buildtime

*Terraform*

* *Resources:* azurerm_spring_cloud_api_portal
* *Attribute:* https_only_enabled


[source,go]
----
resource "azurerm_spring_cloud_api_portal" "pass" {
  name                          = "default"
  spring_cloud_service_id       = azurerm_spring_cloud_service.example.id
  gateway_ids                   = [azurerm_spring_cloud_gateway.example.id]
  https_only_enabled            = true
  public_network_access_enabled = true
  instance_count                = 1
  sso {
    client_id     = "test"
    client_secret = "secret"
    issuer_uri    = "https://www.example.com/issueToken"
    scope         = ["read"]
  }
}
----


---

## Azure Spring Cloud API Portal Public Access Is Enabled

**Prisma Cloud Policy ID:** e3fc2a79-0fb0-45ab-97f4-302fab481ec4

**Checkov ID:** CKV_AZURE_162

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform

### Description

Disabling the public network access property improves security by ensuring your Spring Cloud API Portals can only be accessed from a private endpoint.
This configuration strictly disables access from any public address space outside of Azure IP range and denies all logins that match IP or virtual network-based firewall rules.

### Fix - Buildtime

*Terraform*

* *Resources:* azurerm_spring_cloud_api_portal
* *Attribute:* public_network_access_enabled (default is "false")


[source,text]
----
resource "azurerm_spring_cloud_api_portal" "pass" {
  name                          = "default"
  spring_cloud_service_id       = azurerm_spring_cloud_service.example.id
  gateway_ids                   = [azurerm_spring_cloud_gateway.example.id]
  https_only_enabled            = false
  public_network_access_enabled = false
  instance_count                = 1
  sso {
    client_id     = "test"
    client_secret = "secret"
    issuer_uri    = "https://www.example.com/issueToken"
    scope         = ["read"]
  }
}
----



---

## Azure SQL Server does not have default auditing policy configured

**Prisma Cloud Policy ID:** 8b72f2db-1338-4575-9a05-59bcced0e34b

**Checkov ID:** CKV_AZURE_156

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform

### Description

Configuring a default auditing policy for your Azure SQL Server can help improve the security and management of your database.
Auditing allows you to keep a record of events and activities that have occurred on your database, such as user logins, data changes, and other actions.


*Runtime - Buildtime*

### Fix - Buildtime


*Terraform* 


* *Resource:* azurerm_function_app
* *Arguments:* enable_builtin_logging


[source,go]
----
resource "azurerm_function_app" "pass2" {
  name                       = "test-azure-functions"
  location                   = azurerm_resource_group.example.location
  resource_group_name        = azurerm_resource_group.example.name
  app_service_plan_id        = azurerm_app_service_plan.example.id
  storage_account_name       = azurerm_storage_account.example.name
  storage_account_access_key = azurerm_storage_account.example.primary_access_key
  https_only                 = false
  enable_builtin_logging     = true

  site_config {
    dotnet_framework_version = "v4.0"
    scm_type                 = "LocalGit"
    min_tls_version          = 1.1
    ftps_state               = "AllAllowed"
    http2_enabled            = false
    cors {
      allowed_origins = ["*"]
    }
  }
}
----


---

## Azure SQL on Virtual Machine (Linux) with basic authentication

**Prisma Cloud Policy ID:** 34dd5f50-7505-4002-a8ca-05f63e053479

**Checkov ID:** CKV_AZURE_149

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform

### Description

Disabling password authentication for your Azure virtual machine (VM) can help improve the security of your VM.
Password authentication allows users to access the VM using a password, rather than an Azure Active Directory (Azure AD) account or other form of authentication.
By disabling password authentication, you can help prevent unauthorized access to your VM and protect it from potential security threats such as data breaches or unauthorized access.
Instead, you should use more secure forms of authentication such as Azure AD, SSH keys, or multi-factor authentication.

### Fix - Buildtime


*Terraform* 


* *Resource:* azurerm_linux_virtual_machine_scale_set
* *Arguments:* disable_password_authenticatio


[source,go]
----
resource "azurerm_linux_virtual_machine_scale_set" "pass" {
  name                            = var.scaleset_name
  resource_group_name             = var.resource_group.name
  location                        = var.resource_group.location
  sku                             = var.sku
  instances                       = var.instance_count
  admin_username                  = var.admin_username
  disable_password_authentication = true
  tags                            = { test = "Fail" }
}
----


---

## Azure web app does not redirect all HTTP traffic to HTTPS in Azure App Service Slot

**Prisma Cloud Policy ID:** 5f1492e8-2667-431e-b60a-6a0e6ec5c117

**Checkov ID:** CKV_AZURE_153

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform

### Description

Redirecting all HTTP traffic to HTTPS for your Azure web app in the App Service slot can help improve the security of your app.
HTTPS is a secure protocol that encrypts data in transit, and using it can help prevent attackers from intercepting and reading your data.

### Fix - Buildtime


*Terraform* 


* *Resource:* azurerm_app_service_slot
* *Arguments:* https_only (true is default)


[source,go]
----
resource "azurerm_app_service_slot" "pass" {
  name                = random_id.server.hex
  app_service_name    = azurerm_app_service.example.name
  location            = azurerm_resource_group.example.location
  resource_group_name = azurerm_resource_group.example.name
  app_service_plan_id = azurerm_app_service_plan.example.id

  https_only = true #thedefault
  min_tls_version="1.1" #the default is 1.2
  remote_debugging_enabled=true #default is false

  site_config {
    dotnet_framework_version = "v4.0"
  }

  app_settings = {
    "SOME_KEY" = "some-value"
  }

  connection_string {
    name  = "Database"
    type  = "SQLServer"
    value = "Server=some-server.mydomain.com;Integrated Security=SSPI"
  }
}
----



---

## Azure Windows VM does not enable encryption

**Prisma Cloud Policy ID:** 7fec314c-d8db-4e40-bef9-5e1cdd71db5b

**Checkov ID:** CKV_AZURE_151

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform

### Description

Enabling encryption for your Azure Windows virtual machine (VM) can help improve the security of your VM and its data.
Encryption helps protect data by encoding it in such a way that it can only be accessed by authorized users.

### Fix - Buildtime


*Terraform* 


* *Resource:* azurerm_windows_virtual_machine
* *Arguments:* encryption_at_host_enabled


[source,go]
----
resource "azurerm_windows_virtual_machine" "pass" {
  name                = "example-machine"
  resource_group_name = azurerm_resource_group.example.name
  location            = azurerm_resource_group.example.location
  size                = "Standard_F2"
  admin_username      = "adminuser"
  admin_password      = "P@$$w0rd1234!"

  network_interface_ids = [
    azurerm_network_interface.example.id,
  ]

  os_disk {
    caching              = "ReadWrite"
    storage_account_type = "Standard_LRS"
  }

  source_image_reference {
    publisher = "MicrosoftWindowsServer"
    offer     = "WindowsServer"
    sku       = "2016-Datacenter"
    version   = "latest"
  }

   encryption_at_host_enabled=true
}
----



---

## Storage Account name does not follow naming rules

**Prisma Cloud Policy ID:** f06c6dbe-be9e-4966-b9ac-18fbe7f016c0

**Checkov ID:** CKV_AZURE_43

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

By default, all data at rest in an Azure Cognitive Services account is encrypted using Microsoft Managed Keys.
It is recommended to use Customer Managed Keys to encrypt data in Azure Cognitive Services accounts for better control of the data access.

### Fix - Buildtime


*Terraform* 


* *Resource:* azurerm_cognitive_account, azurerm_cognitive_account_customer_managed_key,  azurerm_key_vault, azurerm_key_vault_key


[source,go]
----
{
 "data "azurerm_client_config" "current" {}

resource "azurerm_key_vault" "example" {
  name                = "examplekv"
  location            = "location"
  resource_group_name = "group"
  tenant_id           = data.azurerm_client_config.current.tenant_id
  sku_name            = "standard"

  purge_protection_enabled = true
}


resource "azurerm_key_vault_key" "example" {
  name         = "tfex-key"
  key_vault_id = azurerm_key_vault.example.id
  key_type     = "RSA"
  key_size     = 2048
  key_opts     = ["decrypt", "encrypt", "sign", "unwrapKey", "verify", "wrapKey"]
}



resource "azurerm_cognitive_account" "cognitive_account_good" {
  name                     = "example-account"
  resource_group_name      = "group"
  location                 = "location"
  kind                     = "Face"
  sku_name                 = "E0"
  
}


resource "azurerm_cognitive_account_customer_managed_key" "good_cmk" {
  cognitive_account_id = azurerm_storage_account.cognitive_account_good.id
  key_vault_id       = azurerm_key_vault.example.id
  key_name           = azurerm_key_vault_key.example.name
}

",
}
----


---

## Cosmos DB accounts do not have restricted access

**Prisma Cloud Policy ID:** a778e484-5b56-47ad-b51a-12cd8f688e92

**Checkov ID:** CKV_AZURE_99

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform, TerraformPlan

### Description

Cosmos DB is a globally distributed database service that provides multiple ways to secure and protect your data, such as network isolation, virtual networks, Azure Private Link, and Azure AD authentication.
By restricting access to your Cosmos DB account, you can control who can access your database and what actions they can perform on it.
By ensuring that your Cosmos DB accounts have restricted access, you can help to improve the security of your database and protect it from unauthorized access or attacks.
This can help to ensure that your database is secure and available for your users.

### Fix - Buildtime


*Terraform* 


* *Resource:* azurerm_cosmosdb_account
* *Arguments:* public_network_access_enabled


[source,go]
----
resource "azurerm_cosmosdb_account" "db" {
              ...
 +            public_network_access_enabled = false
              ...
            }
----



---

## Azure Front Door Web application firewall (WAF) policy rule for Remote Command Execution is disabled

**Prisma Cloud Policy ID:** 17b5c119-cfce-482b-8c72-ead2bc5e333f

**Checkov ID:** CKV_AZURE_133

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

Using a vulnerable version of Apache Log4j library might enable attackers to exploit a Lookup mechanism that supports making requests using special syntax in a format string which can potentially lead to a risky code execution, data leakage and more.
Set your Front Door Web Application Firewall (WAF) to prevent executing such mechanism using the rule definition below.
Azure WAF has updated Default Rule Set (DRS) versions 1.0 and 1.1 with rule 944240 "`Remote Command Execution`" under Managed Rules to help in detecting and mitigating this vulnerability.
This rule is already enabled by default in block mode for all existing WAF Default Rule Set configurations.
Learn more around https://nvd.nist.gov/vuln/detail/CVE-2021-44228[CVE-2021-44228]

### Fix - Buildtime


*Terraform* 


* *Resource:* azurerm_frontdoor_firewall_policy


[source,go]
----
resource "azurerm_frontdoor_firewall_policy" "example" {
  name                = "example"
  resource_group_name = "example"

  managed_rule {
    type    = "Microsoft_DefaultRuleSet"
    version = "1.1"

    override {
      rule_group_name = "JAVA"

      rule {
        action  = "Block"
        enabled = true
        rule_id = "944240"
      }
    }
  }
}
----



---

## Azure App Services FTP deployment is All allowed

**Prisma Cloud Policy ID:** 7fa164f0-fb0d-40a1-8293-8192f64eed81

**Checkov ID:** CKV_AZURE_78

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

FTPS (Secure FTP) is used to enhance security for Azure web application using App Service as it adds an extra layer of security to the FTP protocol, and help you to comply with the industry standards and regulations.
For enhanced security, it is highly advices to use FTP over TLS/SSL only.
You can also disable both FTP and FTPS if you don't use FTP deployment.

### Fix - Buildtime


*Terraform* 


* *Resource:* azurerm_app_service
* *Arguments:* ftps_state - (Optional) State of FTP / FTPS service for this App Service.

Possible values include: AllAllowed, FtpsOnly and Disabled.


[source,go]
----
{
 "resource "azurerm_app_service" "example" {
  ...
+ ftps_state = "FtpsOnly"
}

",
}
----


---

## MSSQL is not using the latest version of TLS encryption

**Prisma Cloud Policy ID:** b65c4ddf-6ece-4fd5-8ffc-3ce85343fc40

**Checkov ID:** CKV_AZURE_52

**Severity:** MEDIUM

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

The Transport Layer Security (TLS) protocol secures transmission of data between servers and web browsers over the internet using standard encryption technology.
To follow security best practices and the latest PCI compliance standards, enable the latest version of TLS protocol (i.e.
TLS 1.2) for all your MSSQL servers.

### Fix - Buildtime


*Terraform* 


* *Resource:* azurerm_mssql_server
* *Arguments:*  minimum_tls_version


[source,go]
----
resource "azurerm_mssql_server" "examplea" {
   ...
 + minimum_tls_version           = "1.2"
   ...
 }
----


---

## MySQL is not using the latest version of TLS encryption

**Prisma Cloud Policy ID:** a27abd50-b6c4-41bd-9395-72fa70b69185

**Checkov ID:** CKV_AZURE_54

**Severity:** MEDIUM

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

The Transport Layer Security (TLS) protocol secures transmission of data between servers and web browsers, over the Internet, using standard encryption technology.
To follow security best practices and the latest PCI compliance standards, enable the latest version of TLS protocol (i.e.
TLS 1.2) for all your MySQL servers.

### Fix - Buildtime


*Terraform* 


* *Resource:* azurerm_mysql_server
* *Arguments:*  ssl_minimal_tls_version_enforced


[source,go]
----
resource "azurerm_mysql_server" "examplea" {
   ...
 + ssl_minimal_tls_version_enforced  = "TLS1_2"
            }
----


---

## 'public network access enabled' is not set to 'False' for mySQL servers

**Prisma Cloud Policy ID:** 0224a383-4c7c-4dca-b52c-f6fab8014666

**Checkov ID:** CKV_AZURE_53

**Severity:** MEDIUM

**Subtype:** Build

**Frameworks:** Terraform, TerraformPlan

### Description

By disabling public network access and only allowing connections from trusted IP addresses or networks, you can help to mitigate these risks and ensure that only authorized users and systems are able to connect to the MySQL server.
This can help to protect the server and its data from unauthorized access or attacks, and can help to maintain the confidentiality, integrity, and availability of the server and its resources.

### Fix - Buildtime


*Terraform* 


* *Resource:* azurerm_mysql_server
* *Arguments:* public_network_access_enabled


[source,go]
----
resource "azurerm_mysql_server" "examplea" {
  ...
+ public_network_access_enabled = false
}
----


---

## Azure Microsoft Defender for Cloud Defender plans is set to Off

**Prisma Cloud Policy ID:** c221ce81-99df-487e-8c05-4329335e9f9a

**Checkov ID:** CKV_AZURE_19

**Severity:** INFO

**Subtype:** Build

**Frameworks:** ARM, Terraform, Bicep, TerraformPlan

### Description

The standard pricing tier enables threat detection for networks and virtual machines and allows greater defense-in-depth.
It provides threat intelligence, anomaly detection, and behavior analytics in the Azure Security Center.
Threat detection is provided by the Microsoft Security Response Center (MSRC).
////

### Fix - Runtime


* Azure Portal To change the policy using the Azure Portal, follow these steps:* 



. Log in to the Azure Portal at https://portal.azure.com.

. Navigate to the * Azure Security Center*.

. Select * Security policy* blade.

. To alter the the security policy for a subscription, click * Edit Settings*.

. Select * Pricing tier* blade.

. Select * Standard*.

. Select * Save*.


* CLI Command* 


To set the * Pricing Tier* to * Standard*, use the following command:


[source,shell]
----
{
 "az account get-access-token
--query
"{subscription:subscription,accessToken:accessToken}"
--out tsv | xargs -L1 bash -c 'curl -X PUT -H "Authorization: Bearer $1" -H "Content-Type:
application/json"
https://management.azure.com/subscriptions/$0/providers/Microsoft.Security/pr
icings/default?api-version=2017-08-01-preview -d@"input.json"'",
}
----

Where * input.json* contains the * Request body json data*, detailed below.


[source,shell]
----
{
 "{
 "id":
"/subscriptions/& lt;Your_Subscription_Id>/providers/Microsoft.Security/pricings/
default",
 "name": "default",
 "type": "Microsoft.Security/pricings",
 "properties": {
 "pricingTier": "Standard"
 }

}",
       
}
----
////
### Fix - Buildtime


*Terraform* 


* *Resource:* azurerm_security_center_subscription_pricing
* *Arguments:* tier


[source,go]
----
resource "azurerm_security_center_subscription_pricing" "example" {
 -   tier = "Free"
 +   tier = "Standard"
}
----


---

## Storage Account name does not follow naming rules

**Prisma Cloud Policy ID:** f06c6dbe-be9e-4966-b9ac-18fbe7f016c0

**Checkov ID:** CKV_AZURE_43

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform, TerraformPlan

### Description

Azure has the following https://docs.microsoft.com/en-us/azure/storage/common/storage-account-overview#naming-storage-accounts[rules for naming] your storage account:

* Names must be between 3 and 24 characters long
* Names may contain numbers and lowercase letters only
* Your storage account name must be unique

This policy ensures that you have not provided an invalid name for your Storage Account.

### Fix - Buildtime


*Terraform* 




[source,go]
----
resource "azurerm_storage_account" "camel_case" {
-  name  = "this-Is-Wrong"
+  name  = "thisisright"
}
----



---

## Storage for critical data are not encrypted with Customer Managed Key

**Prisma Cloud Policy ID:** 03752d85-99fb-4972-87b7-7d10db4cfd59

**Checkov ID:** 

**Severity:** HIGH

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

Enable sensitive data encryption at rest using Customer Managed Keys (CMKs) rather than Microsoft Managed keys.
By default, data in the storage account is encrypted using Microsoft Managed Keys at rest.
All Azure Storage resources are encrypted, including blobs, disks, files, queues, and tables.
All object metadata is also encrypted.
However, if you want to control and manage this encryption key yourself, you can specify a customer-managed key, that key is used to protect and control access to the key that encrypts your data.
You can also choose to automatically update the key version used for Azure Storage encryption whenever a new version is available in the associated Key Vault.

### Fix - Buildtime


*Terraform* 


* *Resource:* azurerm_resource_group, azurerm_key_vault, azurerm_key_vault_access_policy, azurerm_key_vault_key, azurerm_storage_account, azurerm_storage_account_customer_managed_key


[source,go]
----
data "azurerm_client_config" "current" {}

resource "azurerm_resource_group" "example" {
  name     = "example-resources"
  location = "West Europe"
}

resource "azurerm_key_vault" "example" {
  name                = "examplekv"
  location            = azurerm_resource_group.example.location
  resource_group_name = azurerm_resource_group.example.name
  tenant_id           = data.azurerm_client_config.current.tenant_id
  sku_name            = "standard"

  purge_protection_enabled = true
}

resource "azurerm_key_vault_access_policy" "client" {
  key_vault_id = azurerm_key_vault.example.id
  tenant_id    = data.azurerm_client_config.current.tenant_id
  object_id    = data.azurerm_client_config.current.object_id

  key_permissions    = ["Get", "Create", "Delete", "List", "Restore", "Recover", "UnwrapKey", "WrapKey", "Purge", "Encrypt", "Decrypt", "Sign", "Verify"]
  secret_permissions = ["Get"]
}

resource "azurerm_key_vault_key" "example" {
  name         = "tfex-key"
  key_vault_id = azurerm_key_vault.example.id
  key_type     = "RSA"
  key_size     = 2048
  key_opts     = ["decrypt", "encrypt", "sign", "unwrapKey", "verify", "wrapKey"]

  depends_on = [
    azurerm_key_vault_access_policy.client
  ]
}


resource "azurerm_storage_account" "ok_storage_account" {
  name                     = "examplestor"
  resource_group_name      = azurerm_resource_group.example.name
  location                 = azurerm_resource_group.example.location
  account_tier             = "Standard"
  account_replication_type = "GRS"

  identity {
    type = "SystemAssigned"
  }
}


resource "azurerm_storage_account_customer_managed_key" "ok_cmk" {
  storage_account_id = azurerm_storage_account.ok_storage_account.id
  key_vault_id       = azurerm_key_vault.example.id
  key_name           = azurerm_key_vault_key.example.name
}
----


---

## Azure storage account logging setting for blobs is disabled

**Prisma Cloud Policy ID:** 02cd347f-9091-4cb3-a221-e9f0e1cebabf

**Checkov ID:** 

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform, TerraformPlan

### Description

The Storage Blob service provides scalable, cost-efficient objective storage in the cloud.
Storage Logging happens server-side and allows details for both successful and failed requests to be recorded in the storage account.
These logs allow users to see the details of read, write, and delete operations against the blobs.
Storage Logging log entries contain the following information about individual requests: Timing information such as start time, end-to-end latency, and server latency, authentication details , concurrency information and the sizes of the request and response messages.
Storage Analytics logs contain detailed information about successful and failed requests to a storage service.
This information can be used to monitor individual requests and to diagnose issues with a storage service.
Requests are logged on a best-effort basis.
We recommend that you ensure Storage Logging is enabled for Blob Service for Read Requests

### Fix - Buildtime


*Terraform* 


* *Resource:* azurerm_resource_group, azurerm_log_analytics_workspace, azurerm_storage_account, azurerm_log_analytics_storage_insights,azurerm_storage_container


[source,go]
----
{
 "resource "azurerm_resource_group" "resource_group_ok" {
  name     = "example-resources"
  location = "West Europe"
}


resource "azurerm_log_analytics_workspace" "analytics_workspace_ok" {
  name                = "exampleworkspace"
  location            = azurerm_resource_group.resource_group_ok.location
  resource_group_name = azurerm_resource_group.resource_group_ok.name
  sku                 = "PerGB2018"
  retention_in_days   = 30
}


resource "azurerm_storage_account" "storage_account_ok" {
  name                     = "examplestoracc"
  resource_group_name      = azurerm_resource_group.resource_group_ok.name
  location                 = azurerm_resource_group.resource_group_ok.location
  account_tier             = "Standard"
  account_replication_type = "LRS"
}


resource "azurerm_log_analytics_storage_insights" "analytics_storage_insights_ok" {
  name                = "example-storageinsightconfig"
  resource_group_name = azurerm_resource_group.resource_group_ok.name
  workspace_id        = azurerm_log_analytics_workspace.analytics_workspace_ok.id

  storage_account_id  = azurerm_storage_account.storage_account_ok.id
  storage_account_key = azurerm_storage_account.storage_account_ok.primary_access_key
  blob_container_names= ["blobExample_ok"]
}


resource "azurerm_storage_container" "storage_container_ok" {
  name                   = "my-awesome-content.zip"
  storage_account_name   = azurerm_storage_account.storage_account_ok.name
  storage_container_name = azurerm_storage_container.storage_container_ok.name
  container_access_type  = "blob"
}


",
}
----


---

## Azure storage account logging setting for tables is disabled

**Prisma Cloud Policy ID:** cf24f5cf-c1c0-4029-943f-b61620a7d893

**Checkov ID:** 

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform, TerraformPlan

### Description

The Storage Table storage is a service that stores structure NoSQL data in the cloud, providing a key/attribute store with a schema less design.
Storage Logging happens server- side and allows details for both successful and failed requests to be recorded in the storage account.
These logs allow users to see the details of read, write, and delete operations against the tables.
Storage Logging log entries contain the following information about individual requests: Timing information such as start time, end-to-end latency, and server latency, authentication details , concurrency information and the sizes of the request and response messages.
Storage Analytics logs contain detailed information about successful and failed requests to a storage service.
This information can be used to monitor individual requests and to diagnose issues with a storage service.
Requests are logged on a best-effort basis.

### Fix - Buildtime


*Terraform* 


* *Resource:* azurerm_resource_group, azurerm_log_analytics_workspace, azurerm_storage_account, azurerm_log_analytics_storage_insights, azurerm_storage_table


[source,go]
----
{
 "resource "azurerm_resource_group" "blobExample_ok" {
  name     = "example-resources"
  location = "West Europe"
}


resource "azurerm_log_analytics_workspace" "blobExample_ok" {
  name                = "exampleworkspace"
  location            = azurerm_resource_group.blobExample_ok.location
  resource_group_name = azurerm_resource_group.blobExample_ok.name
  sku                 = "PerGB2018"
  retention_in_days   = 30
}


resource "azurerm_storage_account" "blobExample_ok" {
  name                     = "examplestoracc"
  resource_group_name      = azurerm_resource_group.blobExample_ok.name
  location                 = azurerm_resource_group.blobExample_ok.location
  account_tier             = "Standard"
  account_replication_type = "LRS"
}


resource "azurerm_log_analytics_storage_insights" "blobExample_ok" {
  name                = "example-storageinsightconfig"
  resource_group_name = azurerm_resource_group.blobExample_ok.name
  workspace_id        = azurerm_log_analytics_workspace.blobExample_ok.id

  storage_account_id  = azurerm_storage_account.blobExample_ok.id
  storage_account_key = azurerm_storage_account.blobExample_ok.primary_access_key
  table_names = ["myexampletable_ok"]
}


resource "azurerm_storage_table" "blobExample_ok" {
  name                   = "myexampletable_ok"
  storage_account_name   = azurerm_storage_account.blobExample_ok.name
  storage_container_name = azurerm_storage_container.blobExample_ok.name
}


",
}
----


---

## Active Directory is not used for authentication for Service Fabric

**Prisma Cloud Policy ID:** a34620b2-df70-4dfc-964d-dde263c6c80f

**Checkov ID:** CKV_AZURE_125

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

A Service Fabric cluster requires creating Azure Active Directory (AD) applications to control access to the cluster: one web application and one native application.
After the applications are created, you will be required to assign users to read-only and admin roles.

### Fix - Buildtime


*Terraform* 


* *Resource:* azurerm_service_fabric_cluster
* *Arguments:* azure_active_directory - (Optional) An azure_active_directory block as defined below.


[source,go]
----
resource "azurerm_service_fabric_cluster" "example" {
  ...
  + azure_active_directory {
  +     tenant_id = "tenant"
  }
  ...
            }
----


---

## AKS is not enabled for private clusters

**Prisma Cloud Policy ID:** 752df2ea-d7a3-4dc6-bac1-ec0a8379e86d

**Checkov ID:** CKV_AZURE_115

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

Enable the private cluster feature for your Azure Kubernetes Service cluster to ensure network traffic between your API server and your node pools remains on the private network only.
This is a common requirement in many regulatory and industry compliance standards.

### Fix - Buildtime


*Terraform* 


* *Resource:* azurerm_kubernetes_cluster
* *Arguments:* private_cluster_enabled


[source,go]
----
resource "azurerm_kubernetes_cluster" "example" {
                  ...
  +               private_cluster_enabled = true
                  
                }
----


---

## AKS does not use Azure policies add-on

**Prisma Cloud Policy ID:** b09005ec-87f5-47ce-bdff-3480eee73931

**Checkov ID:** CKV_AZURE_116

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

Azure Policy Add-on for AKS extends Gatekeeper v3, an admission controller webhook for Open Policy Agent (OPA), to apply at-scale enforcements and safeguards on your clusters in a centralized, consistent manner.

### Fix - Buildtime


*Terraform* 


* *Resource:* azurerm_kubernetes_cluster
* *Arguments:* addon_profile.azure_policy.enabled


[source,go]
----
resource "azurerm_kubernetes_cluster" "example" {
                  ...
+                  addon_profile {
+                    azure_policy {
+                      enabled = true
                    }
                  }         
                }
----


---

## Azure AKS cluster is not configured with disk encryption set

**Prisma Cloud Policy ID:** 2b3fa957-1875-4d35-b4b1-2355f04f6ab1

**Checkov ID:** CKV_AZURE_117

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

Disk encryption is a security measure that encrypts the data on a disk to protect it from unauthorized access or tampering.
When disk encryption is enabled for AKS, it encrypts the data on the disks that are used by the nodes in your cluster.
This can help to protect your data from being accessed or modified by unauthorized users, even if the disks are physically stolen or the data is accessed from an unauthorized location.

### Fix - Buildtime


*Terraform* 


* *Resource:* azurerm_kubernetes_cluster
* *Arguments:* disk_encryption_set_id


[source,go]
----
resource "azurerm_kubernetes_cluster" "example" {
              ...
 +            disk_encryption_set_id = "someId"
            }
----


---

## API management services do not use virtual networks

**Prisma Cloud Policy ID:** 2fe7b111-9608-48a5-8062-7878f8ca9c2e

**Checkov ID:** CKV_AZURE_107

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform, TerraformPlan

### Description

A virtual network is a logical network in Azure that is isolated from other networks.
When you configure your API management service to use a virtual network, you can control the inbound and outbound network traffic to and from your service using network security groups (NSGs) and service endpoints.
This can help to improve the security of your service and protect it from unauthorized access or attacks.

### Fix - Buildtime


*Terraform* 


* *Resource:* azurerm_api_management
* *Arguments:*  virtual_network_configuration


[source,go]
----
resource "azurerm_api_management" "example" {
                  ...
 +                virtual_network_configuration {
                    subnet_id = azure_subnet.subnet_not_public_ip.id 
                  }
                  ....
                }
----



---

## App service does not enable failed request tracing

**Prisma Cloud Policy ID:** 89c672d6-7436-4eb7-9565-e84ab87edc6c

**Checkov ID:** CKV_AZURE_66

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

By enabling failed request tracing for your app service, you can collect this information and use it to troubleshoot issues with your app and identify potential problems.
This can help to ensure that your app is running smoothly and is able to handle any errors that might occur.

### Fix - Buildtime


*Terraform* 


* *Resource:* azurerm_app_service
* *Arguments:* logs.failed_request_tracing_enabled


[source,go]
----
resource "azurerm_app_service" "example" {
             ...
  +           logs {
  +             failed_request_tracing_enabled = true
                }
             ...
              }
----


---

## Azure App service HTTP logging is disabled

**Prisma Cloud Policy ID:** 18aec02c-ae0e-4e2c-9e6f-72820d1b2909

**Checkov ID:** CKV_AZURE_63

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

By enabling HTTP logging for your app service, you can collect this information and use it to monitor and troubleshoot your app, as well as identify any potential security issues or threats.
This can help to ensure that your app is running smoothly and is secure from potential attacks.

### Fix - Buildtime


*Terraform* 


* *Resource:* azurerm_app_service
* *Arguments:* logs.http_logs


[source,go]
----
resource "azurerm_app_service" "example" {
              name                = "example-app-service"
              location            = azurerm_resource_group.example.location
              resource_group_name = azurerm_resource_group.example.name
              app_service_plan_id = azurerm_app_service_plan.example.id
            
+             logs {
+               http_logs {
                    retention_in_days = 4
                    retention_in_mb = 10
                }
              }
            
              app_settings = {
                "SOME_KEY" = "some-value"
              }
            
              connection_string {
                name  = "Database"
                type  = "SQLServer"
                value = "Server=some-server.mydomain.com;Integrated Security=SSPI"
              }
            }
----


---

## App services do not use Azure files

**Prisma Cloud Policy ID:** 5fffbe0b-dafe-4774-b8de-dad2231047c3

**Checkov ID:** CKV_AZURE_88

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

The content directory of an app service should be located on an Azure file share.
The storage account information for the file share must be provided before any publishing activity.

### Fix - Buildtime


*Terraform* 


* *Resource:* azurerm_app_service
* *Arguments:* storage_account.type


[source,go]
----
resource "azurerm_app_service" "example" {
              ...
 +            storage_account {
                name = "test_name"
 +              type = "AzureFiles"
                ...
                }
              }
----

---

## Azure application gateway does not have WAF enabled

**Prisma Cloud Policy ID:** ff7f6448-42a0-47fd-9e00-cb8b3cf21f0a

**Checkov ID:** CKV_AZURE_120

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform, TerraformPlan

### Description

WAF is a security feature that provides protection for web applications by inspecting incoming traffic and blocking malicious requests before they reach the application.
When WAF is enabled on an Azure application gateway, it analyzes incoming traffic to the gateway and blocks requests that are determined to be malicious based on a set of rules.
This can help to protect your application from a variety of threats, such as SQL injection attacks, cross-site scripting (XSS) attacks, and other types of attacks.

### Fix - Buildtime


*Terraform* 


* *Resource:* azurerm_application_gateway
* *Arguments:* waf_configuration.enabled


[source,go]
----
resource "azurerm_application_gateway" "network" {
              ...
+             waf_configuration {
+               enabled = true
              }
            }
----



---

## Application gateway does not use WAF in Detection or Prevention modes

**Prisma Cloud Policy ID:** 3dc2478c-bf25-4383-aaa1-30feb5cda586

**Checkov ID:** CKV_AZURE_122

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform, TerraformPlan

### Description

WAF has two modes: Detection and Prevention.
In Detection mode, WAF analyzes incoming traffic to the application gateway and logs any requests that are determined to be malicious based on a set of rules.
This can help you to identify potential security threats and take appropriate action to protect your application.
In Prevention mode, WAF analyzes incoming traffic to the application gateway and blocks any requests that are determined to be malicious based on a set of rules.
This can help to prevent malicious requests from reaching your application and potentially causing damage.

### Fix - Buildtime


*Terraform* 


* *Resource:* azurerm_web_application_firewall_policy
* *Arguments:* policy_settings.enabled +  policy_settings.mode


[source,go]
----
resource "azurerm_web_application_firewall_policy" "example" {
                                            ...
                      policy_settings {
+                       mode                        = "Prevention"
                        request_body_check          = true
                        file_upload_limit_in_mb     = 100
                        max_request_body_size_in_kb = 128
                    }
----



---

## Automatic OS image patching is disabled for Virtual Machine scale sets

**Prisma Cloud Policy ID:** a7575f87-132a-44f9-bb75-a32c8fede437

**Checkov ID:** CKV_AZURE_95

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

This policy enforces enabling automatic OS image patching on Virtual Machine Scale Sets to always keep Virtual Machines secure by safely applying latest security patches every month.

### Fix - Buildtime


*Terraform* 


* *Resource:* azurerm_virtual_machine_scale_set
* *Arguments:* automatic_os_upgrade


[source,go]
----
resource "azurerm_virtual_machine_scale_set" "example" {
          ...
 +        automatic_os_upgrade = true
          ...
        }
----


---

## Azure Automation account variables are not encrypted

**Prisma Cloud Policy ID:** fe857a62-4d04-4429-bd45-e502ccbd5c8d

**Checkov ID:** CKV_AZURE_73

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

If you have Automation Account Variables storing sensitive data that are not already encrypted, then you will need to delete them and recreate them as encrypted variables.
////

### Fix - Runtime


* In Azure CLI* 




[source,text]
----
{
 "Set-AzAutomationVariable -AutomationAccountName '{AutomationAccountName}' -Encrypted $true -Name '{VariableName}' -ResourceGroupName '{ResourceGroupName}' -Value '{Value}'",
}
----
////
### Fix - Buildtime


*Terraform* 


* *Resource:* azurerm_automation_variable_int
* *Arguments:* encrypted


[source,go]
----
resource "azurerm_automation_variable_int" "example" {
  ...
+ encrypted               = true
}
----


---

## Azure SQL servers which doesn't have Azure Active Directory admin configured

**Prisma Cloud Policy ID:** 22c0440e-dadc-4368-ac9a-404edc6417cd

**Checkov ID:** 

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

Use Azure Active Directory Authentication for authentication with SQL Database.
Azure Active Directory authentication is a mechanism to connect to Microsoft Azure SQL Database and SQL Data Warehouse by using identities in Azure Active Directory (Azure AD).
With Azure AD authentication, identities of database users and other Microsoft services can be managed in one central location.
Central ID management provides a single place to manage database users and simplifies permission management.
* It provides an alternative to SQL Server authentication.
* Helps stop the proliferation of user identities across database servers.
* Allows password rotation in a single place.
* Customers can manage database permissions using external (AAD) groups.
* It can eliminate storing passwords by enabling integrated Windows authentication and other forms of authentication supported by Azure Active Directory.
* Azure AD authentication uses contained database users to authenticate identities at the database level.
* Azure AD supports token-based authentication for applications connecting to SQL Database.
* Azure AD authentication supports ADFS (domain federation) or native user/password authentication for a local Azure Active Directory without domain synchronization.
* Azure AD supports connections from SQL Server Management Studio that use Active Directory Universal Authentication, which includes Multi-Factor Authentication (MFA).
MFA includes strong authentication with a range of easy verification options -- phone call, text message, smart cards with pin, or mobile app notification.

//

### Fix - Buildtime


*Terraform* 


* *Resource:* azurerm_resource_group, azurerm_sql_server, azurerm_sql_active_directory_administrator
* *Arguments:* server_name (of azurerm_sql_active_directory_administrator)


[source,go]
----
data "azurerm_client_config" "current" {}

resource "azurerm_resource_group" "example" {
  name     = "example-resources"
  location = "West Europe"
}

resource "azurerm_sql_server" "sql_server_good" {
  name                         = "mysqlserver"
  resource_group_name          = azurerm_resource_group.example.name
  location                     = azurerm_resource_group.example.location
  version                      = "12.0"
  administrator_login          = "4dm1n157r470r"
  administrator_login_password = "4-v3ry-53cr37-p455w0rd"
}


resource "azurerm_sql_active_directory_administrator" "example" {
+ server_name         = azurerm_sql_server.sql_server_good.name
  resource_group_name = azurerm_resource_group.example.name
  login               = "sqladmin"
  tenant_id           = data.azurerm_client_config.current.tenant_id
  object_id           = data.azurerm_client_config.current.object_id
}
----


---

## Azure Batch account does not use key vault to encrypt data

**Prisma Cloud Policy ID:** 7a43a61b-ebce-4d88-a9d5-90d6affb1431

**Checkov ID:** CKV_AZURE_76

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

Use customer-managed keys to manage the encryption at rest of your Batch account data.
By default, customer data is encrypted with service-managed keys, but customer-managed keys are commonly required to meet regulatory compliance standards.
Customer-managed keys enable the data to be encrypted with an Azure Key Vault key created and owned by you.
You have full control and responsibility for the key lifecycle, including rotation and management.

### Fix - Buildtime


*Terraform* 


* *Resource:* azurerm_batch_account
* *Arguments:* key_vault_reference


[source,go]
----
resource "azurerm_batch_account" "example" {
                            ...
+             key_vault_reference {
                id = "test"
                url = "https://test.com"
              }
            }
----


---

## Azure cache for Redis has public network access enabled

**Prisma Cloud Policy ID:** 446da765-1694-4f82-a6fe-3e657b5ac3d2

**Checkov ID:** CKV_AZURE_89

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform, TerraformPlan

### Description

By ensuring that your Azure cache for Redis is not public, you can help protect your data from unauthorized access or tampering.
Public cache for Redis are accessible over the internet, which can make them vulnerable to external threats such as hackers or malware.
By making it private, you can help ensure that only authorized users can access the data.

### Fix - Buildtime


*Terraform* 


* *Resource:* azurerm_redis_cache
* *Arguments:* public_network_access_enabled


[source,go]
----
resource "azurerm_redis_cache" "example" {
                      ...
+                     public_network_access_enabled  = false
                                            ...
                }
                    }
----



---

## Azure cognitive search does not disable public network access

**Prisma Cloud Policy ID:** 32e96093-7c64-4618-86e2-832848acbd92

**Checkov ID:** CKV_AZURE_124

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform, TerraformPlan

### Description

It is generally a good security practice to ensure that your Azure Cognitive Search instance does not have public network access enabled, as this means that it is only accessible from within your private network.
This can help to protect your search instance from unauthorized access, as external parties will not be able to connect to it over the internet.
It is especially important to ensure that public network access is disabled if your Azure Cognitive Search instance contains sensitive or confidential data.

### Fix - Buildtime


*Terraform* 


* *Resource:* azurerm_search_service
* *Arguments:* public_network_access_enabled


[source,go]
----
resource "azurerm_search_service" "example" {
              ...
 +            public_network_access_enabled = false
}
----



---

## Azure container container group is not deployed into a virtual network

**Prisma Cloud Policy ID:** dd2feacf-8890-43e9-ab55-651bf3ae1c03

**Checkov ID:** CKV_AZURE_98

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform, TerraformPlan

### Description

A virtual network is a logical network in Azure that is isolated from other networks.
When you deploy a container group into a virtual network, you can control the inbound and outbound network traffic to and from your container group using network security groups (NSGs) and service endpoints.
This can help to improve the security of your container group and protect it from unauthorized access or attacks.

### Fix - Buildtime


*Terraform* 


* *Resource:* azurerm_container_group
* *Arguments:* network_profile_id


[source,go]
----
resource "azurerm_container_group" "example" {
              ...
              
  +           network_profile_id = "network_profile_id"    
            }
----



---

## Azure Cosmos DB enables public network access

**Prisma Cloud Policy ID:** 24bcd432-30aa-4ec4-b379-c3d5a69cbd54

**Checkov ID:** CKV_AZURE_101

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform, TerraformPlan

### Description

By ensuring that your Azure Cosmos DB  is not public, you can help protect your data from unauthorized access or tampering.
Public Azure Cosmos DBs are accessible over the internet, which can make them vulnerable to external threats such as hackers or malware.
By making it private, you can help ensure that only authorized users can access the data.

### Fix - Buildtime


*Terraform* 


* *Resource:* azurerm_cosmosdb_account
* *Arguments:* public_network_access_enabled


[source,go]
----
resource "azurerm_cosmosdb_account" "db" {
        ...
 +    public_network_access_enabled = false

}
----


---

## Azure Data Explorer encryption at rest does not use a customer-managed key

**Prisma Cloud Policy ID:** f62f5111-f43b-442f-93fd-1b9b5625392d

**Checkov ID:** 

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

Enabling encryption at rest using a customer-managed key on your Azure Data Explorer cluster provides additional control over the key being used by the encryption at rest.
This feature is often applicable to customers with special compliance requirements and requires a Key Vault to managing the keys.

### Fix - Buildtime


*Terraform* 


* *Resource:* azurerm_kusto_cluster, azurerm_kusto_cluster_customer_managed_key
* *Arguments:* cluster_id  (of _azurerm_kusto_cluster_customer_managed_key_ )


[source,go]
----
{
 "resource "azurerm_kusto_cluster" "cluster_ok" {
  name                = "kustocluster"
  location            = azurerm_resource_group.rg.location
  resource_group_name = azurerm_resource_group.rg.name

  sku {
    name     = "Standard_D13_v2"
    capacity = 2
  }


  identity {
    type = "SystemAssigned"
  }

}

resource "azurerm_kusto_cluster_customer_managed_key" "example" {
  cluster_id   = azurerm_kusto_cluster.cluster_ok.id
  key_vault_id = azurerm_key_vault.example.id
  key_name     = azurerm_key_vault_key.example.name
  key_version  = azurerm_key_vault_key.example.version
}


",
}
----


---

## Azure Data Explorer cluster disk encryption is disabled

**Prisma Cloud Policy ID:** dcdc7713-2f14-447b-a8ce-9fe991e1a71c

**Checkov ID:** CKV_AZURE_74

**Severity:** INFO

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

Enabling encryption at rest using a customer-managed key on your Azure Data Explorer cluster provides additional control over the key being used by the encryption at rest.
This feature is often applicable to customers with special compliance requirements and requires a Key Vault to managing the keys.

### Fix - Buildtime


*Terraform* 


* *Resource:* azurerm_kusto_cluster
* *Arguments:* enable_disk_encryption


[source,go]
----
resource "azurerm_kusto_cluster" "example" {
    ...
  + enable_disk_encryption = true
}
----


---

## Azure Data Explorer cluster double encryption is disabled

**Prisma Cloud Policy ID:** 5baf83d2-8762-4269-aebd-5c3663652da0

**Checkov ID:** CKV_AZURE_75

**Severity:** INFO

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

Enabling double encryption helps protect and safeguard your data to meet your organizational security and compliance commitments.
When double encryption has been enabled, data in the storage account is encrypted twice, once at the service level and once at the infrastructure level, using two different encryption algorithms and two different keys.

### Fix - Buildtime


*Terraform* 


* *Resource:* azurerm_kusto_cluster
* *Arguments:* double_encryption_enabled


[source,go]
----
resource "azurerm_kusto_cluster" "example" {
  ...
+ double_encryption_enabled = true
}
----


---

## Azure data factories are not encrypted with a customer-managed key

**Prisma Cloud Policy ID:** 76436a36-e177-400f-8a7b-9d116f4d9340

**Checkov ID:** 

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

Use customer-managed keys to manage the encryption at rest of your Azure Data Factory.
By default, customer data is encrypted with service-managed keys, but customer-managed keys are commonly required to meet regulatory compliance standards.
Customer-managed keys enable the data to be encrypted with an Azure Key Vault key created and owned by you.
You have full control and responsibility for the key lifecycle, including rotation and management.

### Fix - Buildtime


*Terraform* 


* *Resource:* azurerm_data_factory, azurerm_data_factory_linked_service_key_vault
* *Arguments:* data_factory_name (of _azurerm_data_factory_linked_service_key_vault_ )


[source,go]
----
resource "azurerm_data_factory" "data_factory_good" {
  name                = "example"
  location            = "location"
  resource_group_name = "group"
}

resource "azurerm_data_factory_linked_service_key_vault" "factory_good" {
  name                = "example"
  resource_group_name = "example"
  data_factory_name   = azurerm_data_factory.data_factory_good.name
  key_vault_id        = "123456"
}
----


---

## Azure Data Factory (V2) configured with overly permissive network access

**Prisma Cloud Policy ID:** d96a6d5b-0399-45dc-8fac-db55d711710b

**Checkov ID:** CKV_AZURE_104

**Severity:** MEDIUM

**Subtype:** Build

**Frameworks:** Terraform, TerraformPlan

### Description

By ensuring that your Azure Data factory is not public, you can help protect your data from unauthorized access or tampering.
Public Azure Data factory instances are accessible over the internet, which can make them vulnerable to external threats such as hackers or malware.
By making it private, you can help ensure that only authorized users can access the data.

### Fix - Buildtime


*Terraform* 


* *Resource:* azurerm_data_factory
* *Arguments:* public_network_enabled


[source,go]
----
resource "azurerm_data_factory" "example" {
              ...
+             public_network_enabled = false
            }
----



---

## Azure Data Factory does not use Git repository for source control

**Prisma Cloud Policy ID:** 0bebac00-c052-496f-b226-3cfddcc71c9c

**Checkov ID:** CKV_AZURE_103

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

Azure Data Factory is an ETL service for serverless data integration and data transformation. Git is a version control system that allows for easier change tracking and collaboration.

Azure Data Factory allows you to configure a Git repository with either Azure Repos or GitHub.

### Fix - Buildtime


*Terraform* 


* *Resource:* azurerm_data_factory
* *Arguments:* github_configuration - (Optional) A github_configuration block as defined below.


[source,go]
----
resource "azurerm_data_factory" "example" {
  ....
    github_configuration {
    account_name    = "${var.account_name}"
    branch_name     = "${var.branch_name}"
    git_url         = "${var.git_url}"
    repository_name = "${var.repository_name}"
    root_folder     = "${var.root_folder}"
  }

}
----


---

## Azure Microsoft Defender for Cloud is set to Off for App Service

**Prisma Cloud Policy ID:** 8953512c-4b2f-4622-a3c8-fff004bfec66

**Checkov ID:** CKV_AZURE_61

**Severity:** INFO

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

Azure Defender is a cloud workload protection service that utilizes and agent-based deployment to analyze signals from Azure network fabric and the service control plane, to detect threats across all Azure resources.
It can also analyze non-Azure resources, utilizing Azure Arc, including those on-premises and in both AWS and GCP (once they've been onboarded).
Azure Defender for App Service detects attacks targeting applications running over App Service.

### Fix - Buildtime


*Terraform* 


* *Resource:* azurerm_security_center_subscription_pricing
* *Arguments:* resource_type - (Required) The resource type this setting affects.

Ensure that `AppServices` is declared to pass this check.


[source,go]
----
resource "azurerm_security_center_subscription_pricing" "example" {
  tier          = "Standard"
  resource_type = "AppServices,ContainerRegistry,KeyVaults,KubernetesService,SqlServers,SqlServerVirtualMachines,StorageAccounts,VirtualMachines,ARM,DNS"
}
----


---

## Azure Microsoft Defender for Cloud is set to Off for Azure SQL Databases

**Prisma Cloud Policy ID:** c3f78c20-8967-47a0-a02b-1efc3810c666

**Checkov ID:** CKV_AZURE_69

**Severity:** INFO

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

Azure Defender is a cloud workload protection service that utilizes and agent-based deployment to analyze signals from Azure network fabric and the service control plane, to detect threats across all Azure resources.
It can also analyze non-Azure resources, utilizing Azure Arc, including those on-premises and in both AWS and GCP (once they've been onboarded).
Azure Defender for SQL servers on machines extends the protections for your Azure-native SQL Servers to fully support hybrid environments and protect SQL servers (all supported version) hosted in Azure

### Fix - Buildtime


*Terraform* 


* *Resource:* azurerm_security_center_subscription_pricing
* *Arguments:* resource_type - (Required) The resource type this setting affects.

Ensure that `SqlServers` and `SqlServerVirtualMachines` are declared to pass this check.


[source,go]
----
resource "azurerm_security_center_subscription_pricing" "example" {
  tier          = "Standard"
  resource_type = "AppServices,ContainerRegistry,KeyVaults,KubernetesService,SqlServers,SqlServerVirtualMachines,StorageAccounts,VirtualMachines,ARM,DNS"
}
----


---

## Azure Microsoft Defender for Cloud is set to Off for Container Registries

**Prisma Cloud Policy ID:** be240ec3-9d49-4f6b-a40c-fd1bf1bf0783

**Checkov ID:** CKV_AZURE_86

**Severity:** HIGH

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

Azure Defender is a cloud workload protection service that utilizes and agent-based deployment to analyze signals from Azure network fabric and the service control plane, to detect threats across all Azure resources.
It can also analyze non-Azure resources, utilizing Azure Arc, including those on-premises and in both AWS and GCP (once they've been onboarded).
Azure Defender for container registries includes a vulnerability scanner to scan the images in Azure Resource Manager-based Azure Container Registry registries and provide deeper visibility image vulnerabilities.

### Fix - Buildtime


*Terraform* 


* *Resource:* azurerm_security_center_subscription_pricing
* *Arguments:* resource_type - (Required) The resource type this setting affects.

Ensure that `ContainerRegistry` is declared to pass this check.


[source,go]
----
resource "azurerm_security_center_subscription_pricing" "example" {
  tier          = "Standard"
  resource_type = "AppServices,ContainerRegistry,KeyVaults,KubernetesService,SqlServers,SqlServerVirtualMachines,StorageAccounts,VirtualMachines,ARM,DNS"
}
----


---

## Azure Microsoft Defender for Cloud is set to Off for Key Vault

**Prisma Cloud Policy ID:** 9706338d-291b-4937-be1e-752e251ac5a7

**Checkov ID:** CKV_AZURE_87

**Severity:** INFO

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

Azure Defender is a cloud workload protection service that utilizes and agent-based deployment to analyze signals from Azure network fabric and the service control plane, to detect threats across all Azure resources.
It can also analyze non-Azure resources, utilizing Azure Arc, including those on-premises and in both AWS and GCP (once they've been onboarded).
Azure Defender detects unusual and potentially harmful attempts to access or exploit Key Vault accounts.

### Fix - Buildtime


*Terraform* 


* *Resource:* azurerm_security_center_subscription_pricing
* *Arguments:* resource_type - (Required) The resource type this setting affects.

Ensure that `KeyVaults` is declared to pass this check.


[source,go]
----
resource "azurerm_security_center_subscription_pricing" "example" {
  tier          = "Standard"
  resource_type = "AppServices,ContainerRegistry,KeyVaults,KubernetesService,SqlServers,SqlServerVirtualMachines,StorageAccounts,VirtualMachines,ARM,DNS"
}
----


---

## Azure Security Center Defender set to Off for Kubernetes

**Prisma Cloud Policy ID:** f44b3781-8c35-4166-8772-36e61c5314e6

**Checkov ID:** CKV_AZURE_85

**Severity:** HIGH

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

Azure Defender is a cloud workload protection service that utilizes and agent-based deployment to analyze signals from Azure network fabric and the service control plane, to detect threats across all Azure resources.
It can also analyze non-Azure resources, utilizing Azure Arc, including those on-premises and in both AWS and GCP (once they've been onboarded).
Azure Defender for Kubernetes provides cluster-level threat protection by monitoring your AKS-managed services through the logs retrieved by Azure Kubernetes Service (AKS).

### Fix - Buildtime


*Terraform* 


* *Resource:* azurerm_security_center_subscription_pricing
* *Arguments:* resource_type - (Required) The resource type this setting affects.

Ensure that `KubernetesService` is declared to pass this check.


[source,go]
----
resource "azurerm_security_center_subscription_pricing" "example" {
  tier          = "Standard"
  resource_type = "AppServices,ContainerRegistry,KeyVaults,KubernetesService,SqlServers,SqlServerVirtualMachines,StorageAccounts,VirtualMachines,ARM,DNS"
}
----


---

## Azure Microsoft Defender for Cloud is set to Off for Servers

**Prisma Cloud Policy ID:** eb5f5af1-754d-4f6b-9c08-610a6974db16

**Checkov ID:** CKV_AZURE_55

**Severity:** INFO

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

Azure Defender is a cloud workload protection service that utilizes and agent-based deployment to analyze signals from Azure network fabric and the service control plane, to detect threats across all Azure resources.
It can also analyze non-Azure resources, utilizing Azure Arc, including those on-premises and in both AWS and GCP (once they've been onboarded).
Azure Defender for servers adds threat detection and advanced defenses for Windows and Linux machines.

### Fix - Buildtime


*Terraform* 


* *Resource:* azurerm_security_center_subscription_pricing
* *Arguments:* resource_type - (Required) The resource type this setting affects.

Ensure that `SqlServers` is declared to pass this check.


[source,go]
----
resource "azurerm_security_center_subscription_pricing" "example" {
  tier          = "Standard"
  resource_type = "AppServices,ContainerRegistry,KeyVaults,KubernetesService,SqlServers,SqlServerVirtualMachines,StorageAccounts,VirtualMachines,ARM,DNS"
}
----


---

## Azure Microsoft Defender for Cloud is set to Off for SQL servers on machines

**Prisma Cloud Policy ID:** 1f3ae628-17bf-4d0b-b2d1-a0fbb61bf19c

**Checkov ID:** CKV_AZURE_79

**Severity:** INFO

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

Azure Defender is a cloud workload protection service that utilizes and agent-based deployment to analyze signals from Azure network fabric and the service control plane, to detect threats across all Azure resources.
It can also analyze non-Azure resources, utilizing Azure Arc, including those on-premises and in both AWS and GCP (once they've been onboarded).
Azure Defender for SQL servers on machines extends the protections for your Azure-native SQL Servers to fully support hybrid environments and protect SQL servers (all supported version) hosted in Azure.

### Fix - Buildtime


*Terraform* 


* *Resource:* azurerm_security_center_subscription_pricing
* *Arguments:* resource_type - (Required) The resource type this setting affects.
Ensure that `SqlServers` and `SqlServerVirtualMachines` are declared to pass this check.


[source,go]
----
resource "azurerm_security_center_subscription_pricing" "example" {
  tier          = "Standard"
  resource_type = "AppServices,ContainerRegistry,KeyVaults,KubernetesService,SqlServers,SqlServerVirtualMachines,StorageAccounts,VirtualMachines,ARM,DNS"
}
----


---

## Azure Microsoft Defender for Cloud is set to Off for Storage

**Prisma Cloud Policy ID:** 5436f3cc-3815-44f4-ac09-b8418e1f8e1d

**Checkov ID:** CKV_AZURE_84

**Severity:** INFO

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

Azure Defender is a cloud workload protection service that utilizes and agent-based deployment to analyze signals from Azure network fabric and the service control plane, to detect threats across all Azure resources.
It can also analyze non-Azure resources, utilizing Azure Arc, including those on-premises and in both AWS and GCP (once they've been onboarded).
Azure Defender for Storage detects unusual and potentially harmful attempts to access or exploit storage accounts.

### Fix - Buildtime


*Terraform* 


* *Resource:* azurerm_security_center_subscription_pricing
* *Arguments:* resource_type - (Required) The resource type this setting affects.

Ensure that `StorageAccounts` is declared to pass this check.


[source,go]
----
resource "azurerm_security_center_subscription_pricing" "example" {
  tier          = "Standard"
  resource_type = "AppServices,ContainerRegistry,KeyVaults,KubernetesService,SqlServers,SqlServerVirtualMachines,StorageAccounts,VirtualMachines,ARM,DNS"
}
----


---

## Azure Event Grid domain public network access is enabled

**Prisma Cloud Policy ID:** 58c7b0ec-3c69-4879-bdab-35dd49536d7b

**Checkov ID:** CKV_AZURE_106

**Severity:** MEDIUM

**Subtype:** Build

**Frameworks:** Terraform, TerraformPlan

### Description

By ensuring that your Azure Event Grid domain is not public, you can help protect your data from unauthorized access or tampering.
Public Azure Event Grid domains are accessible over the internet, which can make them vulnerable to external threats such as hackers or malware.
By making it private, you can help ensure that only authorized users can access the data.

### Fix - Buildtime


*Terraform* 


* *Resource:* azurerm_eventgrid_domain
* *Arguments:* public_network_access_enabled


[source,go]
----
resource "azurerm_eventgrid_domain" "example" {
              ...
+             public_network_access_enabled = false
              }
----



---

## Azure file sync enables public network access

**Prisma Cloud Policy ID:** 7a1f479f-5ccf-4505-a2c2-ff8c2b65d6c0

**Checkov ID:** CKV_AZURE_64

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform, TerraformPlan

### Description

By ensuring that your Azure file sync is not public, you can help protect your data from unauthorized access or tampering.
Public Azure file sync are accessible over the internet, which can make them vulnerable to external threats such as hackers or malware.
By making it private, you can help ensure that only authorized users can access the data.

### Fix - Buildtime


*Terraform* 


* *Resource:* azurerm_storage_sync
* *Arguments:* incoming_traffic_policy


[source,go]
----
resource "azurerm_storage_sync" "test" {
                            ...
+             incoming_traffic_policy = AllowVirtualNetworksOnly
            }
----



---

## Azure Front Door does not have the Azure Web application firewall (WAF) enabled

**Prisma Cloud Policy ID:** 5ef0bea5-11c9-497d-9637-4a430368c754

**Checkov ID:** CKV_AZURE_121

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform, TerraformPlan

### Description

WAF is a security feature that provides protection for web applications by inspecting incoming traffic and blocking malicious requests before they reach the application.
When WAF is enabled on an Azure Front Door, it analyzes incoming traffic to the front door and blocks requests that are determined to be malicious based on a set of rules.
This can help to protect your application from a variety of threats, such as SQL injection attacks, cross-site scripting (XSS) attacks, and other types of attacks.

### Fix - Buildtime


*Terraform* 


* *Resource:* azurerm_frontdoor
* *Arguments:* web_application_firewall_policy_link_id


[source,go]
----
resource "azurerm_frontdoor" "example" {
              ...
+             web_application_firewall_policy_link_id = "this_is_id"
              ...
            }
----



---

## Azure front door does not use WAF in Detection or Prevention modes

**Prisma Cloud Policy ID:** 53b040ee-039c-49f2-82dd-d4187eacf5fd

**Checkov ID:** CKV_AZURE_123

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform, TerraformPlan

### Description

WAF has two modes: Detection and Prevention.
In Detection mode, WAF analyzes incoming traffic to the Azure front door and logs any requests that are determined to be malicious based on a set of rules.
This can help you to identify potential security threats and take appropriate action to protect your application.
In Prevention mode, WAF analyzes incoming traffic to the application gateway and blocks any requests that are determined to be malicious based on a set of rules.
This can help to prevent malicious requests from reaching your application and potentially causing damage.

### Fix - Buildtime


*Terraform* 


* *Resource:* azurerm_frontdoor_firewall_policy
* *Arguments:* policy_settings.enabled + policy_settings.mode


[source,go]
----
resource "azurerm_frontdoor_firewall_policy" "example" {

                                            ...
                      policy_settings {
 +                      enabled                     = true
 +                      mode                        = "Prevention"
                        request_body_check          = true
                        file_upload_limit_in_mb     = 100
                        max_request_body_size_in_kb = 128
                      }
                      ...
                    }
----



---

## Azure IoT Hub enables public network access

**Prisma Cloud Policy ID:** 53001655-cd04-47e1-93cc-406be8836f38

**Checkov ID:** CKV_AZURE_108

**Severity:** MEDIUM

**Subtype:** Build

**Frameworks:** Terraform, TerraformPlan

### Description

By ensuring that your IoT Hub is not public, you can help protect your data from unauthorized access or tampering.
Public IoT Hubs are accessible over the internet, which can make them vulnerable to external threats such as hackers or malware.
By making it private, you can help ensure that only authorized users can access the data.

### Fix - Buildtime


*Terraform* 


* *Resource:* azurerm_iothub
* *Arguments:* public_network_access_enabled


[source,go]
----
resource "azurerm_iothub" "example" {
                ...
+             public_network_access_enabled = false
              route {
                name           = "export"
                source         = "DeviceMessages"
                condition      = "true"
                endpoint_names = ["export"]
                enabled        = true
              }
                        ...
            }
----



---

## Azure Synapse Workspaces do not enable managed virtual networks

**Prisma Cloud Policy ID:** 83494f5a-bfc0-418d-8b68-3bb20e5e4505

**Checkov ID:** CKV_AZURE_58

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform, TerraformPlan

### Description

Enabling managed virtual networks in Azure Synapse Workspaces can help to improve security and isolation for your data and workloads.
By using a managed virtual network, you can control access to your data and resources by defining network security rules and configuring network routing.
Managed virtual networks can also help to improve the performance of your data and analytics workloads by reducing network latency and optimizing network traffic.

### Fix - Buildtime


*Terraform* 


* *Resource:* azurerm_synapse_workspace
* *Arguments:* managed_virtual_network_enabled


[source,go]
----
resource "azurerm_synapse_workspace" "example" {
                            ...
+             managed_virtual_network_enabled      = true                
            }
----



---

## Azure Synapse workspaces have IP firewall rules attached

**Prisma Cloud Policy ID:** 505eef98-6fa3-4982-908a-991d8870e54a

**Checkov ID:** 

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform, TerraformPlan

### Description

IP firewall rules in Azure Synapse are used to control inbound and outbound network traffic to and from your workspace.
By attaching IP firewall rules to your workspace, you can control which IP addresses or ranges have access to your workspace and what actions they can perform.
However, attaching IP firewall rules to your workspace can also introduce potential security risks because it allows you to specify specific IP addresses or ranges that have access to your workspace.
If an attacker is able to determine the IP address of your workspace, they could potentially gain access to it if the IP address is included in the firewall rules.

### Fix - Buildtime


*Terraform* 


* *Resource:* azurerm_synapse_firewall_rule, azurerm_resource_group, azurerm_synapse_workspace
* *Arguments:* synapse_workspace_id (of _azurerm_synapse_firewall_rule_ )


[source,go]
----
resource "azurerm_resource_group" "example" {
  name     = "example-resources"
  location = "West Europe"
}

resource "azurerm_synapse_workspace" "workspace_good" {
  name                                 = "example"
  sql_administrator_login              = "sqladminuser"
  sql_administrator_login_password     = "H@Sh1CoR3!"
  managed_virtual_network_enabled      = true
  tags = {
    Env = "production"
  }
}


resource "azurerm_synapse_firewall_rule" "firewall_rule" {
  name                 = "AllowAll"
  synapse_workspace_id = azurerm_synapse_workspace.workspace_bad.id
  start_ip_address     = "0.0.0.0"
  end_ip_address       = "255.255.255.255"
}
----



---

## CORS allows resource to access app services

**Prisma Cloud Policy ID:** 50ef4f8f-614c-43dc-84bb-f22dbbbd1a8a

**Checkov ID:** CKV_AZURE_57

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

Cross-Origin Resource Sharing (CORS) should not allow all domains to access your web application.
Allow only required domains to interact with your web app.

### Fix - Buildtime


*Terraform* 


* *Resource:* azurerm_app_service
* *Arguments:* cors


[source,go]
----
resource "azurerm_app_service" "example" {
                 ...                        
                site_config {
+             cors {
+                    allowed_origins = ["192.0.0.1"]
+                                   }
            }
----


---

## CORS allows resources to access function apps

**Prisma Cloud Policy ID:** 1c775345-9c89-47fb-880f-f2a0c3be6f21

**Checkov ID:** CKV_AZURE_62

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

Cross-Origin Resource Sharing (CORS) should not allow all domains to access your Function app.
Allow only required domains to interact with your Function app.

### Fix - Buildtime


*Terraform* 


* *Resource:* azurerm_function_app
* *Arguments:* site_config.cors


[source,go]
----
resource "azurerm_function_app" "example" {
                ...
                site_config {
+                 cors {
+                     allowed_origins = ["192.0.0.1"]
                  }
                }
              }
----


---

## Cosmos DB Accounts do not have CMKs encrypting data at rest

**Prisma Cloud Policy ID:** 51ba0997-2c15-4113-a1e9-81500b84e4fb

**Checkov ID:** CKV_AZURE_100

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

Data stored in Azure Cosmos account is automatically encrypted with keys managed by Microsoft (service-managed keys).
Customer-managed keys (CMKs) give users total control over the keys used by Azure Cosmos DB to encrypt their data at rest.
Built as an additional encryption layer on top of the Azure Cosmos DB default encryption at rest with service managed keys, it uses Azure Key Vault to store encryption keys and provides a way to implement double encryption.

### Fix - Buildtime


*Terraform* 


* *Resource:* azurerm_cosmosdb_account
* *Arguments:* key_vault_key_id - (Optional) A versionless Key Vault Key ID for CMK encryption.

Changing this forces a new resource to be created.


[source,go]
----
{
 "resource "azurerm_cosmosdb_account" "db" {
  name                = "tfex-cosmos-db-${random_integer.ri.result}"
  location            = azurerm_resource_group.rg.location
  resource_group_name = azurerm_resource_group.rg.name
  offer_type          = "Standard"
  kind                = "GlobalDocumentDB"

  enable_automatic_failover = true

  capabilities {
    name = "EnableAggregationPipeline"
  }


  capabilities {
    name = "mongoEnableDocLevelTTL"
  }


  capabilities {
    name = "MongoDBv3.4"
  }


  consistency_policy {
    consistency_level       = "BoundedStaleness"
    max_interval_in_seconds = 10
    max_staleness_prefix    = 200
  }


  geo_location {
    location          = var.failover_location
    failover_priority = 1
  }


  geo_location {
    location          = azurerm_resource_group.rg.location
    failover_priority = 0
  }

}
",
}
----


---

## Unencrypted Data Lake Store accounts

**Prisma Cloud Policy ID:** 02889fff-fde0-4b22-b63c-08d49724af32

**Checkov ID:** CKV_AZURE_105

**Severity:** MEDIUM

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

Azure Data Lake Storage Gen2 is a set of capabilities dedicated to big data analytics, built on Azure Blob storage.
Data Lake Storage Gen2 converges the capabilities of Azure Data Lake Storage Gen1 with Azure Blob storage.
Data Lake Storage Gen1 supports encryption of data both at rest and in transit.
For data at rest, Data Lake Storage Gen1 supports "on by default," transparent encryption.

### Fix - Buildtime


*Terraform* 


* *Resource:* xyz
* *Arguments:* encryption_state - (Optional) Is Encryption enabled on this Data Lake Store Account?

Possible values are Enabled or Disabled.
Defaults to Enabled.
encryption_type - (Optional) The Encryption Type used for this Data Lake Store Account.
Currently can be set to ServiceManaged when encryption_state is Enabled - and must be a blank string when it's Disabled.


[source,go]
----
{
 "resource "azurerm_data_lake_store" "example" {
  ...
  encryption_state    = "Enabled"
  encryption_type     = "ServiceManaged"
}

",
}
----


---

## Azure Function App authentication is off

**Prisma Cloud Policy ID:** 90dc2872-7c50-4a57-a2af-4fc6fea535c5

**Checkov ID:** CKV_AZURE_56

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

Azure App Service Authentication is a feature that can prevent anonymous HTTP requests from reaching the Function app, or authenticate those that have tokens before they reach the Function app.

### Fix - Buildtime


*Terraform* 


* *Resource:* azurerm_function_app
* *Arguments:* auth_settings.enabled


[source,go]
----
resource "azurerm_function_app" "example" {
              ...
 +            auth_settings {
 +              enabled = true
              }
            }
----


---

## Azure Function App doesn't redirect HTTP to HTTPS

**Prisma Cloud Policy ID:** 46d8388d-72e4-413c-9a44-3670df42cfea

**Checkov ID:** CKV_AZURE_70

**Severity:** MEDIUM

**Subtype:** Build

**Frameworks:** Terraform, TerraformPlan

### Description

By ensuring that function apps are only accessible over HTTPS, you can help to protect the data transmitted to and from your app from being accessed or modified by unauthorized parties.
This can help to improve the security of your app and protect it from potential threats such as man-in-the-middle attacks or data breaches.

### Fix - Buildtime


*Terraform* 


* *Resource:* azurerm_app_service
* *Arguments:* https_only


[source,go]
----
resource "azurerm_app_service" "example" {
                            ...
 +            https_only          = true
            }
----



---

## Azure Function App doesn't use HTTP 2.0

**Prisma Cloud Policy ID:** 6865e87f-5045-4319-bc32-b659bde8e3a2

**Checkov ID:** CKV_AZURE_67

**Severity:** INFO

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

This policy identifies Azure Function App which doesn't use HTTP 2.0.
HTTP 2.0 has additional performance improvements on the head-of-line blocking problem of the old HTTP version, header compression, and prioritization of requests.
HTTP 2.0 no longer supports HTTP 1.1's chunked transfer encoding mechanism, as it provides its own, more efficient, mechanisms for data streaming.

////

### Fix - Runtime


* In Azure Console* 



. Log in to the Azure portal

. Navigate to Function App

. Click on the reported Function App

. Under Setting section, Click on 'Configuration'

. Under 'General Settings' tab, In 'Platform settings', Set 'HTTP version' to '2.0'

. Click on 'Save'.


* In Azure CLI* 


If Function App Hosted in Linux using Consumption (Serverless) Plan follow below steps Azure CLI Command


[source,text]
----
{
 " - az functionapp config set --http20-enable true --name MyFunctionApp --resource-group MyResourceGroup
",
}
----
////

### Fix - Buildtime


*Terraform* 


* *Resource:* azurerm_function_app
* *Arguments:* site_config.http2_enabled


[source,go]
----
resource "azurerm_function_app" "example" {
           ...
+          site_config {
+          http2_enabled = true
          }
        }
----


---

## Azure App Service Web app does not use latest Java version

**Prisma Cloud Policy ID:** 5aebd2ef-e2d2-4b3a-8d35-70e1d2b4de79

**Checkov ID:** CKV_AZURE_83

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

Azure App Service web applications developed with the Java software stack should use the latest available version of Java to ensure the latest security fixes are in use.

### Fix - Buildtime


*Terraform* 


* *Resource:* azurerm_app_service
* *Arguments:* java_version - (Optional) The version of Java to use.

If specified java_container and java_container_version must also be specified.
Possible values are 1.7, 1.8 and 11 and their specific versions - except for Java 11 (e.g.
1.7.0_80, 1.8.0_181, 11)


[source,go]
----
{
 "resource "azurerm_app_service" "example" {
  ...
  site_config {
+   java_version = "11"
  }

}
",
}
----


---

## Key vault does not allow firewall rules settings

**Prisma Cloud Policy ID:** ba230f7b-fea0-405b-b022-bc0bded68577

**Checkov ID:** CKV_AZURE_109

**Severity:** MEDIUM

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

Key vault's firewall prevents unauthorized traffic from reaching your key vault and provides an additional layer of protection for your secrets.
Enable the firewall to make sure that only traffic from allowed networks can access your key vault.
By defining "bypass=AzureServices" and "default_action= "deny" - only matched ip_rules and/or virtual_network_subnet_ids will be passed

### Fix - Buildtime


*Terraform* 


* *Resource:* azurerm_key_vault
* *Arguments:* network_acls.default_action


[source,go]
----
resource "azurerm_key_vault" "example" {
                  ...
 +                network_acls {
 +                  default_action = "Deny"
 +                  bypass = "AzureServices" 
                  }
                }
----



---

## Azure Key Vault Purge protection is not enabled

**Prisma Cloud Policy ID:** 5238e9c3-3e2e-4d94-b492-261eedc01a2e

**Checkov ID:** CKV_AZURE_110

**Severity:** INFO

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

Purge protection is an optional Key Vault behavior and is not enabled by default.
Purge protection can only be enabled once soft-delete is enabled.
It can be turned on via CLI or PowerShell.
When purge protection is on, a vault or an object in the deleted state cannot be purged until the retention period has passed.
Soft-deleted vaults and objects can still be recovered, ensuring that the retention policy will be followed.
The default retention period is 90 days, but it is possible to set the retention policy interval to a value from 7 to 90 days through the Azure portal.
Once the retention policy interval is set and saved it cannot be changed for that vault.

### Fix - Buildtime


*Terraform* 


* *Resource:* azurerm_key_vault
* *Arguments:* purge_protection_enabled - (Optional) Is Purge Protection enabled for this Key Vault?

Defaults to false.


[source,go]
----
resource "azurerm_key_vault" "example" {
        ...
+  purge_protection_enabled    = true
}
----

---

## Key vault does not enable soft-delete

**Prisma Cloud Policy ID:** 01fb7eb5-26d1-4cfa-8c8e-eae7d5fa5683

**Checkov ID:** CKV_AZURE_111

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

Deleting a key vault without soft delete enabled permanently deletes all secrets, keys, and certificates stored in the key vault.
Accidental deletion of a key vault can lead to permanent data loss.
Soft delete allows you to recover an accidentally deleted key vault for a configurable retention period.

### Fix - Buildtime


*Terraform* 


* *Resource:* azurerm_key_vault
* *Arguments:* soft_delete_retention_days - (Optional) The number of days that items should be retained for once soft-deleted.

This value can be between 7 and 90 (the default) days.


[source,go]
----
resource "azurerm_key_vault" "example" {
  ...
+   soft_delete_retention_days  = 7
}
----


---

## Key vault key is not backed by HSM

**Prisma Cloud Policy ID:** 13e037b0-68b4-4cac-aca6-4df4c9f98192

**Checkov ID:** CKV_AZURE_112

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

For added assurance, when you use Azure Key Vault, you can import or generate keys in hardware security modules (HSMs) that never leave the HSM boundary.
This scenario is often referred to as bring your own key, or BYOK.
Azure Key Vault uses nCipher nShield family of HSMs (FIPS 140-2 Level 2 validated) to protect your keys.
You should be aware of the cost implications of using an HSM and whether this fits in with your security posture.

### Fix - Buildtime


*Terraform* 


* *Resource:* azurerm_key_vault_key
* *Arguments:* key_type - (Required) Specifies the Key Type to use for this Key Vault Key.

Possible values are EC (Elliptic Curve), EC-HSM, Oct (Octet), RSA and RSA-HSM.
Changing this forces a new resource to be created.


[source,go]
----
resource "azurerm_key_vault_key" "generated" {
  ...
+  key_type     = "RSA-HSM"
  ...
}
----

Select an option with "-HSM" to pass this check.


---

## Key vault secrets do not have content_type set

**Prisma Cloud Policy ID:** bf534684-b59a-4ce7-b012-430296bb7120

**Checkov ID:** CKV_AZURE_114

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

Azure Key Vault is a service for Secrets management to securely store and control access to tokens, passwords, certificates, API keys, and other secrets.
A content type tag helps identify whether a secret is a password, connection string, etc.
Different secrets have different rotation requirements.
Content type tag should be set on secrets.

### Fix - Buildtime


*Terraform* 


* *Resource:* azurerm_key_vault
* *Arguments:* content_type - (Optional) Specifies the content type for the Key Vault Secret.


[source,go]
----
resource "azurerm_key_vault" "example" {
  name                       = "examplekeyvault"
  location                   = azurerm_resource_group.example.location
  resource_group_name        = azurerm_resource_group.example.name
  tenant_id                  = data.azurerm_client_config.current.tenant_id
  sku_name                   = "premium"
  soft_delete_retention_days = 7
  + content_type = "text/plain"
}
----


---

## Managed disks do not use a specific set of disk encryption sets for customer-managed key encryption

**Prisma Cloud Policy ID:** dd3f21d1-4b56-4a6d-a4ad-58b126d2791b

**Checkov ID:** CKV_AZURE_93

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

Requiring a specific set of disk encryption sets to be used with managed disks give you control over the keys used for encryption at rest.
You are able to select the allowed encrypted sets and all others are rejected when attached to a disk.

### Fix - Buildtime


*Terraform* 


* *Resource:* azurerm_managed_disk
* *Arguments:*  disk_encryption_set_id


[source,go]
----
resource "azurerm_managed_disk" "source" {
              name                 = "acctestmd1"
              location             = "West US 2"
              resource_group_name  = azurerm_resource_group.example.name
              storage_account_type = "Standard_LRS"
              create_option        = "Empty"
              disk_size_gb         = "1"
+             disk_encryption_set_id = "koko"
              tags = {
                environment = "staging"
              }
            }
----


---

## Azure App Service Web app doesn't have a Managed Service Identity

**Prisma Cloud Policy ID:** 21380788-802e-45bb-9927-779c7a3ff255

**Checkov ID:** CKV_AZURE_71

**Severity:** INFO

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

Managed service identity in App Service makes the app more secure by eliminating secrets from the app, such as credentials in the connection strings.
When registering with Azure Active Directory in the app service, the app will connect to other Azure services securely without the need of username and passwords.

////

### Fix - Runtime


* In Azure Console* 



. Log in to the Azure portal.

. Navigate to App Services.

. Click on the reported App.

. Under Setting section, Click on 'Identity'.

. Ensure that 'Status' is set to 'On'.
////

### Fix - Buildtime


*Terraform* 


* *Resource:* azurerm_app_service
* *Arguments:* identity.type


[source,go]
----
resource "azurerm_app_service" "example" {
              ...
  +           identity {
  +             type = "SystemAssigned"
                }
              }
----


---

## MariaDB server does not enable geo-redundant backups

**Prisma Cloud Policy ID:** 2bd10e93-cbe7-4224-98bd-6fb5472d5418

**Checkov ID:** CKV_AZURE_129

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

Ensure that your Microsoft Azure MariaDB database servers have geo-redundant backups enabled, to allow you to restore your MariaDB servers to a different Azure region in the event of a regional outage or a disaster.
Geo-restore is the default recovery option when your MariaDB database server is unavailable because of a large-scale incident, such as a natural disaster, occurs in the region where the database server is hosted.

.During geo-restore, the MariaDB server configuration can be changed.
These configuration changes include compute generation, vCore, backup retention period and backup redundancy options.
////

### Fix - Runtime
* In Azure console* 


. Sign in to * Azure Management Console*.

. Navigate to * All resource**s blade at https://portal.azure.com/#blade/HubsExtension/BrowseAll to access all your Microsoft Azure resources.

. From the Type filter box, select Azure Database for MariaDB server to list the MariaDB servers provisioned within your Azure account.

. Click on the name of the MariaDB database server that you want to examine.

. In the navigation panel, under Settings, select Pricing tier to access the pricing tier settings available for the selected MariaDB server.

. On the Pricing tier page, in the Backup Redundancy Options section, check the backup redundancy tier configured for the database server.
+
If the selected tier is Locally Redundant, the data can be recovered from within the current region only, therefore the Geo-Redundant backup feature is not enabled for the selected Microsoft Azure MariaDB database server.

. Repeat steps no.
+
4 -- 6 for each MariaDB database server available in the current Azure subscription.

. Repeat steps no.
+
3 -- 7 for each subscription created in your Microsoft Azure cloud account.
////

### Fix - Buildtime


*Terraform* 


* *Resource:* azurerm_mariadb_server
* *Arguments:* geo_redundant_backup_enabled


[source,go]
----
resource "azurerm_mariadb_server" "example" {
            ...
+           geo_redundant_backup_enabled  = true
        }
----


---

## Microsoft Antimalware is not configured to automatically update Virtual Machines

**Prisma Cloud Policy ID:** 1a58fc83-8975-442f-8448-ec3f00893de8

**Checkov ID:** 

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

This policy audits any Windows virtual machine not configured with automatic update of Microsoft Antimalware protection signatures.

### Fix - Buildtime


*Terraform* 


* *Resource:* azurerm_virtual_machine, azurerm_virtual_machine_extension
* *Arguments:* virtual_machine_id (of * azurerm_virtual_machine_extension* )


[source,go]
----
{
 "resource "azurerm_virtual_machine" "virtual_machine_good_1" {
  name                  = "acctvm"
  location              = "location"
  resource_group_name   = "group"
  network_interface_ids = ["id"]
  vm_size               = "Standard_F2"
  storage_os_disk {
    name          = "myosdisk1"
    caching       = "ReadWrite"
    create_option = "FromImage"
  }

}


resource "azurerm_virtual_machine_extension" "extension_good_1" {
  name                 = "hostname"
+ virtual_machine_id   = azurerm_virtual_machine.virtual_machine_good_1.id
  publisher            = "Microsoft.Azure.Security"
  type                 = "IaaSAntimalware"
  type_handler_version = "2.0"
  auto_upgrade_minor_version = true
}

",
}
----


---

## My SQL server disables geo-redundant backups

**Prisma Cloud Policy ID:** 3e47b7e8-5bd9-4b23-8d8e-90ed96249654

**Checkov ID:** CKV_AZURE_94

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

Ensure that your Microsoft Azure My SQL database servers have geo-redundant backups enabled, to allow you to restore your My SQL servers to a different Azure region in the event of a regional outage or a disaster.
Geo-restore is the default recovery option when your My SQL database server is unavailable because of a large-scale incident, such as a natural disaster, occurs in the region where the database server is hosted.

.During geo-restore, the My SQL server configuration can be changed.
These configuration changes include compute generation, vCore, backup retention period and backup redundancy options.
////

### Fix - Runtime
* In Azure console* 


. Sign in to * Azure Management Console*.

. Navigate to * All resource**s blade at https://portal.azure.com/#blade/HubsExtension/BrowseAll to access all your Microsoft Azure resources.

. From the Type filter box, select Azure Database for My SQL server to list the My SQL servers provisioned within your Azure account.

. Click on the name of the My SQL database server that you want to examine.

. In the navigation panel, under Settings, select Pricing tier to access the pricing tier settings available for the selected My SQL server.

. On the Pricing tier page, in the Backup Redundancy Options section, check the backup redundancy tier configured for the database server.
+
If the selected tier is Locally Redundant, the data can be recovered from within the current region only, therefore the Geo-Redundant backup feature is not enabled for the selected Microsoft Azure My SQL database server.

. Repeat steps no.
+
4 -- 6 for each My SQL database server available in the current Azure subscription.

. Repeat steps no.
+
3 -- 7 for each subscription created in your Microsoft Azure cloud account.
////

### Fix - Buildtime


*Terraform* 


* *Resource:* azurerm_mysql_server
* *Arguments:* geo_redundant_backup_enabled


[source,go]
----
resource "azurerm_mysql_server" "example" {
  ...
+ geo_redundant_backup_enabled = true
}
----


---

## My SQL server does not enable Threat Detection policy

**Prisma Cloud Policy ID:** a2c15b15-6ca3-4c3f-a4de-923ff60abd26

**Checkov ID:** CKV_AZURE_127

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

Enable Advanced Threat Detection on your non-Basic tier Azure database for MySQL servers to detect anomalous activities indicating unusual and potentially harmful attempts to access or exploit databases.

### Fix - Buildtime


*Terraform* 


* *Resource:* azurerm_mysql_server
* *Arguments:* threat_detection_policy.enabled


[source,text]
----
resource "azurerm_mysql_server" "example" {
              ... 
+             threat_detection_policy {
+                 enabled = true
              }
            }
----


---

## MySQL server does not enable customer-managed key for encryption

**Prisma Cloud Policy ID:** e0fb57de-942d-4e6e-b9df-3342c415bc21

**Checkov ID:** 

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

Use customer-managed keys to manage the encryption at rest of your MySQL servers.
By default, the data is encrypted at rest with service-managed keys, but customer-managed keys are commonly required to meet regulatory compliance standards.
Customer-managed keys enable the data to be encrypted with an Azure Key Vault key created and owned by you.
You have full control and responsibility for the key lifecycle, including rotation and management.

### Fix - Buildtime


*Terraform* 


* *Resource:* azurerm_resource_group,azurerm_key_vault,  azurerm_key_vault_access_policy, azurerm_key_vault_key, azurerm_mysql_server, azurerm_mysql_server_key


[source,go]
----
{
 "resource "azurerm_resource_group" "ok" {
  name     = "ok-resources"
  location = "West Europe"
}


resource "azurerm_key_vault" "ok" {
  name                     = "okkv"
  location                 = azurerm_resource_group.ok.location
  resource_group_name      = azurerm_resource_group.ok.name
  tenant_id                = data.azurerm_client_config.current.tenant_id
  sku_name                 = "premium"
  purge_protection_enabled = true
}


resource "azurerm_key_vault_access_policy" "server" {
  key_vault_id       = azurerm_key_vault.ok.id
  tenant_id          = data.azurerm_client_config.current.tenant_id
  object_id          = azurerm_mysql_server.ok.identity.0.principal_id
  key_permissions    = ["get", "unwrapkey", "wrapkey"]
  secret_permissions = ["get"]
}


resource "azurerm_key_vault_access_policy" "client" {
  key_vault_id       = azurerm_key_vault.ok.id
  tenant_id          = data.azurerm_client_config.current.tenant_id
  object_id          = data.azurerm_client_config.current.object_id
  key_permissions    = ["get", "create", "delete", "list", "restore", "recover", "unwrapkey", "wrapkey", "purge", "encrypt", "decrypt", "sign", "verify"]
  secret_permissions = ["get"]
}


resource "azurerm_key_vault_key" "ok" {
  name         = "tfex-key"
  key_vault_id = azurerm_key_vault.ok.id
  key_type     = "RSA"
  key_size     = 2048
  key_opts     = ["decrypt", "encrypt", "sign", "unwrapKey", "verify", "wrapKey"]
  depends_on = [
    azurerm_key_vault_access_policy.client,
    azurerm_key_vault_access_policy.server,
  ]
}


resource "azurerm_mysql_server" "ok" {
  name                             = "ok-mysql-server"
  location                         = azurerm_resource_group.ok.location
  resource_group_name              = azurerm_resource_group.ok.name
  sku_name                         = "GP_Gen5_2"
  administrator_login              = "acctestun"
  administrator_login_password     = "H@Sh1CoR3!"
  ssl_enforcement_enabled          = true
  ssl_minimal_tls_version_enforced = "TLS1_1"
  storage_mb                       = 51200
  version                          = "5.6"

  identity {
    type = "SystemAssigned"
  }

}

resource "azurerm_mysql_server_key" "ok" {
  server_id        = azurerm_mysql_server.ok.id
  key_vault_key_id = azurerm_key_vault_key.ok.id
}


",
}
----


---

## Azure App Service Web app doesn't use latest .Net framework version

**Prisma Cloud Policy ID:** 881b44d4-4284-4ac4-896a-d8e45d38a584

**Checkov ID:** CKV_AZURE_80

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

Azure App Service web applications developed with the .NET software stack should use the latest available version of .NET to ensure the latest security fixes are in use.

### Fix - Buildtime


*Terraform* 


* *Resource:* azurerm_app_service
* *Arguments:* dotnet_framework_version - (Optional) The version of the .net framework's CLR used in this App Service.

Possible values are v2.0 (which will use the latest version of the .net framework for the .net CLR v2 - currently .net 3.5), v4.0 (which corresponds to the latest version of the .net CLR v4 - which at the time of writing is .net 4.7.1) and v5.0.


[source,go]
----
{
 "resource "azurerm_app_service" "example" {
  ...
  site_config {
+   dotnet_framework_version = "v4.0"
    ...
  }

}
",
}
----


---

## Azure Virtual machine NIC has IP forwarding enabled

**Prisma Cloud Policy ID:** e3b0e339-22bd-4b91-9157-e1e7482334f3

**Checkov ID:** CKV_AZURE_118

**Severity:** INFO

**Subtype:** Build

**Frameworks:** Terraform, TerraformPlan

### Description

By disabling IP forwarding on the NIC of your Azure virtual machine, you can help to prevent the virtual machine from acting as a router and forwarding traffic to unintended destinations.
This can help to improve the security of your virtual machine and protect it from potential threats such as man-in-the-middle attacks or data breaches.

### Fix - Buildtime


*Terraform* 


* *Resource:* azurerm_network_interface
* *Arguments:* enable_ip_forwarding


[source,go]
----
resource "azurerm_network_interface" "example" {
                  ...
 +                enable_ip_forwarding = false
                }
----



---

## Network interfaces use public IPs

**Prisma Cloud Policy ID:** b811692c-9a16-421f-b8f0-847064165f5f

**Checkov ID:** CKV_AZURE_119

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

A public IP address is an IPv4 address that is reachable from the Internet.
You can use public addresses for communication between your instances and the Internet.
We recommend you control whether your network interfaces are required to use a public IP address.

### Fix - Buildtime


*Terraform* 


* *Resource:* azurerm_network_interface
* *Arguments:* ip_configuration.public_ip_address_id (not exists)


[source,go]
----
resource "azurerm_network_interface" "example" {
                  name                = "example-nic"
                  location            = azurerm_resource_group.example.location
                  resource_group_name = azurerm_resource_group.example.name
                
                  ip_configuration {
                    name                          = "internal"
                    subnet_id                     = azurerm_subnet.example.id
                    private_ip_address_allocation = "Dynamic"
                  }       
                    ip_configuration {
                    name                          = "internal2"
                    subnet_id                     = azurerm_subnet.example.id2
                    private_ip_address_allocation = "Dynamic"
                  }
                  enable_ip_forwarding = false
                }
----



---

## Not only SSL are enabled for cache for Redis

**Prisma Cloud Policy ID:** ae1e5122-48d7-47c4-8493-ce3e97a0f488

**Checkov ID:** CKV_AZURE_91

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform, TerraformPlan

### Description

SSL helps protect your data from unauthorized access or tampering by encrypting the data as it is transmitted between the Redis instance and the client.
By enabling SSL, you can help ensure that only authorized users with the correct keys can access and decrypt the data, and that the data is protected while in transit.

### Fix - Buildtime


*Terraform* 


* *Resource:* azurerm_redis_cache
* *Arguments:* enable_non_ssl_port


[source,go]
----
resource "azurerm_redis_cache" "example" {
                      ...
 +                    enable_non_ssl_port = false
                      ...
                    }
----



---

## Azure App Service Web app does not use latest PHP version

**Prisma Cloud Policy ID:** 4402aa89-9823-4858-ae66-e4dfbab33bcc

**Checkov ID:** CKV_AZURE_81

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

Azure App Service web applications developed with the PHP should use the latest available version of PHP to ensure the latest security fixes are in use.

### Fix - Buildtime


*Terraform* 


* *Resource:* azurerm_app_service
* *Arguments:* php_version - (Optional) The version of PHP to use in this App Service.

Possible values are 5.5, 5.6, 7.0, 7.1, 7.2, 7.3 and 7.4.


[source,go]
----
resource "azurerm_app_service" "example" {
  ...
+  site_config {
+    php_version = "7.4"
  }
}
----


---

## PostgreSQL server does not disable public network access

**Prisma Cloud Policy ID:** a07a21c2-bea9-4e5e-8903-aba5c9e6bf02

**Checkov ID:** CKV_AZURE_68

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform, TerraformPlan

### Description

Disabling the public network access property improves security by ensuring your Azure Database for PostgreSQL single servers can only be accessed from a private endpoint.
This configuration strictly disables access from any public address space outside of Azure IP range and denies all logins that match IP or virtual network-based firewall rules.

### Fix - Buildtime


*Terraform* 


* *Resource:* azurerm_postgresql_server
* *Arguments:* public_network_access_enabled


[source,go]
----
resource "azurerm_postgresql_server" "example" {
              ...
+             public_network_access_enabled    = false
              ...
            }
----


---

## PostgreSQL server does not enable customer-managed key for encryption

**Prisma Cloud Policy ID:** 4e6e26f4-c923-4eed-b947-2646f6d677d2

**Checkov ID:** 

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

Use customer-managed keys to manage the encryption at rest of your PostgreSQL servers.
By default, the data is encrypted at rest with service-managed keys, but customer-managed keys are commonly required to meet regulatory compliance standards.
Customer-managed keys enable the data to be encrypted with an Azure Key Vault key created and owned by you.
You have full control and responsibility for the key lifecycle, including rotation and management.

//

### Fix - Buildtime


*Terraform* 


* *Resource:* azurerm_resource_group, azurerm_key_vault,  azurerm_key_vault_access_policy,  azurerm_key_vault_key, azurerm_postgresql_server, azurerm_postgresql_server_key


[source,go]
----
{
 "resource "azurerm_resource_group" "ok" {
  name     = "ok-resources"
  location = "West Europe"
}


resource "azurerm_key_vault" "ok" {
  name                     = "okkv"
  location                 = azurerm_resource_group.ok.location
  resource_group_name      = azurerm_resource_group.ok.name
  tenant_id                = data.azurerm_client_config.current.tenant_id
  sku_name                 = "premium"
  purge_protection_enabled = true
}


resource "azurerm_key_vault_access_policy" "server" {
  key_vault_id       = azurerm_key_vault.ok.id
  tenant_id          = data.azurerm_client_config.current.tenant_id
  object_id          = azurerm_postgresql_server.ok.identity.0.principal_id
  key_permissions    = ["get", "unwrapkey", "wrapkey"]
  secret_permissions = ["get"]
}


resource "azurerm_key_vault_access_policy" "client" {
  key_vault_id       = azurerm_key_vault.ok.id
  tenant_id          = data.azurerm_client_config.current.tenant_id
  object_id          = data.azurerm_client_config.current.object_id
  key_permissions    = ["get", "create", "delete", "list", "restore", "recover", "unwrapkey", "wrapkey", "purge", "encrypt", "decrypt", "sign", "verify"]
  secret_permissions = ["get"]
}


resource "azurerm_key_vault_key" "ok" {
  name         = "tfex-key"
  key_vault_id = azurerm_key_vault.ok.id
  key_type     = "RSA"
  key_size     = 2048
  key_opts     = ["decrypt", "encrypt", "sign", "unwrapKey", "verify", "wrapKey"]
  depends_on = [
    azurerm_key_vault_access_policy.client,
    azurerm_key_vault_access_policy.server,
  ]
}


resource "azurerm_postgresql_server" "ok" {
  name                             = "ok-pg-server"
  location                         = azurerm_resource_group.ok.location
  resource_group_name              = azurerm_resource_group.ok.name
  sku_name                         = "GP_Gen5_2"
  administrator_login              = "acctestun"
  administrator_login_password     = "H@Sh1CoR3!"
  ssl_enforcement_enabled          = true
  ssl_minimal_tls_version_enforced = "TLS1_1"
  storage_mb                       = 51200
  version                          = "5.6"

  identity {
    type = "SystemAssigned"
  }

}

resource "azurerm_postgresql_server_key" "ok" {
  server_id        = azurerm_postgresql_server.ok.id
  key_vault_key_id = azurerm_key_vault_key.ok.id
}

",
}
----


---

## PostgreSQL server enables geo-redundant backups

**Prisma Cloud Policy ID:** 28bac534-b4d1-464d-8ad9-3ed011d53f32

**Checkov ID:** CKV_AZURE_102

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

Azure PostgreSQL allows you to choose between locally redundant or geo-redundant backup storage in the General Purpose and Memory Optimized tiers.
When the backups are stored in geo-redundant backup storage, they are not only stored within the region in which your server is hosted, but are also replicated to a paired data center.
This provides better protection and ability to restore your server in a different region in the event of a disaster.

### Fix - Buildtime


*Terraform* 


* *Resource:* azurerm_postgresql_server
* *Arguments:* geo_redundant_backup_enabled - (Optional) Turn Geo-redundant server backups on/off.


[source,go]
----
{
 "resource "azurerm_postgresql_server" "example" {
  ...
+ geo_redundant_backup_enabled = true
}

",
}
----


---

## MySQL server disables infrastructure encryption

**Prisma Cloud Policy ID:** a2afadb2-7c9d-4445-bc3b-2304774ca62e

**Checkov ID:** CKV_AZURE_96

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform, TerraformPlan

### Description

Enable infrastructure encryption for Azure Database for MySQL servers to have higher level of assurance that the data is secure.
When infrastructure encryption is enabled, the data at rest is encrypted twice using FIPS 140-2 compliant Microsoft managed keys.

### Fix - Buildtime


*Terraform* 


* *Resource:* azurerm_mysql_server
* *Arguments:* infrastructure_encryption_enabled


[source,go]
----
resource "azurerm_mysql_server" "example" {
  ...
+ infrastructure_encryption_enabled = true
}
----


---

## PostgreSQL server does not enable infrastructure encryption

**Prisma Cloud Policy ID:** c6c340a1-e862-4d18-b031-5d12a6ab90b1

**Checkov ID:** CKV_AZURE_130

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

Enable infrastructure encryption for Azure Database for PostgreSQL servers to have higher level of assurance that the data is secure.
When infrastructure encryption is enabled, the data at rest is encrypted twice using FIPS 140-2 compliant Microsoft managed keys.

### Fix - Buildtime


*Terraform* 


* *Resource:* azurerm_postgresql_server
* *Arguments:* infrastructure_encryption_enabled


[source,go]
----
resource "azurerm_postgresql_server" "example" {
              ...
+             infrastructure_encryption_enabled = true
            }
----


---

## PostgreSQL server does not enable Threat Detection policy

**Prisma Cloud Policy ID:** 736b5486-73e5-4d65-a695-24071db8602a

**Checkov ID:** CKV_AZURE_128

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

Enable Advanced Threat Detection on your non-Basic tier Azure database for PostgreSQL servers to detect anomalous activities indicating unusual and potentially harmful attempts to access or exploit databases.

### Fix - Buildtime


*Terraform* 


* *Resource:* azurerm_postgresql_server
* *Arguments:* threat_detection_policy.enabled


[source,go]
----
resource "azurerm_postgresql_server" "example" {
              ...
+             threat_detection_policy {
+                 enabled = true
              }
            }
----


---

## Azure App Service Web app does not use latest Python version

**Prisma Cloud Policy ID:** df25ef8c-da56-49f6-b2af-c90d9da01b45

**Checkov ID:** CKV_AZURE_82

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

Azure App Service web applications developed with the Python should use the latest available version of Python to ensure the latest security fixes are in use.

### Fix - Buildtime


*Terraform* 


* *Resource:* azurerm_app_service
* *Arguments:* python_version - (Optional) The version of Python to use in this App Service.

Possible values are 2.7 and 3.4.


[source,go]
----
{
 "resource "azurerm_app_service" "example" {
   ...
+  site_config {
+   python_version = "3.4"
}

",
}
----


---

## Azure App Services Remote debugging is enabled

**Prisma Cloud Policy ID:** 6fd5eaee-2e6d-419b-b380-2fa1a67feaf3

**Checkov ID:** CKV_AZURE_72

**Severity:** MEDIUM

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

Remote debugging allows you to remotely connect to a running app and debug it from a different location.
While this can be useful for developers who need to troubleshoot issues with their app, it also introduces a potential security risk because it allows someone to remotely access your app and potentially modify its code or behavior.
If remote debugging is enabled for your app services, it could potentially be exploited by an attacker to gain unauthorized access to your app and potentially compromise it.
This could result in data loss, financial damage, or other negative consequences.

### Fix - Buildtime


*Terraform* 


* *Resource:* azurerm_app_service
* *Arguments:* remote_debugging_enabled


[source,go]
----
resource "azurerm_app_service" "example" {
                   ...
+                  remote_debugging_enabled = false
            }
----


---

## Azure Microsoft Defender for Cloud security alert email notifications is not set

**Prisma Cloud Policy ID:** 8d78bf42-4e80-4e25-89fa-5f8a7fe8ddb1

**Checkov ID:** CKV_AZURE_131

**Severity:** INFO

**Subtype:** Build

**Frameworks:** ARM,Terraform,Bicep,TerraformPlan

### Description

Azure Security Center recommends adding one valid security contact email address for each Microsoft Azure subscription.
Security Center emails designated administrators using the defined security contact in case the Microsoft security team find Azure cloud resources are compromised.

### Fix - Buildtime


*Terraform* 


* *Resource:* azurerm_security_center_contact
* *Arguments:* email - (Required) The email of the Security Center Contact.


[source,go]
----
resource "azurerm_security_center_contact" "example" {
+  email = "contact@example.com"
        ...
}
----


---

## Azure Service Fabric cluster not configured with cluster protection level security

**Prisma Cloud Policy ID:** 11c073b9-2d09-49f9-9bc0-0d710e7ce1ef

**Checkov ID:** CKV_AZURE_126

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

Service Fabric provides three levels of protection (None, Sign and EncryptAndSign) for node-to-node communication using a primary cluster certificate.
Set the protection level to ensure that all node-to-node messages are encrypted and digitally signed

### Fix - Buildtime


*Terraform* 


* *Resource:* azurerm_service_fabric_cluster
* *Arguments:*  fabric_settings


[source,go]
----
resource "azurerm_service_fabric_cluster" "example" {
  ...
  + azure_active_directory {
  +     tenant_id = "tenant"
  }
  ...
            }
----


---

## SQL Server is enabled for public network access

**Prisma Cloud Policy ID:** bfa52af6-2560-48c3-bec8-966da86abb88

**Checkov ID:** CKV_AZURE_113

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform, TerraformPlan

### Description

By ensuring that your SQL server is not public, you can help protect your data from unauthorized access or tampering.
Public SQL servers are accessible over the internet, which can make them vulnerable to external threats such as hackers or malware.
By making it private, you can help ensure that only authorized users can access the data.

### Fix - Buildtime


*Terraform* 


* *Resource:* azurerm_mssql_server
* *Arguments:* public_network_access_enabled


[source,go]
----
resource "azurerm_mssql_server" "example" {
              ...
 +            public_network_access_enabled = false
            }
----


---

## Azure SQL server Defender setting is set to Off

**Prisma Cloud Policy ID:** 4169132e-ead6-4c01-b147-d2b47b443678

**Checkov ID:** 

**Severity:** INFO

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

Azure Defender for SQL provides a new layer of security, which enables customers to detect and respond to potential threats as they occur by providing security alerts on anomalous activities.
Users will receive an alert upon suspicious database activities, potential vulnerabilities, SQL injection attacks, as well as anomalous database access patterns.
Advanced threat protection alerts provide details of suspicious activity and recommend action on how to investigate and mitigate the threat.
////

### Fix - Runtime


* In Azure CLI* 



. Log in to the Azure Portal.

. Go to the reported SQL server

. Select 'SQL servers', Click on the SQL server instance you wanted to modify

. Click on 'Security Center' under 'Security'

. Click on 'Enable Azure Defender for SQL'
////
### Fix - Buildtime


*Terraform* 


* *Resource:* azurerm_sql_server, azurerm_mssql_server_security_alert_policy
* *Arguments:* server_name (of _azurerm_mssql_server_security_alert_policy_ )


[source,go]
----
{
 "resource "azurerm_sql_server" "sql_server_good_1" {
  name                         = "mysqlserver"
  resource_group_name          = "group"
  location                     = "location"
  version                      = "12.0"
  administrator_login          = "4dm1n157r470r"
  administrator_login_password = "4-v3ry-53cr37-p455w0rd"
}


resource "azurerm_sql_server" "sql_server_good_2" {
  name                         = "mysqlserver"
  resource_group_name          = "group"
  location                     = "location"
  version                      = "12.0"
  administrator_login          = "4dm1n157r470r"
  administrator_login_password = "4-v3ry-53cr37-p455w0rd"
}



resource "azurerm_mssql_server_security_alert_policy" "alert_policy_good" {
  resource_group_name        = "group"
  server_name                = azurerm_sql_server.sql_server_good_1.name
  state                      = "Enabled"
  retention_days = 20
}


",
}
----


---

## Storage Accounts without Secure transfer enabled

**Prisma Cloud Policy ID:** bc4e467f-10fa-471e-aa9b-28981dc73e93

**Checkov ID:** CKV_AZURE_3

**Severity:** MEDIUM

**Subtype:** Build

**Frameworks:** Terraform, TerraformPlan

### Description

The secure transfer option enhances the security of a storage account by only allowing requests to the storage account by a secure connection.
For example, when calling REST APIs to access storage accounts, the connection must use HTTPS.
Any requests using HTTP will be rejected when 'secure transfer required' is enabled.
When using the Azure files service, connection without encryption will fail, including scenarios using SMB 2.1, SMB 3.0 without encryption, and some flavors of the Linux SMB client.
Because Azure storage doesn't support HTTPS for custom domain names, this option is not applied when using a custom domain name.

### Fix - Buildtime


*Terraform* 


* *Resource:* azurerm_storage_account
* *Arguments:*  enable_https_traffic_only


[source,go]
----
resource "azurerm_storage_account" "example" {
              ...
           +  enable_https_traffic_only = true
            }
----



---

## Azure storage account does allow public access

**Prisma Cloud Policy ID:** 8409051e-b72e-4e3e-b144-feea51984e64

**Checkov ID:** CKV_AZURE_59

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform, TerraformPlan

### Description

As a best practice, do not allow anonymous/public access to blob containers unless you have a very good reason.
Instead, you should consider using a shared access signature token for providing controlled and time-limited access to blob containers. 'Public access level' allows you to grant anonymous/public read access to a container and the blobs within Azure blob storage.

By doing so, you can grant read-only access to these resources without sharing your account key, and without requiring a shared access signature.

////

### Fix - Runtime


* In Azure Console* 



. Log in to the Azure portal

. Navigate to 'Storage Accounts'

. Select the reported storage account

. Under 'Blob service' section, Select 'Containers'

. Select the blob container you need to modify

. Click on 'Change access level'

. Set 'Public access level' to 'Private (no anonymous access)'

. Click on 'OK'
////

### Fix - Buildtime


*Terraform* 


* *Resource:* azurerm_storage_account
* *Arguments:* allow_blob_public_access


[source,go]
----
resource "azurerm_storage_account" "pike" {
              ...
+             public_network_access_enabled = false
              ...
            }
----



---

## Azure Storage account Encryption CMKs Disabled

**Prisma Cloud Policy ID:** e5ddf10c-4e61-451b-9df1-d97a948017c3

**Checkov ID:** 

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

By default all data at rest in Azure Storage account is encrypted using Microsoft Managed Keys.
It is recommended to use Customer Managed Keys to encrypt data in Azure Storage accounts for better control on Storage account data.

////

### Fix - Runtime


* In Azure Console* 



. Log in to Azure Portal

. Go to Storage accounts dashboard and Click on reported storage account

. Under the Settings menu, click on Encryption

. Select Customer Managed Keys
+
** Choose 'Enter key URI' and Enter 'Key URI' OR
+
** Choose 'Select from Key Vault', Enter 'Key Vault' and 'Encryption Key'

. Click on 'Save'"
////

### Fix - Buildtime


*Terraform* 


* *Resource:* azurerm_storage_account_customer_managed_key , azurerm_client_config,  azurerm_key_vault, azurerm_key_vault_key


[source,go]
----
{
 "data "azurerm_client_config" "current" {}

resource "azurerm_key_vault" "example" {
  name                = "examplekv"
  location            = "location"
  resource_group_name = "group"
  tenant_id           = data.azurerm_client_config.current.tenant_id
  sku_name            = "standard"

  purge_protection_enabled = true
}


resource "azurerm_key_vault_key" "example" {
  name         = "tfex-key"
  key_vault_id = azurerm_key_vault.example.id
  key_type     = "RSA"
  key_size     = 2048
  key_opts     = ["decrypt", "encrypt", "sign", "unwrapKey", "verify", "wrapKey"]
}



resource "azurerm_storage_account" "storage_account_good_1" {
  name                     = "examplestor"
  resource_group_name      = "group"
  location                 = "location"
  account_tier             = "Standard"
  account_replication_type = "GRS"

  identity {
    type = "SystemAssigned"
  }

}

resource "azurerm_storage_account_customer_managed_key" "managed_key_good" {
  storage_account_id = azurerm_storage_account.storage_account_good_1.id
  key_vault_id       = azurerm_key_vault.example.id
  key_name           = azurerm_key_vault_key.example.name
  key_version = "1"
}

",
}
----


---

## Azure Network Security Group having Inbound rule overly permissive to all traffic on UDP protocol

**Prisma Cloud Policy ID:** d979e854-a50d-11e8-98d0-529269fb1459

**Checkov ID:** CKV_AZURE_77

**Severity:** MEDIUM

**Subtype:** Build

**Frameworks:** Terraform, TerraformPlan

### Description

Disable Internet exposed UDP ports on network security groups.
The potential security problem with broadly exposing UDP services over the Internet is that attackers can use DDoS amplification techniques to reflect spoofed UDP traffic from Azure Virtual Machines.
The most common types of these attacks use exposed DNS, NTP, SSDP, SNMP, CLDAP and other UDP-based services as amplification source for disrupting services of other machines on the Azure Virtual Network or even attack networked devices outside of Azure.

### Fix - Buildtime


*Terraform* 


* *Resource:* azurerm_network_security_group
* *Arguments:*  protocol


[source,go]
----
resource "azurerm_network_security_group" "example" {

              security_rule {
                name                       = "test123"
                priority                   = 100
                direction                  = "Inbound"
+               access                     = "Deny"
+               protocol                   = "Udp"
                source_port_range          = "*"
                destination_port_range     = "*"
                source_address_prefix      = "*"
                destination_address_prefix = "*"
              }
                                ...
            }
----



---

## Unattached disks are not encrypted

**Prisma Cloud Policy ID:** 6cf0b2e7-dae3-4649-8431-54c2c1e350db

**Checkov ID:** 

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

Encrypting your disks protect your data from unauthorized access or tampering.
That way, you can ensure that only authorized users can access and modify the contents of your disks.
Such action can help protect against external threats such as hackers or malware, as well as internal threats such as accidental or unauthorized access.

### Fix - Buildtime


*Terraform* 


* *Resource:* azurerm_resource_group, azurerm_managed_disk, azurerm_virtual_machine
* *Arguments:* encryption_settings.encrypted


[source,go]
----
{
 "resource "azurerm_resource_group" "group" {
  name     = "example-resources"
  location = "West Europe"
}


resource "azurerm_managed_disk" "managed_disk_good_1" {
  name                 = "acctestmd"
  location             = "West US 2"
  resource_group_name  = azurerm_resource_group.group.name
  storage_account_type = "Standard_LRS"
  create_option        = "Empty"
  disk_size_gb         = "1"

+ encryption_settings {
+   enabled = true
  }

  tags = {
    environment = "staging"
  }

}



resource "azurerm_virtual_machine" "virtual_machine_good_1" {
  name                  = "$vm"
  location              = "location"
  resource_group_name  = azurerm_resource_group.group.name
  network_interface_ids = ["id"]
  vm_size               = "Standard_DS1_v2"
  storage_image_reference {
    publisher = "Canonical"
    offer     = "UbuntuServer"
    sku       = "16.04-LTS"
    version   = "latest"
  }

  storage_os_disk {
    name              = "myosdisk1"
    caching           = "ReadWrite"
    create_option     = "FromImage"
    managed_disk_id = azurerm_managed_disk.managed_disk_good_1.id
  }

}

",
}
----


---

## Azure SQL Server ADS Vulnerability Assessment (VA) 'Also send email notifications to admins and subscription owners' is disabled

**Prisma Cloud Policy ID:** 7749b15d-ac15-49c9-b97a-c496ec5132aa

**Checkov ID:** 

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

Enable Vulnerability Assessment (VA) setting 'Also send email notifications to admins and subscription owners'.
VA scan reports and alerts will be sent to admins and subscription owners by enabling setting 'Also send email notifications to admins and subscription owners'.
This may help in reducing time required for identifying risks and taking corrective measures.

### Fix - Buildtime


*Terraform* 


* *Resource:* azurerm_resource_group, azurerm_sql_server, azurerm_storage_account, azurerm_storage_container, azurerm_mssql_server_security_alert_policy, azurerm_mssql_server_vulnerability_assessment


[source,go]
----
{
 "resource "azurerm_resource_group" "okExample" {
  name     = "okExample-resources"
  location = "West Europe"
}


resource "azurerm_sql_server" "okExample" {
  name                         = "mysqlserver"
  resource_group_name          = azurerm_resource_group.okExample.name
  location                     = azurerm_resource_group.okExample.location
  version                      = "12.0"
  administrator_login          = "4dm1n157r470r"
  administrator_login_password = "4-v3ry-53cr37-p455w0rd"
}


resource "azurerm_storage_account" "okExample" {
  name                     = "accteststorageaccount"
  resource_group_name      = azurerm_resource_group.okExample.name
  location                 = azurerm_resource_group.okExample.location
  account_tier             = "Standard"
  account_replication_type = "GRS"
}


resource "azurerm_storage_container" "okExample" {
  name                  = "accteststoragecontainer"
  storage_account_name  = azurerm_storage_account.okExample.name
  container_access_type = "private"
}


resource "azurerm_mssql_server_security_alert_policy" "okExample" {
  resource_group_name = azurerm_resource_group.okExample.name
  server_name         = azurerm_sql_server.okExample.name
  state               = "Enabled"
}


resource "azurerm_mssql_server_vulnerability_assessment" "okExample" {
  server_security_alert_policy_id = azurerm_mssql_server_security_alert_policy.okExample.id
  storage_container_path          = "${azurerm_storage_account.okExample.primary_blob_endpoint}${azurerm_storage_container.okExample.name}/"
  storage_account_access_key      = azurerm_storage_account.okExample.primary_access_key

  recurring_scans {
    enabled                   = true
    email_subscription_admins = true
    emails = [
      "email@example1.com",
      "email@example2.com"
    ]
  }

}
",
}
----


---

## Azure SQL Server ADS Vulnerability Assessment (VA) Periodic recurring scans is disabled

**Prisma Cloud Policy ID:** 1b1990cf-fff3-40c0-bd02-7e1ca01cd3f3

**Checkov ID:** 

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

Enable Vulnerability Assessment (VA) Periodic recurring scans for critical SQL servers and corresponding SQL databases.
VA setting 'Periodic recurring scans' schedules periodic (weekly) vulnerability scanning for the SQL server and corresponding Databases.
Periodic and regular vulnerability scanning provides risk visibility based on updated known vulnerability signatures and best practices.

### Fix - Buildtime


*Terraform* 


* *Resource:* azurerm_resource_group, azurerm_sql_server,  azurerm_storage_account, azurerm_storage_container,  azurerm_mssql_server_security_alert_policy, azurerm_mssql_server_vulnerability_assessment


[source,go]
----
{
 "
resource "azurerm_resource_group" "okExample" {
  name     = "okExample-resources"
  location = "West Europe"
}


resource "azurerm_sql_server" "okExample" {
  name                         = "mysqlserver"
  resource_group_name          = azurerm_resource_group.okExample.name
  location                     = azurerm_resource_group.okExample.location
  version                      = "12.0"
  administrator_login          = "4dm1n157r470r"
  administrator_login_password = "4-v3ry-53cr37-p455w0rd"
}


resource "azurerm_storage_account" "okExample" {
  name                     = "accteststorageaccount"
  resource_group_name      = azurerm_resource_group.okExample.name
  location                 = azurerm_resource_group.okExample.location
  account_tier             = "Standard"
  account_replication_type = "GRS"
}


resource "azurerm_storage_container" "okExample" {
  name                  = "accteststoragecontainer"
  storage_account_name  = azurerm_storage_account.okExample.name
  container_access_type = "private"
}


resource "azurerm_mssql_server_security_alert_policy" "okExample" {
  resource_group_name = azurerm_resource_group.okExample.name
  server_name         = azurerm_sql_server.okExample.name
  state               = "Enabled"
}


resource "azurerm_mssql_server_vulnerability_assessment" "okExample" {
  server_security_alert_policy_id = azurerm_mssql_server_security_alert_policy.okExample.id
  storage_container_path          = "${azurerm_storage_account.okExample.primary_blob_endpoint}${azurerm_storage_container.okExample.name}/"
  storage_account_access_key      = azurerm_storage_account.okExample.primary_access_key

  recurring_scans {
    enabled                   = true
    email_subscription_admins = true
    emails = [
      "email@example1.com",
      "email@example2.com"
    ]
  }

}
",
}
----


---

## Azure SQL Server ADS Vulnerability Assessment (VA) 'Send scan reports to' is not configured

**Prisma Cloud Policy ID:** 0d407687-9f9f-445c-b471-1f69c1acd55b

**Checkov ID:** 

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

Configure 'Send scan reports to' with email ids of concerned data owners/stakeholders for a critical SQL servers.
Vulnerability Assessment (VA) scan reports and alerts will be sent to email ids configured at *Send scan reports to*.
This may help in reducing time required for identifying risks and taking corrective measures.

### Fix - Buildtime


*Terraform* 


* *Resource:* azurerm_resource_group, azurerm_sql_server, azurerm_storage_account, azurerm_storage_container, azurerm_mssql_server_security_alert_policy, azurerm_mssql_server_vulnerability_assessment


[source,go]
----
{
 "resource "azurerm_resource_group" "okExample" {
  name     = "okExample-resources"
  location = "West Europe"
}


resource "azurerm_sql_server" "okExample" {
  name                         = "mysqlserver"
  resource_group_name          = azurerm_resource_group.okExample.name
  location                     = azurerm_resource_group.okExample.location
  version                      = "12.0"
  administrator_login          = "4dm1n157r470r"
  administrator_login_password = "4-v3ry-53cr37-p455w0rd"
}


resource "azurerm_storage_account" "okExample" {
  name                     = "accteststorageaccount"
  resource_group_name      = azurerm_resource_group.okExample.name
  location                 = azurerm_resource_group.okExample.location
  account_tier             = "Standard"
  account_replication_type = "GRS"
}


resource "azurerm_storage_container" "okExample" {
  name                  = "accteststoragecontainer"
  storage_account_name  = azurerm_storage_account.okExample.name
  container_access_type = "private"
}


resource "azurerm_mssql_server_security_alert_policy" "okExample" {
  resource_group_name = azurerm_resource_group.okExample.name
  server_name         = azurerm_sql_server.okExample.name
  state               = "Enabled"
}


resource "azurerm_mssql_server_vulnerability_assessment" "okExample" {
  server_security_alert_policy_id = azurerm_mssql_server_security_alert_policy.okExample.id
  storage_container_path          = "${azurerm_storage_account.okExample.primary_blob_endpoint}${azurerm_storage_container.okExample.name}/"
  storage_account_access_key      = azurerm_storage_account.okExample.primary_access_key

  recurring_scans {
    enabled                   = true
    email_subscription_admins = true
    emails = [
      "email@example1.com",
      "email@example2.com"
    ]
  }

}
",
}
----


---

## Virtual machine scale sets do not have encryption at host enabled

**Prisma Cloud Policy ID:** eb556c1a-e906-4172-a30f-8c342fc7e4c3

**Checkov ID:** CKV_AZURE_97

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

Use encryption at host to get end-to-end encryption for your virtual machine and virtual machine scale set data.
Encryption at host enables encryption at rest for your temporary disk and OS/data disk caches.
Temporary and ephemeral OS disks are encrypted with platform-managed keys when encryption at host is enabled.
OS/data disk caches are encrypted at rest with either customer-managed or platform-managed key, depending on the encryption type selected on the disk.

### Fix - Buildtime


*Terraform* 


* *Resource:* azurerm_windows_virtual_machine_scale_set
* *Arguments:* encryption_at_host_enabled


[source,go]
----
resource "azurerm_windows_virtual_machine_scale_set" "example" {
                  ...
  +               encryption_at_host_enabled = true
                  ...
                  }
----


---

## Virtual Machines are not backed up using Azure Backup

**Prisma Cloud Policy ID:** db33dfab-90da-4e41-a13b-30c52ba1c187

**Checkov ID:** 

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

Ensure that Azure Backup service is enabled and configured to create server backups for your Microsoft Azure virtual machines (VMs), in order to follow data security best practices and compliance requirements.
Azure Backup service is a cost-effective, one-click backup solution, that simplifies virtual machine data recovery in your Azure cloud account.
Once Azure Backup service is configured, your virtual machines are backed up according to a precise schedule defined within the appropriate backup policy, then recovery points are created from those backups and stored in the Azure Recovery Services vaults.
////

### Fix - Runtime


* In Azure Console* 



. Sign in to Azure Management Console.

. Navigate to All resources blade at https://portal.azure.com/#blade/HubsExtension/BrowseAll to access all your Microsoft Azure resources.

. Choose the Azure subscription that you want to access from the Subscription filter box.

. From the Type filter box, select Virtual machine to list only the Azure virtual machines available in the selected subscription.

. Click on the name of the virtual machine (VM) that you want to reconfigure.

. On the navigation panel, under Operations, select Backup to access the Azure Backup service configuration for the selected virtual machine.

. On the Backup page, perform the following: a.
+
From the Recovery Service vault choose whether to create a new vault or select an existing one.
+
An Azure Recovery Service vault is a storage entity that holds the virtual machine backups.
+
b.From Choose backup policy dropdown list select an existing backup policy or click Create (or edit) a new policy to create/edit a new backup policy.
+
A backup policy specifies frequency and time at which specified resources will be backed up and how long the backup copies are retained.
+
c.
+
Once the backup policy is properly configured, click Enable Backup to enable server backups for the selected Microsoft Azure virtual machine.
+
You can now start a backup job by using Backup now button or wait for the selected policy to run the job at the scheduled time.
+
The first backup job creates a full recovery point.
+
Each backup job after the initial server backup creates incremental recovery points.

. Repeat steps no.
+
5 -- 7 to enable server backups for other Azure virtual machines available in the selected subscription.

. Repeat steps no.
+
4 -- 8 for each subscription created in your Microsoft Azure cloud account.


* In Azure CLI* 



. Run backup vault create command (Windows/macOS/Linux) to create a new Azure Recovery Service vault that will hold all the server backups created for the specified Azure virtual machine (VM):
+

[source,text]
----
{
 "az backup vault create
    --resource-group cloud-shell-storage-westeurope
    --name cc-new-backup-vault
    --location westeurope",
}
----


. The command output should return the configuration metadata for the new vault:
+

[source,text]
----
{
 "{
  "eTag": null,
  "id": "/subscriptions/abcdabcd-1234-abcd-1234-abcdabcdabcd/resourceGroups/cloud-shell-storage-westeurope/providers/Microsoft.RecoveryServices/vaults/cc-new-backup-vault",
  "location": "westeurope",
  "name": "cc-new-backup-vault",
  "properties": {
    "provisioningState": "Succeeded",
    "upgradeDetails": null
  },

  "resourceGroup": "cloud-shell-storage-westeurope",
  "sku": {
    "name": "Standard"
  },

  "tags": null,
  "type": "Microsoft.RecoveryServices/vaults"
}",

       
}
----

. Run backup protection enable-for-vm command (Windows/macOS/Linux) to enable server backups for the selected Microsoft Azure virtual machine.
+
Use the default backup policy provided by Azure Backup service or run az backup policy set command (Windows/macOS/Linux) to update the default policy if you need to change the backup schedule/frequency and/or the retention period configured.
+
The default backup protection policy (i.e.
+
"DefaultPolicy") runs a backup job each day and retains recovery points for 30 days:
+

[source,text]
----
{
 "az backup protection enable-for-vm
    --resource-group cloud-shell-storage-westeurope
    --vm cc-production-vm
    --vault-name cc-new-backup-vault
    --policy-name DefaultPolicy",
       
}
----

. The command output should return the backup protection enable-for-vm command request metadata:
+

[source,text]
----
{
 "{
  "eTag": null,
  "id": "/subscriptions/abcdabcd-1234-abcd-1234-abcdabcdabcd/resourcegroups/cc-vm-resource-group/providers/microsoft.recoveryservices/vaults/cc-new-backup-vault/backupJobs/abcdabcd-1234-abcd-1234-abcdabcdabcd",
  "location": null,
  "name": "abcdabcd-1234-abcd-1234-abcdabcdabcd",
  "properties": {
    "actionsInfo": null,
    "activityId": "abcdabcd-1234-abcd-1234-abcdabcdabcd",
    "backupManagementType": "AzureIaasVM",
    "containerName": ";iaasvmcontainerv2;cc-vm-resource-group;cc-production-vm",
    "duration": "0:00:30.975155",
    "endTime": "2019-10-29T12:15:00.240606+00:00",
    "entityFriendlyName": "cc-production-vm",
    "errorDetails": null,
    "extendedInfo": {
      "dynamicErrorMessage": null,
      "estimatedRemainingDuration": null,
      "internalPropertyBag": null,
      "progressPercentage": null,
      "propertyBag": {
        "Policy Name": "DefaultPolicy",
        "VM Name": "cc-production-vm"
      },

      "tasksList": []
    },

    "jobType": "AzureIaaSVMJob",
    "operation": "ConfigureBackup",
    "startTime": "2019-10-29T12:15:00.265451+00:00",
    "status": "Completed",
    "virtualMachineVersion": "Compute"
  },

  "resourceGroup": "cloud-shell-storage-westeurope",
  "tags": null,
  "type": "Microsoft.RecoveryServices/vaults/backupJobs"
}",

       
}
----

. Repeat steps no.
+
1 -- 4 to enable server backups for other Azure virtual machines provisioned in the current subscription.

. Repeat steps no.
+
1 -- 5 for each subscription available within your Microsoft Azure cloud account.
////

### Fix - Buildtime


*Terraform* 


* *Resource:* azurerm_backup_protected_vm, azurerm_virtual_machine


[source,go]
----
resource "azurerm_virtual_machine" "example_ok" {
  name                  = "${var.prefix}-vm"
  location              = azurerm_resource_group.main.location
  resource_group_name   = azurerm_resource_group.main.name
  network_interface_ids = [azurerm_network_interface.main.id]
  vm_size               = "Standard_DS1_v2"
}

resource "azurerm_backup_protected_vm" "vm_protected_backup" {
  resource_group_name = azurerm_resource_group.example_ok.name
  recovery_vault_name = azurerm_recovery_services_vault.example_ok.name
  source_vm_id        = azurerm_virtual_machine.example_ok.id
  backup_policy_id    = azurerm_backup_policy_vm.example_ok.id
}
----


---

## Azure Linux and Windows Virtual Machines does not utilize Managed Disks

**Prisma Cloud Policy ID:** 2ada7204-3fa1-4d82-b6af-85322c58bbed

**Checkov ID:** CKV_AZURE_92

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

Using Azure Managed disk over traditional BLOB based VHD's has more advantage features like Managed disks are by default encrypted, reduces cost over storage accounts and more resilient as Microsoft will manage the disk storage and move around if underlying hardware goes faulty.
It is recommended to move BLOB based VHD's to Managed Disks.
////

### Fix - Runtime


* In Azure CLI* 



. Log in to the Azure Portal

. Select 'Virtual Machines' from the left pane

. Select the reported virtual machine

. Select 'Disks' under 'Settings'

. Click on 'Migrate to managed disks'

. Select 'Migrate'", "remediable": false,
////
### Fix - Buildtime


*Terraform* 


* *Resource:* azurerm_windows_virtual_machine
* *Arguments:* storage_os_disk


[source,go]
----
{
 "resource "azurerm_windows_virtual_machine" "example" {
  ...
  + storage_os_disk {
    name              = "myosdisk1"
    caching           = "ReadWrite"
    create_option     = "FromImage"
    managed_disk_type = "Standard_LRS"
  }

  ...
}    ",

}
----


---

## Azure SQL Server ADS Vulnerability Assessment is disabled

**Prisma Cloud Policy ID:** 8806a20a-d0dd-43f5-8e17-a1bd772bdfed

**Checkov ID:** 

**Severity:** INFO

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

Enable Vulnerability Assessment (VA) service scans for critical SQL servers and corresponding SQL databases.
Enabling Azure Defender for SQL server does not enables Vulnerability Assessment capability for individual SQL databases unless storage account is set to store the scanning data and reports.
The Vulnerability Assessment service scans databases for known security vulnerabilities and highlight deviations from best practices, such as misconfigurations, excessive permissions, and unprotected sensitive data.
Results of the scan include actionable steps to resolve each issue and provide customized remediation scripts where applicable.
Additionally an assessment report can be customized by setting an acceptable baseline for permission configurations, feature configurations, and database settings.
We recommend you ensure Vulnerability Assessment is enabled on a SQL server by setting a Storage Account.

### Fix - Buildtime


*Terraform* 


* *Resource:* azurerm_resource_group, azurerm_sql_server, azurerm_storage_account, azurerm_storage_container, azurerm_mssql_server_security_alert_policy, azurerm_mssql_server_vulnerability_assessment


[source,go]
----
{
 "resource "azurerm_resource_group" "okExample" {
  name     = "okExample-resources"
  location = "West Europe"
}


resource "azurerm_sql_server" "okExample" {
  name                         = "mysqlserver"
  resource_group_name          = azurerm_resource_group.okExample.name
  location                     = azurerm_resource_group.okExample.location
  version                      = "12.0"
  administrator_login          = "4dm1n157r470r"
  administrator_login_password = "4-v3ry-53cr37-p455w0rd"
}


resource "azurerm_storage_account" "okExample" {
  name                     = "accteststorageaccount"
  resource_group_name      = azurerm_resource_group.okExample.name
  location                 = azurerm_resource_group.okExample.location
  account_tier             = "Standard"
  account_replication_type = "GRS"
}


resource "azurerm_storage_container" "okExample" {
  name                  = "accteststoragecontainer"
  storage_account_name  = azurerm_storage_account.okExample.name
  container_access_type = "private"
}


resource "azurerm_mssql_server_security_alert_policy" "okExample" {
  resource_group_name = azurerm_resource_group.okExample.name
  server_name         = azurerm_sql_server.okExample.name
  state               = "Enabled"
}


resource "azurerm_mssql_server_vulnerability_assessment" "okExample" {
  server_security_alert_policy_id = azurerm_mssql_server_security_alert_policy.okExample.id
  storage_container_path          = "${azurerm_storage_account.okExample.primary_blob_endpoint}${azurerm_storage_container.okExample.name}/"
  storage_account_access_key      = azurerm_storage_account.okExample.primary_access_key

  recurring_scans {
    enabled                   = true
    email_subscription_admins = true
    emails = [
      "email@example1.com",
      "email@example2.com"
    ]
  }

}
",
}
----


---

## Azure Key Vault is not recoverable

**Prisma Cloud Policy ID:** 6c9c2a98-811f-4a04-8202-51285308bad9

**Checkov ID:** CKV_AZURE_42

**Severity:** INFO

**Subtype:** Build

**Frameworks:** ARM,Terraform,Bicep,TerraformPlan

### Description

The key vault contains object keys, secrets and certificates.
Accidental unavailability of a key vault can cause immediate data loss or loss of security functions supported by the key vault objects, such as authentication, validation, verification, and non-repudiation.
Deleting or purging a key vault leads to immediate data loss as keys encrypting data, including storage accounts, SQL databases, and/or dependent services provided by key vault objects, such as keys, secrets, and certificates.
We recommended you make the key vault recoverable by enabling the *Do Not Purge* and *Soft Delete* functions.
This will prevent accidental deletion by a user running the delete/purge command on the key vault, or an attacker/malicious user does to deliberately to cause disruption.
////

### Fix - Runtime


* Procedure* 


There are two key vault properties that play roles in the permanent unavailability of a key vault.

. * EnablePurgeProtection*: * enableSoftDelete* only ensures that the key vault is not deleted permanently and is recoverable for 90 days from the date of deletion.
+
There are scenarios where the key vault and/or its objects are accidentally purged will not be recoverable.
+
Setting * enablePurgeProtection* to "true" ensures the key vault and its objects cannot be purged.
+
Enabling both the parameters on key vaults ensures that key vaults and their objects cannot be deleted/purged permanently.

. * SetSoftDeleteRetentionDays (Optional)*: Set the number of days that items should be retained for once soft-deleted.
+
This value can be between 7 and 90 (the default) days.


* Azure Portal The Azure Portal does not currently have provision to update the respective configurations.* 




* CLI Command* 


Use the following command:
----
az resource update
--id /subscriptions/xxxxxx-xxxx-xxxx-xxxxxxxxxxxxxxxx/resourceGroups/
& lt;resourceGroupName>/providers/Microsoft.KeyVault/vaults/& lt;keyVaultName>
--set properties.enablePurgeProtection=true properties.enableSoftDelete=true
----
////

### Fix - Buildtime


*Terraform* 


* *Resource:* azurerm_key_vault
* *Arguments:* soft_delete_enabled + purge_protection_enabled


[source,go]
----
resource "azurerm_key_vault" "example" {
        ...
+   purge_protection_enabled    = true
+   soft_delete_retention_days  = 7     # Default is 90
}
----

---

## Azure Storage account container storing activity logs is publicly accessible

**Prisma Cloud Policy ID:** 8a2315b0-70b9-477b-bd5c-41cb92a7b726

**Checkov ID:** 

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

The storage account container containing the activity log export should not be publicly accessible.
Allowing public access to activity log content may aid an adversary in identifying weaknesses in the affected account's use or configuration.

Configuring container Access policy to *private* will remove access from the container for everyone except owners of the storage account.

Access policy needs to be set explicitly in order to allow access to other desired users.

### Fix - Buildtime


*Terraform* 


* *Resource:* azurerm_storage_container, azurerm_storage_account, azurerm_monitor_activity_log_alert
* *Arguments:* container_access_type (of _azurerm_storage_container)_


[source,go]
----
{
 "resource "azurerm_storage_container" "ok_container" {
  name                  = "vhds"
  storage_account_name  = azurerm_storage_account.ok_account.name
+ container_access_type = "private"
}


resource "azurerm_storage_account" "ok_account" {
  name                     = "examplesa"
  resource_group_name      = azurerm_resource_group.main.name
  location                 = azurerm_resource_group.main.location
  account_tier             = "Standard"
  account_replication_type = "GRS"
}


resource "azurerm_monitor_activity_log_alert" "ok_monitor_activity_log_alert" {
  name                = "example-activitylogalert"
  resource_group_name = azurerm_resource_group.main.name
  scopes              = [azurerm_resource_group.main.id]
  description         = "This alert will monitor a specific storage account updates."

  criteria {
    resource_id    = azurerm_storage_account.ok_account.id
    operation_name = "Microsoft.Storage/storageAccounts/write"
    category       = "Recommendation"
  }



  action {
    action_group_id = azurerm_monitor_action_group.main.id

    webhook_properties = {
      from = "terraform"
    }

  }
}

",
}
----


---

## Azure Virtual Machines does not utilise Managed Disks

**Prisma Cloud Policy ID:** a7e903d3-c051-48ec-acae-c4ce21362155

**Checkov ID:** 

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

Migrate BLOB based VHD's to Managed Disks on Virtual Machines to exploit the default features of this configuration.
The features include

. Default Disk Encryption

. Resilience as Microsoft will managed the disk storage and move around if underlying hardware goes faulty

. Reduction of costs over storage accounts
+
Managed disks are by default encrypted on the underlying hardware so no additional encryption is required for basic protection, it is available if additional encryption is required.
+
Managed disks are by design more resilient that storage accounts.
+
For ARM deployed Virtual Machines, Azure Adviser will at some point recommend moving VHD's to managed disks both from a security and cost management perspective.

### Fix - Buildtime


*Terraform* 


* *Resource:* azurerm_virtual_machine


[source,go]
----
{
 "resource "azurerm_virtual_machine" "virtual_machine_good" {
  name                  = "my-vm"
  location              = "location"
  resource_group_name   = "group_name"
  network_interface_ids = ["1234567"]
  vm_size               = "Standard_DS1_v2"

  storage_image_reference {
    publisher = "Canonical"
    offer     = "UbuntuServer"
    sku       = "16.04-LTS"
    version   = "latest"
  }

  storage_os_disk {
    name              = "myosdisk1"
    caching           = "ReadWrite"
    create_option     = "FromImage"
    managed_disk_type = "Standard_LRS"
  }

  os_profile {
    computer_name  = "hostname"
    admin_username = "testadmin"
    admin_password = "Password1234!"
  }

  os_profile_linux_config {
    disable_password_authentication = false
  }

  tags = {
    environment = "staging"
  }

}

",
}
----


---

## Azure Public Policies

**Prisma Cloud Policy ID:** 

**Checkov ID:** CKV_AZURE_48

**Severity:** 

**Subtype:** 

**Frameworks:** 

### Description



---

## Azure Activity Log retention should not be set to less than 365 days

**Prisma Cloud Policy ID:** a9937384-1ee3-430c-acda-fb97e357bfcd

**Checkov ID:** CKV_AZURE_37

**Severity:** INFO

**Subtype:** Build

**Frameworks:** ARM,Terraform,Bicep,TerraformPlan

### Description

A log profile controls how the activity log is exported and retained.
Since the average time to detect a breach is 210 days, the activity log should be retained for 365 days or more, providing time to respond to any incidents.
We recommend you set activity log retention for 365 days or greater.
////

### Fix - Runtime


* Azure Portal To change the policy using the Azure Portal, follow these steps:* 



. Log in to the Azure Portal at https://portal.azure.com.

. Navigate to the * Activity log*.

. Select * Export*.

. Set * Retention (days)* to * 365* or * 0*.

. Click * Save*.


* CLI Command* 


To set Activity log Retention (days) to * 365 or greater*, use the following command:
----
az monitor log-profiles update
--name & lt;logProfileName>
--set retentionPolicy.days=& lt;number of days> retentionPolicy.enabled=true
----
To store logs for fo


* Terrarever (indefinitely), use the following command:* 


----
az monitor log-profiles update
--name & lt;logProfileName>
--set retentionPolicy.days=0 retentionPolicy.enabled=false
----
////
### Fix - Buildtime


*Terraform* 


* *Resource:* azurerm_monitor_log_profile
* *Arguments:* retention policy


*Option 1* 




[source,go]
----
resource "azurerm_monitor_log_profile" "example" {
    name = "default"
    categories = [
    "Action",
    "Delete",
    "Write",
    ]
    locations = [
    "westus",
    "global",
    ]
+    retention_policy {
+    enabled = true
+    days    = 365
    }
}
----


*Option 2* 




[source,go]
----
resource "azurerm_monitor_log_profile" "example" {
    name = "default"
    categories = [
    "Action",
    "Delete",
    "Write",
    ]
    locations = [
    "westus",
    "global",
    ]
+    retention_policy {
+    enabled = false
+    days    = 0
    }
}
----


---

## Azure Key Vault Keys does not have expiration date

**Prisma Cloud Policy ID:** 13ce71fb-8b1a-46bc-8302-ec3cc67a49b5

**Checkov ID:** CKV_AZURE_40

**Severity:** HIGH

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

The Azure Key Vault enables users to store and use cryptographic keys within the Microsoft Azure environment.
The exp (expiration time) attribute identifies the expiration time on or after which the key *must not* be used for a cryptographic operation.
Keys are not set to expire by default.
We recommend you rotate keys in the key vault and set an explicit expiration time for all keys in the Azure Key Vault.
This ensures that the keys cannot be used beyond their assigned lifetimes.
////

### Fix - Runtime


* Azure Portal To change the policy using the Azure Portal, follow these steps:* 



. Log in to the Azure Portal at https://portal.azure.com.

. Navigate to * Key vaults*.

. For each Key vault:  a) Click * Keys*.
+
b) Navigate to the * Settings* section.
+
c) Set * Enabled?* to * Yes*.
+
d) Set an appropriate * EXPIRATION DATE* on all keys.


* CLI Command* 


To update the * EXPIRATION DATE **for the key, use the following command:
----
az keyvault key set-attributes
--name & lt;keyName>
--vault-name & lt;vaultName>
--expires Y-m-d'T'H:M:S'Z'
----
////

### Fix - Buildtime


*Terraform* 


* *Resource:* azurerm_key_vault_key
* *Arguments:* expiration_date


[source,go]
----
resource "azurerm_key_vault_key" "generated" {
    ...
+   expiration_date = "2020-12-30T20:00:00Z"
}
----


---

## Azure Key Vault secrets does not have expiration date

**Prisma Cloud Policy ID:** f75c8a06-27af-4588-8e30-dd25f3be2c20

**Checkov ID:** CKV_AZURE_41

**Severity:** HIGH

**Subtype:** Build

**Frameworks:** ARM, Terraform, Bicep, TerraformPlan

### Description

The Azure Key Vault (AKV) enables users to store and keep secrets within the Microsoft Azure environment.
Secrets in the AKV are octet sequences with a maximum size of 25k bytes each.
The exp (expiration time) attribute identifies the expiration time on or after which the secret must not be used.
By default, secrets do not expire.
We recommend you rotate secrets in the key vault and set an explicit expiration time for all secrets.
This ensures that the secrets cannot be used beyond their assigned lifetimes.
////

### Fix - Runtime


* Azure Portal To change the policy using the Azure Portal, follow these steps:* 



. Log in to the Azure Portal at https://portal.azure.com.

. Navigate to * Key vaults*.

. For each Key vault:  a) Click * Secrets*.
+
b) Navigate to * Settings*.
+
c) Set * Enabled?* to * Yes*.
+
d) Set an appropriate * EXPIRATION DATE* on all secrets.


* CLI Command* 


To set an * EXPIRATION DATE* on all secrets, use the following command:
----
az keyvault secret set-attributes
--name & lt;secretName>
--vault-name & lt;vaultName>
--expires Y-m-d'T'H:M:S'Z'
----
////

### Fix - Buildtime

*Terraform* 


* *Resource:* azurerm_key_vault_secret
* *Arguments:* expiration_date


[source,go]
----
resource "azurerm_key_vault_secret" "example" {
     ...
 +   expiration_date = "2020-12-30T20:00:00Z"
}
----



---

## Azure Storage Account default network access is set to 'Allow'

**Prisma Cloud Policy ID:** 991aca47-286f-45be-8737-ff9c069beab6

**Checkov ID:** CKV_AZURE_35

**Severity:** INFO

**Subtype:** Build

**Frameworks:** ARM, Terraform, Bicep, TerraformPlan

### Description

Restricting default network access helps to provide an additional layer of security.
By default, storage accounts accept connections from clients on any network.
To limit access to selected networks, the default action must be changed.
We recommend you configure storage accounts to *deny* access to traffic from all networks, including internet traffic.
At an appropriate time, access can be granted to traffic from specific Azure Virtual networks, allowing a secure network boundary for specific applications to be built.
Access can also be granted to public internet IP address ranges enabling connections from specific internet or on-premises clients.
When network rules are configured only applications from allowed networks can access a storage account.
When calling from an allowed network applications continue to require authorization, such as a valid access key or SAS token, to access the storage account.
////

### Fix - Runtime


* Azure Portal To change the policy using the Azure Portal, follow these steps:* 



. Log in to the Azure Portal at https://portal.azure.com.

. Navigate to * Storage Accounts*.

. For each storage account:  a) Navigate to * Settings* menu.
+
b) Click * Firewalls and virtual networks*.
+
c) For selected networks, select * Allow access*.
+
d) Add rules to allow traffic from specific network.
+
e) To apply changes,click * Save*.


* CLI Command* 


To update * default-action* to * Deny*, use the following command:
----
az storage account update
--name & lt;StorageAccountName>
--resource-group &l t;resourceGroupName>
--default-action Deny
----
////
### Fix - Buildtime


*Terraform* 


* *Resource:* azurerm_storage_account_network_rules
* *Arguments:* default_action


[source,go]
----
resource "azurerm_storage_account_network_rules" "test" {
    resource_group_name  = azurerm_resource_group.test.name
    storage_account_name = azurerm_storage_account.test.name

+   default_action             = "Deny"
}
----

In a Storage Account:


[source,go]
----
resource "azurerm_storage_account" "test" {
  name                = var.watcher
  resource_group_name = azurerm_resource_group.test.name
  location            = azurerm_resource_group.test.location

+  network_rules {
+    default_action="Deny"
+  }

  account_tier              = "Standard"
  account_kind              = "StorageV2"
  account_replication_type  = "LRS"
  enable_https_traffic_only = true
}
----

*Suppression Advice* 

This can trigger incorrectly on _azurerm_storage_account_ when using correctly configured _azurerm_storage_account_network_rules_, if this occurs suppression is reasonable.


---

## Azure storage account has a blob container that is publicly accessible

**Prisma Cloud Policy ID:** e0b894ba-b341-4730-b7c6-0f8234f2ce8f

**Checkov ID:** CKV_AZURE_34

**Severity:** HIGH

**Subtype:** Build

**Frameworks:** ARM, Terraform, Bicep, TerraformPlan

### Description

Anonymous, public read access to a container and its blobs can be enabled in Azure Blob storage.
It grants read-only access to these resources without sharing the account key or requiring a shared access signature.
We recommend you do not provide anonymous access to blob containers until, and unless, it is strongly desired.
A shared access signature token should be used for providing controlled and timed access to blob containers.

////

### Fix - Runtime


* Azure Portal To begin, follow Microsoft documentation and create shared access signature tokens for your blob containers.* 


When complete, change the policy using the Azure Portal to deny anonymous access following these steps:

. Log in to the Azure Portal at https://portal.azure.com.

. Navigate to * Storage Accounts*.

. For each storage account:  a) Navigate to * BLOB SERVICE*.
+
b) Select * Containers*.
+
c) For each * Container*:         (i) Click * Access policy*.
+
(ii) Set * Public Access Level* to* Private**.


* CLI Command* 


To set the permission for public access to private (off) for a specific blob container, use the container's name with the following command:
----
az storage container set-permission
--name & lt;containerName>
--public-access off
--account-name & lt;accountName>
--account-key & lt;accountKey>
----
////

### Fix - Buildtime


*Terraform* 


* *Resource:* azurerm_storage_container
* *Arguments:* container_access_type


[source,go]
----
resource "azurerm_storage_container" "example" {
    ...
+   container_access_type = "private"
}
----



---

## App service disables detailed error messages

**Prisma Cloud Policy ID:** bda56a63-e57e-4791-8a3e-e620c142cec2

**Checkov ID:** CKV_AZURE_65

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

Detailed error messages provide more information about an error that occurs in your app, such as the error code, the line of code where the error occurred, and a description of the error.
This information can be very useful for debugging issues with your app and identifying the root cause of the problem.

### Fix - Buildtime


*Terraform* 


* *Resource:* azurerm_app_service
* *Arguments:* detailed_error_messages_enabled


[source,go]
----
resource "azurerm_app_service" "example" {
             ...
+            logs {
+               detailed_error_messages_enabled = true
+            }
             ...
    }
----


