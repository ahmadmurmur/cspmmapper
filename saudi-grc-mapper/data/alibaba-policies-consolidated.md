# Alibaba Policies - Prisma Cloud Reference

This document consolidates 41 security policies.

---

## Policy Summary

| Policy Name | Checkov ID | Severity |
|-------------|------------|----------|
| Alibaba Cloud Action Trail Logging is not enabled for all ev... | CKV_ALI_5 | MEDIUM |
| Alibaba Cloud Action Trail Logging is not enabled for all re... | CKV_ALI_4 | MEDIUM |
| Alibaba cloud ALB ACL does not restrict public access | CKV_ALI_29 | LOW |
| Alibaba Cloud API Gateway API Protocol does not use HTTPS | CKV_ALI_21 | LOW |
| Alibaba Cloud Cypher Policy is not secured | CKV_ALI_33 | LOW |
| Alibaba Cloud database instance accessible to public | CKV_ALI_9 | LOW |
| Alibaba Cloud Disk is not encrypted with Customer Master Key | CKV_ALI_8 | LOW |
| Alibaba Cloud disk encryption is disabled | CKV_ALI_7 | LOW |
| Alibaba Cloud KMS Key Rotation is disabled | CKV_ALI_27 | LOW |
| Alibaba Cloud Kubernetes node pools are not set to auto repa... | CKV_ALI_31 | LOW |
| Alibaba Cloud launch template data disks are not encrypted | CKV_ALI_32 | LOW |
| Alibaba Cloud launch template data disks are not encrypted | CKV_ALI_32 | LOW |
| Alibaba Cloud MongoDB does not have transparent data encrypt... | CKV_ALI_44 | LOW |
| Alibaba Cloud MongoDB instance is public | CKV_ALI_43 | LOW |
| Alibaba Cloud Mongodb instance does not use SSL | CKV_ALI_42 | LOW |
| Alibaba Cloud MongoDB is not deployed inside a VPC | CKV_ALI_41 | LOW |
| Alibaba Cloud OSS bucket has access logging enabled | CKV_ALI_12 | LOW |
| Alibaba Cloud OSS bucket has transfer Acceleration disabled | CKV_ALI_11 | LOW |
| Alibaba Cloud OSS bucket has versioning disabled | CKV_ALI_10 | LOW |
| Alibaba Cloud OSS bucket is not encrypted with Customer Mast... | CKV_ALI_6 | MEDIUM |
| Alibaba Cloud OSS bucket accessible to public | CKV_ALI_1 | HIGH |
| Alibaba Cloud RAM password policy maximal login attempts is ... | CKV_ALI_23 | MEDIUM |
| Alibaba Cloud RAM does not enforce MFA | CKV_ALI_24 | LOW |
| Alibaba Cloud RAM password policy does not expire in 90 days | CKV_ALI_16 | INFO |
| Alibaba Cloud RAM password policy does not prevent password ... | CKV_ALI_18 | MEDIUM |
| Alibaba Cloud RAM password policy does not have a lowercase ... | CKV_ALI_17 | INFO |
| Alibaba Cloud RAM password policy does not have a number | CKV_ALI_14 | MEDIUM |
| Alibaba Cloud RAM password policy does not have a symbol | CKV_ALI_15 | INFO |
| Alibaba Cloud RAM password policy does not have an uppercase... | CKV_ALI_19 | MEDIUM |
| Alibaba Cloud RAM password policy does not have a minimum of... | CKV_ALI_13 | INFO |
| Alibaba Cloud RDS instance has log_disconnections disabled | CKV_ALI_36 | LOW |
| Alibaba Cloud KMS Key is disabled | CKV_ALI_28 | LOW |
| Alibaba Cloud RDS instance does not have log_duration enable... | CKV_ALI_35 | LOW |
| Alibaba Cloud RDS instance is not set to perform auto upgrad... | CKV_ALI_30 | LOW |
| Alibaba Cloud RDS Instance SQL Collector Retention Period is... | CKV_ALI_25 | LOW |
| Alibaba Cloud RDS instance does not use SSL | CKV_ALI_20 | LOW |
| Alibaba Cloud RDS log audit is disabled | CKV_ALI_38 | LOW |
| Alibaba Cloud Transparent Data Encryption is disabled on ins... | CKV_ALI_22 | LOW |
| Alibaba RDS instance has log_connections disabled | CKV_ALI_37 | LOW |
| Alibaba Cloud Security group allow internet traffic to SSH p... | CKV_ALI_2 | INFO |
| Alibaba Cloud Security group allow internet traffic to RDP p... | CKV_ALI_3 | INFO |

---

## Detailed Policy Descriptions

---

## Alibaba Cloud Action Trail Logging is not enabled for all events

**Prisma Cloud Policy ID:** e0fe6e89-6e05-42c9-b613-54056934ae90

**Checkov ID:** CKV_ALI_5

**Severity:** MEDIUM

**Subtype:** Build

**Frameworks:** Terraform

### Description

This policy ensures that Action Trail in Alibaba Cloud is configured to log all events. Action Trail allows for governance, compliance, and auditing over your Alibaba Cloud account by recording the actions taken on your account. Logging all events ensures that all user and API actions are recorded, providing a comprehensive history of activity for security analysis.

Failing to log all events can result in incomplete logging data, which could obscure the audit trail and hinder investigations and compliance efforts.

### Fix - Buildtime


*Terraform* 

* *Resource:* alicloud_actiontrail_trail
* *Arguments:* event_rw

To mitigate this issue, ensure the `event_rw` attribute in the `alicloud_actiontrail_trail` resource is set to `All`.

Example:

[source,go]
----
resource "alicloud_actiontrail_trail" "example" {
  ...
+  event_rw = "All"
}
----


---

## Alibaba Cloud Action Trail Logging is not enabled for all regions

**Prisma Cloud Policy ID:** 86797fca-4af1-46af-aa21-47d63236af2f

**Checkov ID:** CKV_ALI_4

**Severity:** MEDIUM

**Subtype:** Build

**Frameworks:** Terraform

### Description

This policy ensures that Action Trail in Alibaba Cloud is configured to log events in all regions. Action Trail allows for governance, compliance, and auditing over your Alibaba Cloud account by recording the actions taken on your account across all regions. Logging all regions ensures that you have a complete record of user and API actions throughout your entire cloud environment, providing comprehensive visibility and traceability.

Failing to log all regions can result in incomplete tracking of activity, which could obscure security incidents and hinder compliance and forensic investigations.

### Fix - Buildtime


*Terraform* 

* *Resource:* alicloud_actiontrail_trail
* *Arguments:* trail_region

To mitigate this issue, ensure the `trail_region` attribute in the `alicloud_actiontrail_trail` resource is set to `All`.

Example:

[source,go]
----
resource "alicloud_actiontrail_trail" "example" {
  ...
+  trail_region = "All"
}
----


---

## Alibaba cloud ALB ACL does not restrict public access

**Prisma Cloud Policy ID:** 989dceb7-e144-49cc-bc0f-cbf5f3ddd752

**Checkov ID:** CKV_ALI_29

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform

### Description

This policy ensures that Alibaba Cloud Application Load Balancer (ALB) ACL (Access Control List) entries do not allow unrestricted access (i.e., `0.0.0.0/0`). Allowing unrestricted access can expose your load balancer to the entire internet, increasing the risk of unauthorized access and potential attacks.

Configuring ACL entries to restrict access helps protect the ALB from exposure to malicious traffic and ensures that only trusted IP ranges can access the resources behind the load balancer.

### Fix - Buildtime

*Terraform*

* *Resource:* alicloud_alb_acl_entry_attachment
* *Attribute:* entry

To mitigate this issue, ensure that the `entry` attribute in the `alicloud_alb_acl_entry_attachment` resource does not include `0.0.0.0/0`.

Example:

[source,go]
----
resource "alicloud_alb_acl_entry_attachment" "example" {
  ...
  entry {
-    entry = "0.0.0.0/0"
+    entry = "192.168.1.0/24"
  }
}
----


---

## Alibaba Cloud API Gateway API Protocol does not use HTTPS

**Prisma Cloud Policy ID:** a2b6fc74-b931-4679-a6ca-f6ccced850c6

**Checkov ID:** CKV_ALI_21

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform

### Description

This policy ensures that Alibaba Cloud API Gateway APIs are configured to only accept HTTPS traffic. HTTPS ensures that communications between the clients and the API Gateway are securely encrypted, protecting against potential eavesdropping and man-in-the-middle attacks.

Failing to enforce HTTPS can result in sensitive data being transmitted over unsecure connections, making it vulnerable to interception and tampering.

### Fix - Buildtime


*Terraform* 

* *Resource:* alicloud_api_gateway_api
* *Attribute:* request_config.protocol

To mitigate this issue, ensure that the `protocol` attribute in the `request_config` block of the `alicloud_api_gateway_api` resource is set to `HTTPS`.

Example:

[source,go]
----
resource "alicloud_api_gateway_api" "example" {
  ...

  request_config {
    ...
+   protocol = "HTTPS"
  }
}
----


---

## Alibaba Cloud Cypher Policy is not secured

**Prisma Cloud Policy ID:** a451b6a9-79fe-49bf-b5cb-2e007d2fa683

**Checkov ID:** CKV_ALI_33

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform

### Description

This policy ensures that Alibaba Cloud SLB (Server Load Balancer) TLS cipher policies are secure. Specifically, it ensures that only secure versions of TLS (Transport Layer Security) are used by disallowing the use of TLSv1.0 and TLSv1.1. Using outdated TLS versions presents security vulnerabilities that can be exploited, compromising the security of data in transit.

Failing to enforce secure TLS versions can result in insecure connections, leaving data susceptible to interception and decryption by attackers.

### Fix - Buildtime

*Terraform*

* *Resource:* alicloud_slb_tls_cipher_policy
* *Attribute:* tls_versions

To mitigate this issue, ensure that the `tls_versions` attribute in the `alicloud_slb_tls_cipher_policy` resource does not include `TLSv1.0` or `TLSv1.1`.

Example:

[source,go]
----
resource "alicloud_slb_tls_cipher_policy" "example" {
  ...
-  tls_versions = ["TLSv1.1"]
+  tls_versions = ["TLSv1.2", "TLSv1.3"]
}
----


---

## Alibaba Cloud database instance accessible to public

**Prisma Cloud Policy ID:** 22d28a0c-a979-4a99-8614-919dcc393ae4

**Checkov ID:** CKV_ALI_9

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform

### Description

Public database instances are vulnerable, as attackers can use a variety of techniques to gain unauthorized access to public databases, such as SQL injection attacks, brute-force attacks, or exploiting misconfigurations or vulnerabilities in the database software. To prevent this risk, make the database instance private by restricting access to only authorized users.

### Fix - Buildtime


*Terraform*

To mitigate this issue, ensure the `security_ips` parameter in the `alicloud_db_instance` resource does not include "0.0.0.0" or "0.0.0.0/0". Specify a restricted range of IP addresses that are authorized to access the database.

Example:

[source,go]
----
resource "alicloud_db_instance" "example" {
  ...
  security_ips = [
-    "0.0.0.0/0"
+    "10.0.0.0/16"
  ]
}
----


---

## Alibaba Cloud Disk is not encrypted with Customer Master Key

**Prisma Cloud Policy ID:** db67af3f-47dd-49ca-9a96-ce12924d9d89

**Checkov ID:** CKV_ALI_8

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform

### Description

Encrypting your disk with a Customer Master Key (CMK) helps protect your data from unauthorized access or tampering. Using a CMK ensures that only authorized users with the correct permissions and access to the key can decrypt and access the data. This encryption method provides enhanced control over your data security, including key rotation, access auditing, and compliance with organizational policies and industry standards.

### Fix - Buildtime


*Terraform* 

* *Resource:* alicloud_disk
* *Arguments:* encrypted, kms_key_id

To mitigate this issue, ensure the `encrypted` attribute is set to `true` and specify a `kms_key_id` to use a Customer Master Key for disk encryption.

Example:

[source,go]
----
resource "alicloud_disk" "example" {
  ...
+  encrypted   = true
+  kms_key_id  = "1234abcd-12ab-34cd-56ef-1234567890ab" # Replace with your CMK ID
}
----


---

## Alibaba Cloud disk encryption is disabled

**Prisma Cloud Policy ID:** 305caeb2-efb9-4414-91fd-0c5cdeb70714

**Checkov ID:** CKV_ALI_7

**Severity:** LOW

**Subtype:** Build, Run

**Frameworks:** Terraform

### Description

This policy identifies disks for which encryption is disabled. As a best practice enable disk encryption to improve data security without making changes to your business or applications. Snapshots created from encrypted disks and new disks created from these snapshots are automatically encrypted.

### Fix - Buildtime


*Terraform* 

To mitigate this issue, ensure the `encrypted` attribute of the `alicloud_disk` resource is set to `true`. This enables encryption for the disk.

Example:

[source,go]
----
resource "alicloud_disk" "example" {
  ...
+  encrypted   = true
}
----


---

## Alibaba Cloud KMS Key Rotation is disabled

**Prisma Cloud Policy ID:** 57146ef0-2467-4e9c-a474-7f99dc771640

**Checkov ID:** CKV_ALI_27

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform

### Description

This policy ensures that KMS (Key Management Service) Key Rotation is enabled for keys in Alibaba Cloud. Enabling automatic key rotation helps to maintain security by periodically changing the cryptographic keys, thereby reducing the risk of key compromise over time. KMS keys without automatic rotation enabled may be left vulnerable to prolonged exposure and potential unauthorized use.

### Fix - Buildtime


*Terraform* 

* *Resource:* alicloud_kms_key
* *Arguments:* automatic_rotation

To mitigate this issue, ensure the `automatic_rotation` attribute of the `alicloud_kms_key` resource is set to `Enabled`.

Example:

[source,go]
----
resource "alicloud_kms_key" "example" {
  ...
+  automatic_rotation = "Enabled"
}
----


---

## Alibaba Cloud Kubernetes node pools are not set to auto repair

**Prisma Cloud Policy ID:** 7ad299d9-0dcb-41ce-9f66-0a30c5700b13

**Checkov ID:** CKV_ALI_31

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform

### Description

This policy ensures that Kubernetes node pools in Alibaba Cloud have the auto-repair feature enabled. Auto-repair automatically replaces unhealthy nodes, ensuring high availability and stability of the cluster. This feature helps reduce manual intervention, minimizes downtime, and ensures that workloads are not disrupted by failed nodes.

Failing to enable auto-repair can result in degraded cluster performance or availability if node failures are not promptly addressed.

### Fix - Buildtime


*Terraform* 

*Terraform*

* *Resource:* alicloud_cs_kubernetes_node_pool
* *Arguments:* management.auto_repair

To mitigate this issue, ensure the `management.auto_repair` attribute in the `alicloud_cs_kubernetes_node_pool` resource is set to `true`.

Example:

[source,go]
----
resource "alicloud_cs_kubernetes_node_pool" "example" {
  ...

  management {
+    auto_repair = true
  }
}
----


---

## Alibaba Cloud launch template data disks are not encrypted

**Prisma Cloud Policy ID:** 5dea0e04-6728-4a04-a8e4-1dbbff5ec28b

**Checkov ID:** CKV_ALI_32

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform

### Description

As a best practice, enable encryption for your Alibaba Cloud launch template data disks to enhance data security. This ensures that sensitive data at rest is protected from unauthorized access, all while requiring no changes to your business processes or applications.

### Fix - Buildtime


*Terraform*

* *Resource:* alicloud_ecs_launch_template
* *Arguments:* data_disks.encrypted

To mitigate this issue, ensure that the `encrypted` attribute for each data disk in the `data_disks` block is set to `true`.

Example:

[source,go]
----
resource "alicloud_ecs_launch_template" "example" {
  ...

  data_disks = [
    {
      ...
+      encrypted = true
    }
  ]
}
----


---

## Alibaba Cloud launch template data disks are not encrypted

**Prisma Cloud Policy ID:** 5dea0e04-6728-4a04-a8e4-1dbbff5ec28b

**Checkov ID:** CKV_ALI_32

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform

### Description

This policy ensures that the data disks in an Alibaba Cloud ECS Launch Template are encrypted. Encrypting data disks helps protect sensitive data from unauthorized access and ensures data confidentiality and integrity. Encryption is essential for compliance with many regulatory standards and best practices.

Failing to encrypt data disks can result in data breaches, unauthorized access, and potential non-compliance with regulatory requirements.

### Fix - Buildtime


*Terraform* 

* *Resource:* alicloud_ecs_launch_template
* *Arguments:* data_disks.encrypted

To mitigate this issue, ensure the `encrypted` attribute in the `data_disks` block of the `alicloud_ecs_launch_template` resource is set to `true`.

Example:

[source,go]
----
resource "alicloud_ecs_launch_template" "example" {
  ...

  data_disks {
+    encrypted = true
  }
}
----


---

## Alibaba Cloud MongoDB does not have transparent data encryption enabled

**Prisma Cloud Policy ID:** 5a432551-8705-4aa2-b9fc-7f541e56669a

**Checkov ID:** CKV_ALI_44

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform

### Description

Transparent Data Encryption (TDE) for your Alibaba Cloud MongoDB instance helps safeguard your data from unauthorized access or tampering. TDE encrypts data as it is written to disk and transparently decrypts it when accessed. By enabling TDE, you ensure that only authorized users with the correct keys can access and decrypt the data, providing robust protection for data at rest.

### Fix - Buildtime


*Terraform* 

* *Resource:* alicloud_mongodb_instance
* *Arguments:* tde_status

To mitigate this issue, ensure the `tde_status` attribute in the `alicloud_mongodb_instance` resource is set to `enabled`.

Example:

[source,go]
----
resource "alicloud_mongodb_instance" "example" {
  ...
+  tde_status = "enabled"
}
----


---

## Alibaba Cloud MongoDB instance is public

**Prisma Cloud Policy ID:** b355c876-4d77-405b-b0f6-0aa38c70fa40

**Checkov ID:** CKV_ALI_43

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform

### Description

This policy ensures that MongoDB instances in Alibaba Cloud are not publicly accessible. Exposing MongoDB instances to the public internet can lead to unauthorized access and potential data breaches. Restricting access to specific IP addresses helps protect the database from unauthorized access and potential attacks.

Failing to restrict access to MongoDB instances can result in sensitive data being exposed to the public, with a higher risk of being compromised.

### Fix - Buildtime


*Terraform* 

* *Resource:* alicloud_mongodb_instance
* *Attribute:* security_ip_list

To mitigate this issue, ensure that the `security_ip_list` attribute in the `alicloud_mongodb_instance` resource does not include `0.0.0.0` or `0.0.0.0/0`.

Example:

[source,go]
----
resource "alicloud_mongodb_instance" "example" {
  ...
-  security_ip_list = ["0.0.0.0/0"]
+  security_ip_list = ["192.168.1.1", "192.168.1.2"]
}
----


---

## Alibaba Cloud Mongodb instance does not use SSL

**Prisma Cloud Policy ID:** 775e2cd1-e23e-4ed4-8f39-36a0332471ab

**Checkov ID:** CKV_ALI_42

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform

### Description

This policy ensures that MongoDB instances in Alibaba Cloud are configured to use SSL (Secure Sockets Layer). Enforcing SSL helps in securing communication between the clients and the database server by encrypting the data transmitted over the network. This ensures data privacy and security, protecting sensitive information from being intercepted during transmission.

Failing to enable SSL can result in unencrypted data transmission, making it vulnerable to eavesdropping and potential data breaches.

### Fix - Buildtime


*Terraform* 

* *Resource:* alicloud_mongodb_instance
* *Attribute:* ssl_action

To mitigate this issue, ensure that the `ssl_action` attribute in the `alicloud_mongodb_instance` resource is set to `Open` or `Update`.

Example:

[source,go]
----
resource "alicloud_mongodb_instance" "example" {
  ...
+  ssl_action = "Open"
}
----


---

## Alibaba Cloud MongoDB is not deployed inside a VPC

**Prisma Cloud Policy ID:** 8f96497a-ecbd-4ee2-a77b-4495a21d521e

**Checkov ID:** CKV_ALI_41

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform

### Description

This policy ensures that MongoDB instances in Alibaba Cloud are deployed inside a VPC (Virtual Private Cloud). Deploying MongoDB inside a VPC provides network isolation and enhanced security, ensuring that the database is accessible only to resources within the same VPC and not exposed to the public internet.

Failing to deploy MongoDB inside a VPC can result in exposure to public internet traffic, increasing the risk of unauthorized access and potential data breaches.

### Fix - Buildtime


*Terraform* 

* *Resource:* alicloud_mongodb_instance
* *Attribute:* network_type

To mitigate this issue, ensure that the `network_type` attribute in the `alicloud_mongodb_instance` resource is set to `VPC`.

Example:

[source,go]
----
resource "alicloud_mongodb_instance" "example" {
  ...
+  network_type = "VPC"
}
----


---

## Alibaba Cloud OSS bucket has access logging enabled

**Prisma Cloud Policy ID:** da426a37-d689-4d72-8362-7596f8576a0f

**Checkov ID:** CKV_ALI_12

**Severity:** LOW

**Subtype:** Build, Run

**Frameworks:** Terraform

### Description

This policy identifies Alibaba Cloud Object Storage Service (OSS) buckets that do not have logging enabled.

Enabling logging for OSS buckets helps capture access and operation events, which are critical for security monitoring, troubleshooting, and auditing. Without logging, you lack visibility into who accesses and interacts with your bucket, potentially missing unauthorized access or suspicious behaviour.

As a security best practice, it is recommended to enable logging for OSS buckets.

### Fix - Buildtime


*Terraform*

* *Resource:* alicloud_oss_bucket
* *Arguments:* logging

To mitigate this issue, ensure the `logging` attribute in the `alicloud_oss_bucket` resource is configured.

Example:

[source,go]
----
resource "alicloud_oss_bucket" "example" {
  ...

+  logging {
+    target_bucket = "my-log-bucket"
+    target_prefix = "log/"
+  }
}
----


---

## Alibaba Cloud OSS bucket has transfer Acceleration disabled

**Prisma Cloud Policy ID:** 11a6fc89-f3ed-4231-bbd0-74b28fd4bda8

**Checkov ID:** CKV_ALI_11

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform

### Description

The Transfer Acceleration feature in Object Storage Service (OSS) enables faster access and transfer of stored objects for global users by leveraging optimized network routes. However, it can result in higher data transfer costs compared to standard transfer rates. If cost control is a priority and accelerated transfer speeds are not required, consider disabling Transfer Acceleration to avoid additional expenses.

### Fix - Buildtime


*Terraform* 

* *Resource:* alicloud_oss_bucket
* *Arguments:* transfer_acceleration.enabled

To mitigate this issue, ensure the `transfer_acceleration.enabled` attribute is set to `true` in the `alicloud_oss_bucket` resource.

Example:

[source,go]
----
resource "alicloud_oss_bucket" "example" {
  ...

  transfer_acceleration {
+    enabled = true
  }
}
----


---

## Alibaba Cloud OSS bucket has versioning disabled

**Prisma Cloud Policy ID:** 7e6a6a80-42b4-4609-b23c-101f0de481bc

**Checkov ID:** CKV_ALI_10

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform

### Description

This policy ensures that versioning is enabled for Alibaba Cloud OSS (Object Storage Service) buckets. Versioning helps protect against accidental deletion or overwriting of objects by maintaining multiple versions of an object. Enabling versioning is a best practice for data protection and recovery in case of user errors or malicious actions.

Failing to enable versioning could lead to irreversible data loss if objects are deleted or modified unintentionally.

### Fix - Buildtime


*Terraform* 

* *Resource:* alicloud_oss_bucket
* *Arguments:* versioning.status

To mitigate this issue, ensure the `versioning.status` attribute in the `alicloud_oss_bucket` resource is set to `Enabled`.

Example:

[source,go]
----
resource "alicloud_oss_bucket" "example" {
  ...

  versioning {
+    status = "Enabled"
  }
}
----


---

## Alibaba Cloud OSS bucket is not encrypted with Customer Master Key

**Prisma Cloud Policy ID:** d5c45439-679c-4201-8267-5930c7257c31

**Checkov ID:** CKV_ALI_6

**Severity:** MEDIUM

**Subtype:** Build

**Frameworks:** Terraform

### Description

This policy ensures that Alibaba Cloud OSS (Object Storage Service) buckets are encrypted using a Customer Master Key (CMK). Encrypting buckets with a CMK enhances data security by providing granular control over key management, including key rotation, access policies, and auditing.

Failing to use a CMK for encryption can increase the risk of unauthorized access to sensitive data and make it harder to meet compliance and security requirements.

### Fix - Buildtime


*Terraform* 

* *Resource:* alicloud_oss_bucket
* *Arguments:* server_side_encryption_rule.kms_master_key_id

To mitigate this issue, ensure the `server_side_encryption_rule.kms_master_key_id` attribute is configured with a valid CMK ID in the `alicloud_oss_bucket` resource.

Example:

[source,go]
----
resource "alicloud_oss_bucket" "example" {
  ...
  server_side_encryption_rule {
+    kms_master_key_id = "1234abcd-12ab-34cd-56ef-1234567890ab" # Replace with your CMK ID
  }
}
----


---

## Alibaba Cloud OSS bucket accessible to public

**Prisma Cloud Policy ID:** 05d705e6-5b6c-43ae-b2ab-5d6e279a66ae

**Checkov ID:** CKV_ALI_1

**Severity:** HIGH

**Subtype:** Build, Run

**Frameworks:** Terraform

### Description

This policy identifies Object Storage Service (OSS) buckets which are publicly accessible. Alibaba Cloud OSS allows customers to store and retrieve any type of content from anywhere on the web. Often, customers have legitimate reasons to expose the OSS bucket to the public, for example, to host website content. However, these buckets often contain highly sensitive enterprise data which if left open to the public may result in sensitive data leaks.

### Fix - Buildtime


*Terraform* 

* *Resource:* alicloud_oss_bucket
* *Arguments:* acl

To mitigate this issue, ensure the `acl` attribute of the `alicloud_oss_bucket` resource is set to `private`.

Example:

[source,go]
----
resource "alicloud_oss_bucket" "example" {
  ...
-  acl = "public-read"
+  acl = "private"
}
----


---

## Alibaba Cloud RAM password policy maximal login attempts is more than 4

**Prisma Cloud Policy ID:** 7a639003-05d4-42c7-8ee1-d8c885fce81b

**Checkov ID:** CKV_ALI_23

**Severity:** MEDIUM

**Subtype:** Build

**Frameworks:** Terraform

### Description

This policy ensures that the maximum login attempts in the RAM (Resource Access Management) account password policy are set to no more than 5. Limiting login attempts helps protect accounts from brute-force attacks and unauthorized access attempts. It enforces stricter security controls, ensuring better protection for sensitive resources.

Failing to limit the maximum login attempts can increase the risk of successful brute-force attacks, potentially leading to account compromise.

### Fix - Buildtime


*Terraform* 

* *Resource:* alicloud_ram_account_password_policy
* *Arguments:* max_login_attempts

To mitigate this issue, ensure the `max_login_attempts` attribute in the `alicloud_ram_account_password_policy` resource is set to a value no greater than 5.

Example:

[source,go]
----
resource "alicloud_ram_account_password_policy" "example" {
  ...
-  max_login_attempts = 7
+  max_login_attempts = 3
}
----


---

## Alibaba Cloud RAM does not enforce MFA

**Prisma Cloud Policy ID:** 540437da-f551-4273-8cff-8a8377bcff8e

**Checkov ID:** CKV_ALI_24

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform

### Description

This policy ensures that Multi-Factor Authentication (MFA) is enforced for Alibaba Cloud RAM (Resource Access Management) accounts. Enforcing MFA significantly strengthens account security by requiring a second form of authentication, in addition to a password, to access resources. This prevents unauthorized access even if the password is compromised.

Failing to enforce MFA increases the risk of unauthorized access, which can lead to potential data breaches or misuse of cloud resources.

### Fix - Buildtime


*Terraform* 

* *Resource:* alicloud_ram_security_preference
* *Arguments:* enforce_mfa_for_login

To mitigate this issue, ensure the `enforce_mfa_for_login` attribute in the `alicloud_ram_security_preference` resource is set to `true`.

Example:

[source,go]
----
resource "alicloud_ram_security_preference" "example" {
  ...
+  enforce_mfa_for_login = true
}
----


---

## Alibaba Cloud RAM password policy does not expire in 90 days

**Prisma Cloud Policy ID:** 00a4e900-ca63-470f-9607-b7ad5cdd3ab3

**Checkov ID:** CKV_ALI_16

**Severity:** INFO

**Subtype:** Build, Run

**Frameworks:** Terraform

### Description

This policy identifies Alibaba Cloud accounts for which do not have password expiration set to 90 days or less. As a best practice, change your password every 90 days or sooner to ensure secure access to the Alibaba Cloud console.

### Fix - Buildtime


*Terraform* 

* *Resource:* alicloud_ram_account_password_policy
* *Arguments:* max_password_age

To mitigate this issue, ensure the `max_password_age` attribute in the `alicloud_ram_account_password_policy` resource is set to a value between 1 and 90.

Example:

[source,go]
----
resource "alicloud_ram_account_password_policy" "example" {
  ...
-  max_password_age             = 180
+  max_password_age             = 45
}
----


---

## Alibaba Cloud RAM password policy does not prevent password reuse

**Prisma Cloud Policy ID:** a7faf958-448d-4046-aa2e-8ce36ca3a538

**Checkov ID:** CKV_ALI_18

**Severity:** MEDIUM

**Subtype:** Build

**Frameworks:** Terraform

### Description

This policy ensures that RAM (Resource Access Management) password policies prevent password reuse by specifying a value for `password_reuse_prevention`. Restricting password reuse forces users to create unique passwords for each password change, reducing the likelihood of credential compromise through previously used or weak passwords.

Failing to set a password reuse prevention policy can increase the risk of unauthorized access due to predictable or previously compromised passwords being reused.

### Fix - Buildtime


*Terraform* 

* *Resource:* alicloud_ram_account_password_policy
* *Arguments:* password_reuse_prevention

To mitigate this issue, ensure the `password_reuse_prevention` attribute in the `alicloud_ram_account_password_policy` resource is set to a value of 24.

Example:

[source,go]
----
resource "alicloud_ram_account_password_policy" "example" {
  ...
-  password_reuse_prevention    = 5
+  password_reuse_prevention    = 24
}
----


---

## Alibaba Cloud RAM password policy does not have a lowercase character

**Prisma Cloud Policy ID:** a90974ff-16e0-4db9-be6e-73dc48eb5280

**Checkov ID:** CKV_ALI_17

**Severity:** INFO

**Subtype:** Build, Run

**Frameworks:** Terraform

### Description

This policy identifies Alibaba Cloud accounts that do not have a lowercase character in the password policy. As a security best practice, configure a strong password policy for secure access to the Alibaba Cloud console.

### Fix - Buildtime


*Terraform* 

* *Resource:* alicloud_ram_account_password_policy
* *Arguments:* require_lowercase_characters

To mitigate this issue, ensure the `require_lowercase_characters` attribute in the `alicloud_ram_account_password_policy` resource is set to `true`.

Example:

[source,go]
----
resource "alicloud_ram_account_password_policy" "example" {
  ...
+  require_lowercase_characters = true
}
----


---

## Alibaba Cloud RAM password policy does not have a number

**Prisma Cloud Policy ID:** c4a553b0-c4ef-4bdb-85e0-a0ca4901d773

**Checkov ID:** CKV_ALI_14

**Severity:** MEDIUM

**Subtype:** Build, Run

**Frameworks:** Terraform

### Description

This policy identifies Alibaba Cloud accounts that do not have a number in the password policy. As a security best practice, configure a strong password policy for secure access to the Alibaba Cloud console.

### Fix - Buildtime


*Terraform*

* *Resource:* alicloud_ram_account_password_policy
* *Arguments:* require_numbers

To mitigate this issue, ensure the `require_numbers` attribute in the `alicloud_ram_account_password_policy` resource is set to `true`.

Example:

[source,go]
----
resource "alicloud_ram_account_password_policy" "example" {
  ...
+  require_numbers    = true
}
----


---

## Alibaba Cloud RAM password policy does not have a symbol

**Prisma Cloud Policy ID:** e53d9690-7b9b-4934-b6e7-c30599f60792

**Checkov ID:** CKV_ALI_15

**Severity:** INFO

**Subtype:** Build, Run

**Frameworks:** Terraform

### Description

This policy identifies Alibaba Cloud accounts that do not have a symbol in the password policy. As a security best practice, configure a strong password policy for secure access to the Alibaba Cloud console.

### Fix - Buildtime

*Terraform*

* *Resource:* alicloud_ram_account_password_policy
* *Arguments:* require_symbols

To mitigate this issue, ensure the `require_symbols` attribute in the `alicloud_ram_account_password_policy` resource is set to `true`.

Example:

[source,go]
----
resource "alicloud_ram_account_password_policy" "example" {
  ...
+  require_symbols              = true
}
----


---

## Alibaba Cloud RAM password policy does not have an uppercase character

**Prisma Cloud Policy ID:** a3e8df44-208d-4962-be8a-43ff7f8841e0

**Checkov ID:** CKV_ALI_19

**Severity:** MEDIUM

**Subtype:** Build, Run

**Frameworks:** Terraform

### Description

This policy identifies Alibaba Cloud accounts that do not have an uppercase character in the password policy. As a security best practice, configure a strong password policy for secure access to the Alibaba Cloud console.

### Fix - Buildtime


*Terraform* 

* *Resource:* alicloud_ram_account_password_policy
* *Arguments:* require_uppercase_characters

To mitigate this issue, ensure the `require_uppercase_characters` attribute in the `alicloud_ram_account_password_policy` resource is set to `true`.

Example:

[source,go]
----
resource "alicloud_ram_account_password_policy" "example" {
  ...
+  require_uppercase_characters = true
}
----


---

## Alibaba Cloud RAM password policy does not have a minimum of 14 characters

**Prisma Cloud Policy ID:** cf20eb0b-ce41-486f-a179-8d2a3cb0378d

**Checkov ID:** CKV_ALI_13

**Severity:** INFO

**Subtype:** Build, Run

**Frameworks:** Terraform

### Description

This policy identifies Alibaba Cloud accounts that do not have a minimum of 14 characters in the password policy. As a security best practice, configure a strong password policy for secure access to the Alibaba Cloud console.

### Fix - Buildtime


*Terraform* 

* *Resource:* alicloud_ram_account_password_policy
* *Arguments:* minimum_password_length

To mitigate this issue, ensure the `minimum_password_length` attribute in the `alicloud_ram_account_password_policy` resource is set to 14 or higher.

Example:

[source,go]
----
resource "alicloud_ram_account_password_policy" "example" {
  ...
+  minimum_password_length      = 15
}
----


---

## Alibaba Cloud RDS instance has log_disconnections disabled

**Prisma Cloud Policy ID:** 70df95e5-51d6-4a46-9966-a0ea302ab91c

**Checkov ID:** CKV_ALI_36

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform

### Description

This policy ensures that the `log_disconnections` parameter is enabled for Alibaba Cloud RDS instances. Enabling this parameter helps log disconnection events, which can be useful for monitoring, troubleshooting, and auditing purposes. Capturing these logs provides insights into connection behaviors and can help detect anomalies or potential issues with database connections.

Disabling this parameter may result in a lack of visibility into disconnection events, potentially hindering diagnostic and monitoring efforts.

### Fix - Buildtime


*Terraform* 

* *Resource:* alicloud_rds_instance
* *Arguments:* log_disconnections

To mitigate this issue, ensure the `log_disconnections` parameter is set to `on` in the RDS instance configuration.

Example:

[source,go]
----
resource "alicloud_rds_instance" "example" {
  ...
  parameter {
+    name  = "log_disconnections"
+    value = "on"
  }
}
----


---

## Alibaba Cloud KMS Key is disabled

**Prisma Cloud Policy ID:** 9b1cdf52-7013-4642-9c48-4427b8247fa0

**Checkov ID:** CKV_ALI_28

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform

### Description

This policy ensures that Alibaba Cloud KMS (Key Management Service) keys are enabled. Enabling KMS keys ensures they are active and can be used for cryptographic operations such as data encryption and decryption. Disabled keys cannot perform these operations, which may cause disruptions in applications relying on the keys.

Keeping KMS keys enabled ensures they remain operational and available for secure data handling processes.

### Fix - Buildtime


*Terraform* 

* *Resource:* alicloud_kms_key
* *Arguments:* status

To mitigate this issue, ensure the `status` attribute in the `alicloud_kms_key` resource is set to `Enabled`.

Example:

[source,go]
----
resource "alicloud_kms_key" "example" {
  ...
+  status = "Enabled"
}
----


---

## Alibaba Cloud RDS instance does not have log_duration enabled

**Prisma Cloud Policy ID:** 67278e79-50a7-43d0-96e9-2229fb1a72e4

**Checkov ID:** CKV_ALI_35

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform

### Description

This policy ensures that the `log_duration` parameter is enabled for Alibaba Cloud RDS instances. Enabling this parameter helps log the duration of each completed statement, providing valuable insights into query performance and execution time. This data is critical for monitoring database performance and identifying slow queries.

Failing to enable this parameter can limit visibility into query execution metrics, making it difficult to diagnose performance issues and optimize database operations.

### Fix - Buildtime

*Terraform*

* *Resource:* alicloud_rds_instance
* *Arguments:* log_duration

To mitigate this issue, ensure the `log_duration` parameter is set to `on` in the RDS instance configuration.

Example:

[source,go]
----
resource "alicloud_rds_instance" "example" {
  ...

  parameter {
+    name  = "log_duration"
+    value = "on"
  }
}
----


---

## Alibaba Cloud RDS instance is not set to perform auto upgrades for minor versions

**Prisma Cloud Policy ID:** e44b0978-888c-4f5b-b1e8-15808b5a0e31

**Checkov ID:** CKV_ALI_30

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform

### Description

Auto upgrades for minor versions help ensure that your RDS instance is running the latest version, which can include security updates and patches.
By enabling auto upgrades, you can help protect your RDS instance and the data it contains from vulnerabilities and threats.

### Fix - Buildtime


* *Resource:* alicloud_db_instance
* *Arguments:* auto_upgrade_minor_version

To mitigate this issue, ensure the `auto_upgrade_minor_version` attribute is set to `Auto` in the `alicloud_db_instance` resource.

Example:

[source,go]
----
resource "alicloud_db_instance" "example" {
  ...
+  auto_upgrade_minor_version  = "Auto"
}
----

---

## Alibaba Cloud RDS Instance SQL Collector Retention Period is less than 180

**Prisma Cloud Policy ID:** 466bb5f2-164f-40be-a59d-33c71d435be8

**Checkov ID:** CKV_ALI_25

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform

### Description

This policy ensures that Alibaba Cloud RDS (Relational Database Service) instances have the SQL collector enabled and its retention period set to 180 days or more. Enabling the SQL collector and setting an adequate retention period helps in tracking and analyzing the SQL queries made to the database, which can be useful for performance tuning, troubleshooting, and security analysis.

Failing to enable the SQL collector or setting a short retention period may result in insufficient data for analysis, making it difficult to identify performance issues or security threats.

### Fix - Buildtime


*Terraform* 

* *Resource:* alicloud_db_instance
* *Arguments:* sql_collector_status, sql_collector_config_value

To mitigate this issue, ensure that the `sql_collector_status` attribute is set to `Enabled`, and the `sql_collector_config_value` attribute is set to `180` or more in the `alicloud_db_instance` resource.

Example:

[source,go]
----
resource "alicloud_db_instance" "example" {
  ...

+  sql_collector_status       = "Enabled"
+  sql_collector_config_value = 180
}
----


---

## Alibaba Cloud RDS instance does not use SSL

**Prisma Cloud Policy ID:** 20f83821-cc13-405f-a437-5926c6ef9919

**Checkov ID:** CKV_ALI_20

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform

### Description

This policy ensures that RDS instances in Alibaba Cloud use SSL to protect data in transit. Using SSL for database connections helps to encrypt data and prevent unauthorized interception or tampering of data.

Failing to enable SSL for RDS instances can result in sensitive data being transmitted in plaintext, making it vulnerable to interception and attacks.

### Fix - Buildtime


*Terraform* 

* *Resource:* alicloud_db_instance
* *Attribute:* ssl_action

To mitigate this issue, ensure that the `ssl_action` attribute in the `alicloud_db_instance` resource is set to "Open" or "Update".

Example:

[source,go]
----
resource "alicloud_db_instance" "example" {
  ...
+  ssl_action = "Open"
}
----


---

## Alibaba Cloud RDS log audit is disabled

**Prisma Cloud Policy ID:** 235041fc-facf-4048-97f6-df074bd99e22

**Checkov ID:** CKV_ALI_38

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform

### Description

This policy ensures that log auditing is enabled for Alibaba Cloud RDS instances. Enabling log audit provides detailed records of database activities, including user actions, queries, and system events. These logs are essential for detecting anomalies, investigating incidents, and maintaining compliance with regulatory and organizational requirements.

Failing to enable log auditing can lead to a lack of visibility into database activity, increasing the risk of undetected malicious actions or compliance violations.

### Fix - Buildtime

*Terraform*

* *Resource:* alicloud_log_audit
* *Arguments:* variable_map.rds_enabled

To mitigate this issue, ensure the `rds_enabled` attribute in the `alicloud_log_audit` resource is set to True.

Example:

[source,go]
----
resource "alicloud_log_audit" "example" {
  ...
  variable_map = [
    {
+      rds_enabled = true
    }
  ]
}
----


---

## Alibaba Cloud Transparent Data Encryption is disabled on instance

**Prisma Cloud Policy ID:** 68c3dec0-01bc-4231-9a42-19dfbd172dcb

**Checkov ID:** CKV_ALI_22

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform

### Description

This policy ensures that Transparent Data Encryption (TDE) is enabled on Alibaba Cloud RDS (Relational Database Service) instances. TDE helps protect data at rest by encrypting the storage of an entire database. It ensures that data is secured, meeting compliance requirements for protecting sensitive data.

Failing to enable Transparent Data Encryption can result in data breaches if unauthorized users gain access to the underlying storage of the database.

### Fix - Buildtime


*Terraform* 

* *Resource:* alicloud_db_instance
* *Attribute:* tde_status

To mitigate this issue, ensure that the `tde_status` attribute is set to `Enabled` for the `alicloud_db_instance` resource. Confirm that the `engine` is either `MySQL` or `SQLServer` and that the `engine_version` is supported.

Example:

[source,go]
----
resource "alicloud_db_instance" "example" {
  ...

  engine          = "MySQL"
  engine_version  = "8.0"
+  tde_status      = "Enabled"
}
----


---

## Alibaba RDS instance has log_connections disabled

**Prisma Cloud Policy ID:** 5629f0fd-2e48-4fff-93e8-893c8b674613

**Checkov ID:** CKV_ALI_37

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform

### Description

This policy ensures that the `log_connections` parameter is enabled for Alibaba Cloud RDS instances. Enabling this parameter logs connection attempts to the database, providing valuable information for monitoring, troubleshooting, and auditing. These logs can help detect unauthorized access attempts, investigate connection issues, and ensure better database management.

Failing to enable this parameter reduces visibility into connection activity, which may hinder security monitoring and operational diagnostics.

### Fix - Buildtime

* *Resource:* alicloud_rds_instance
* *Arguments:* log_connections

To mitigate this issue, ensure the `log_connections` parameter is set to `on` in the RDS instance configuration.

Example:

[source,go]
----
resource "alicloud_rds_instance" "example" {
  ...
  parameter {
+    name  = "log_connections"
+    value = "on"
  }
}
----


---

## Alibaba Cloud Security group allow internet traffic to SSH port (22)

**Prisma Cloud Policy ID:** 2b857e15-2f76-4d8b-bff9-39f92b8569e1

**Checkov ID:** CKV_ALI_2

**Severity:** INFO

**Subtype:** Build, Run

**Frameworks:** Terraform

### Description

This policy identifies Security groups that allow inbound traffic on SSH port (22) from the public internet. As a best practice, restrict security groups to only allow permitted traffic and limit brute force attacks on your network.

### Fix - Buildtime


*Terraform* 

* *Resource:* alicloud_security_group_rule
* *Attribute:* cidr_ip

To mitigate this issue, ensure that the `cidr_ip` attribute in the `alicloud_security_group_rule` resource does not include `0.0.0.0/0` for ingress on port 22.

Example:

[source,go]
----
resource "alicloud_security_group_rule" "example" {
  ...
  type = "ingress"
  ip_protocol = "tcp"
  port_range = "22/22"
-  cidr_ip = "0.0.0.0/0"
+  cidr_ip = "192.168.1.0/24"
}
----


---

## Alibaba Cloud Security group allow internet traffic to RDP port (3389)

**Prisma Cloud Policy ID:** 6c534f38-cc2c-4ebb-86a5-2e5d3114d376

**Checkov ID:** CKV_ALI_3

**Severity:** INFO

**Subtype:** Build, Run

**Frameworks:** Terraform

### Description

This policy identifies Security groups that allow inbound traffic on RDP port (3389) from the public internet. As a best practice, restrict security groups to only allow permitted traffic and limit brute force attacks on your network.

### Fix - Buildtime


*Terraform* 

* *Resource:* alicloud_security_group_rule
* *Attribute:* cidr_ip

To mitigate this issue, ensure that the `cidr_ip` attribute in the `alicloud_security_group_rule` resource does not include `0.0.0.0/0` for ingress on port 3389.

Example:

[source,go]
----
resource "alicloud_security_group_rule" "example" {
  ...
  type = "ingress"
  ip_protocol = "tcp"
  port_range = "3389/3389"
-  cidr_ip = "0.0.0.0/0"
+  cidr_ip = "192.168.1.0/24"
}
----


