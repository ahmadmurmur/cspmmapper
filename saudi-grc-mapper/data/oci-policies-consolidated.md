# Oci Policies - Prisma Cloud Reference

This document consolidates 38 security policies.

---

## Policy Summary

| Policy Name | Checkov ID | Severity |
|-------------|------------|----------|
| OCI tenancy administrator users are associated with API keys |  | MEDIUM |
| OCI Network Security Group allows all traffic on RDP port (3... |  | INFO |
| OCI Kubernetes Engine Cluster endpoint is not configured wit... |  | INFO |
| OCI File Storage File System access is not restricted to roo... |  | MEDIUM |
| OCI Kubernetes Engine Cluster boot volume is not configured ... |  | LOW |
| OCI Kubernetes Engine Cluster pod security policy not enforc... |  | LOW |
| OCI Network Security Groups (NSG) has stateful security rule... | CKV_OCI_21 | MEDIUM |
| OCI Data Catalog configured with overly permissive network a... | CKV_OCI_23 | HIGH |
| OCI private keys are hard coded in the provider | CKV_OCI_1 | LOW |
| OCI Compute Policies | CKV_OCI_5 |  |
| GCP VPC Network subnets have Private Google access disabled | CKV_GCP_76 | LOW |
| OCI Block Storage Block Volume does not have backup enabled | CKV_OCI_2 | LOW |
| OCI Compute Instance boot volume has in-transit data encrypt... | CKV_OCI_4 | LOW |
| OCI Compute Instance has Legacy MetaData service endpoint en... | CKV_OCI_5 | MEDIUM |
| OCI Compute Instance has monitoring disabled | CKV_OCI_6 | INFO |
| OCI File Storage File Systems are not encrypted with a Custo... | CKV_OCI_15 | INFO |
| OCI Object Storage bucket does not emit object events | CKV_OCI_7 | LOW |
| OCI Object Storage Bucket has object Versioning disabled | CKV_OCI_8 | LOW |
| OCI Object Storage Bucket is not encrypted with a Customer M... | CKV_OCI_9 | INFO |
| OCI Object Storage bucket is publicly accessible | CKV_OCI_10 | HIGH |
| OCI Network Security Groups (NSG) has stateful security rule... | CKV_OCI_21 | MEDIUM |
| OCI security group allows unrestricted ingress access to por... | CKV_OCI_22 | INFO |
| OCI Security List allows all traffic on SSH port (22) | CKV_OCI_19 | INFO |
| OCI security lists allows unrestricted ingress access to por... | CKV_OCI_20 | INFO |
| OCI VCN has no inbound security list | CKV_OCI_16 | INFO |
| OCI VCN Security list has stateful security rules | CKV_OCI_17 | MEDIUM |
| OCI General Policies |  |  |
| OCI IAM Policies | CKV_OCI_11 |  |
| OCI Logging Policies | CKV_OCI_6 |  |
| OCI Networking Policies | CKV_OCI_23 |  |
| OCI Block Storage Block Volumes are not encrypted with a Cus... | CKV_OCI_3 | INFO |
| OCI IAM password policy for local (non-federated) users does... | CKV_OCI_18 | MEDIUM |
| OCI IAM password policy for local (non-federated) users does... | CKV_OCI_11 | MEDIUM |
| OCI IAM password policy for local (non-federated) users does... | CKV_OCI_12 | MEDIUM |
| OCI IAM password policy for local (non-federated) users does... | CKV_OCI_13 | MEDIUM |
| OCI IAM password policy for local (non-federated) users does... | CKV_OCI_14 | MEDIUM |
| OCI Secrets Policies | CKV_OCI_1 |  |
| OCI Storage Policies | CKV_OCI_10 |  |

---

## Detailed Policy Descriptions

---

## OCI tenancy administrator users are associated with API keys

**Prisma Cloud Policy ID:** 6db9b686-4d34-4bb4-8821-6f9dd7837f0b

**Checkov ID:** 

**Severity:** MEDIUM

**Subtype:** Run,Build

**Frameworks:** Terraform,TerraformPlan

### Description

This policy is checking to ensure that administrator users are not associated with API keys. This is important because, if an administrator's API key is compromised, it can give the attacker extensive privileges that can potentially lead to critical consequences. Access via API keys should be given to services and applications, not to users, in order to maintain proper access control and minimize risk.

### Fix - Buildtime

*Terraform*

* *Resource:* oci_identity_group, oci_identity_user

To fix this issue, do not associate API keys with administrator users. Instead, use instance principals or dynamic groups. Also, keep a regular rotation of API keys and deprecate old ones to maintain better security.

[source,go]
----
resource "oci_identity_user" "user1" {
    #Required
    compartment_id = "var.tenancy_ocid"
    description = "var.user_description"
    name = "user1"

    #Optional
    defined_tags = {"Operations.CostCenter"= "42"}
    email = "var.user_email"
    freeform_tags = {"Department"= "Finance"}
}

- resource "oci_identity_api_key" "user1_api_key" {
-     #Required
-     key_value = "var.api_key_key_value"
-     user_id = oci_identity_user.user1.id
- }

resource "oci_identity_user_group_membership" "user1_in_admin_group" {
    #Required
    group_id = oci_identity_group.admin_group.id
    user_id = oci_identity_user.user1.id
}
----




---

## OCI Network Security Group allows all traffic on RDP port (3389)

**Prisma Cloud Policy ID:** 7895af22-b552-4189-b151-0cc4626e2c1a

**Checkov ID:** 

**Severity:** INFO

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

This policy is checking to make sure that Network Security Group (NSG) does not allow unrestricted traffic on the Remote Desktop Protocol (RDP) port, which is 3389. Allowing unrestricted RDP traffic could leave the network open to potential brute force attacks, where attackers attempt to gain unauthorized access by trying different combinations of usernames and passwords. Additionally, if security vulnerabilities are discovered in RDP, the network could become an easy target for attackers. Therefore, it is a bad practice to allow all traffic on the RDP port due to these security risks.

### Fix - Buildtime

*Terraform*

* *Resource:* oci_core_network_security_group_security_rule
* *Arguments:* TBD

Source should either not be 0.0.0.0/0 or the destination port should not include 3389.

[source,hcl]
----
resource "oci_core_network_security_group_security_rule" "pass_1" {
  network_security_group_id = oci_core_network_security_group.fail_network_security_group.id
  protocol                  = "1"
  direction                 = "INGRESS"
+ source                    = "192.168.12.0/0"
  stateless                 = true

  tcp_options {
    destination_port_range {
      min = 3389
      max = 3391
    }

    source_port_range {
      min = 100
      max = 100
    }
  }
}
----



---

## OCI Kubernetes Engine Cluster endpoint is not configured with Network Security Groups

**Prisma Cloud Policy ID:** b40cbb3f-794e-4031-9d97-3902e4ae0a46

**Checkov ID:** 

**Severity:** INFO

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

This policy is checking to ensure that a Kubernetes engine cluster is configured with Network Security Group(s), or NSG(s). Failure to do so can greatly increase the security risk. NSGs offer an additional layer of security, acting as a firewall at the subnet level, controlling ingress and egress by defining rules based on the source and destination IP addresses, ports, and protocols. Without an NSG, a Kubernetes cluster could be more vulnerable to network attacks.

### Fix - Buildtime

*Terraform*

* *Resource:* oci_containerengine_cluster
* *Arguments:* endpoint_config.nsg_ids

To address this issue, you should associate a Network Security Group (NSG) with the cluster's subnet. An NSG contains a list of access control lists (ACLs) that allow or deny traffic to subnets or network interfaces. 

[source,hcl]
----
resource "oci_containerengine_cluster" "pass" {

  endpoint_config {
    nsg_ids = [
+      "ocid1.networksecuritygroup.oc1..pud_cki_1",
+      "ocid2.networksecuritygroup.oc1..pud_cki_2",
    ]
  }
}
----



---

## OCI File Storage File System access is not restricted to root users

**Prisma Cloud Policy ID:** 457bb40e-ba24-468e-bdbd-f47677971761

**Checkov ID:** 

**Severity:** MEDIUM

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

This policy is checking to ensure that access to the File Storage File System is restricted to root users only. Granting unrestricted access or non-root user access to a File Storage File System can lead to threats like unauthorized access, data leakage, and potential modifications to critical files, which in turn can disrupt system processes and compromise data integrity and security.

### Fix - Buildtime

*Terraform*

* *Resource:* oci_file_storage_export
* *Arguments:* export_options.identity_squash

To fix this policy, you need to set the `identity_squash` attribute to `ROOT` in the "oci_file_storage_export" resource. 

[source,hcl]
----
resource "oci_file_storage_export" "fail_1" {
  export_set_id  = oci_file_storage_export_set.fss_pud_export_set.id
  file_system_id = oci_file_storage_file_system.fss_pud_file_system.id
  path           = var.export_path_fss_pud

  export_options {
    source                         = var.pud_subnet_cidr_block
    access                         = "READ_WRITE"
    identity_squash                = "ROOT"
    require_privileged_source_port = true
  }
  export_options {
    source                         = var.pud_web_subnet_cidr_block
    access                         = "READ_WRITE"
    identity_squash                = "NONE"
    require_privileged_source_port = true
  }
}
----



---

## OCI Kubernetes Engine Cluster boot volume is not configured with in-transit data encryption

**Prisma Cloud Policy ID:** f5c3b3c2-0993-4915-9d8e-9117423bd271

**Checkov ID:** 

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

This policy is assessing whether the Kubernetes Engine Cluster boot volume is set up with in-transit data encryption. The reason why failing to implement this can be harmful is because unencrypted data can be easily intercepted during transit, potentially leading to a confidentiality breach. Enabling in-transit data encryption ensures that the data being transferred cannot be understood if intercepted, and hence, prevents unauthorized access to sensitive information.

### Fix - Buildtime

*Terraform*

* *Resource:* oci_containerengine_node_pool
* *Arguments:* node_config_details.is_pv_encryption_in_transit_enabled

To fix the issue, you should enable in-transit data encryption for the boot volume of the Kubernetes Engine Cluster. You can do this by setting the "is_pv_encryption_in_transit_enabled" attribute to "TRUE" in your resource block. 

[source,hcl]
----
resource "oci_containerengine_node_pool" "example" {
  ...
  node_config_details {
-    is_pv_encryption_in_transit_enabled = false
  }
}
----



---

## OCI Kubernetes Engine Cluster pod security policy not enforced

**Prisma Cloud Policy ID:** 735977ee-e9f0-4d0b-a52a-2c326b73649e

**Checkov ID:** 

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

This policy is checking to ensure that the pod security policy is enforced for Kubernetes Engine Clusters. A pod security policy is a cluster-level resource that controls the security-sensitive aspects of the pod specification. This policy checks if this safety protocol is in place.

If this policy is not enforced, it may leave the Kubernetes Engine Clusters vulnerable to security issues. The absence of this policy may allow the creation and modification of pods that may affect the stability and integrity of the overall cluster. Therefore, not having a Kubernetes Engine Cluster pod security policy enforced is recognized as a bad practice due to its potential risks to security and stability.

### Fix - Buildtime

*Terraform*

* *Resource:* oci_containerengine_cluster
* *Arguments:* options.admission_controller_options.is_pod_security_policy_enabled

This Checkov policy indicates that the Kubernetes Engine Cluster pod security policy is not enforced. 

To fix this issue, you need to enable PodSecurityPolicy in your Kubernetes Engine. A Kubernetes Pod Security Policy is a cluster-level resource that controls security sensitive aspects of the pod specification.

[source,go]
----
resource "oci_containerengine_cluster" "pass" {

  options {
    admission_controller_options {
+      is_pod_security_policy_enabled = "True"
    }
    persistent_volume_config {
      freeform_tags = {
        "ClusName" = pud_cluster
      }
    }
  }
  vcn_id = oci_core_vcn.pud_oci_core_vcn.id
}
----

In the secure code above, "is_pods_security_enabled" is set to true, meaning that the Pod Security Policy is being enforced. This will ensure that any pod that violates the policy will not be created. This enhances the security of your cluster by ensuring that only secure pods are allowed to be run.



---

## OCI Network Security Groups (NSG) has stateful security rules

**Prisma Cloud Policy ID:** 326857e9-ce14-4509-afbb-5125e5235c12

**Checkov ID:** CKV_OCI_21

**Severity:** MEDIUM

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

This policy identifies the OCI Network Security Groups (NSG) security rules that have stateful ingress rules configured. It is recommended that Network Security Groups (NSG) security rules are configured with stateless ingress rules to slow the impact of a denial-of-service (DoS) attack.

### Fix - Buildtime

*Terraform*

To fix this issue, you should avoid setting the "stateless" attribute for ingress security rules to false.

[source,go]
----
resource "oci_core_network_security_group_security_rule" "example" {
  ...
  direction                 = "INGRESS"
-  stateless                 = false
+  stateless                 = true
}
----

The above code is secure because it sets the ingress security rule to stateless which is more secure.


---

## OCI Data Catalog configured with overly permissive network access

**Prisma Cloud Policy ID:** 7e453ac3-32b3-4862-b720-8ca5d616b5a5

**Checkov ID:** CKV_OCI_23

**Severity:** HIGH

**Subtype:** Run,Build

**Frameworks:** Terraform,TerraformPlan

### Description

This rule identifies Data Catalogs configured with overly permissive network access.

The OCI Data Catalog service provides a centralized repository to manage and govern data assets, including their metadata. When network access settings are too permissive, it can expose sensitive metadata to unauthorized users or malicious actors, potentially leading to data breaches and compliance issues.

As a best practice, it is recommended to configure the Data catalog with private endpoints; so that the Data catalog is accessible only to restricted entities.

### Fix - Buildtime

*Terraform*

Ensure that your OCI Data Catalog is configured with a private endpoint to restrict network access. This will help prevent overly permissive access to the data catalog service. 

In this example, you should configure a private endpoint for the `oci_data_catalog` resource using Terraform.

[source,go]
----
resource "oci_datacatalog_catalog" "example" {
  ...
+  attached_catalog_private_endpoints = [oci_datacatalog_catalog_private_endpoint.example_private_endpoint.id]
}
----


---

## OCI private keys are hard coded in the provider

**Prisma Cloud Policy ID:** c2518002-c26a-4bc3-b4dd-df2675cd320b

**Checkov ID:** CKV_OCI_1

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

When accessing OCI programmatically, users can use a password protected certificate.
Including that password in your files that are checked into a repository leaves you exposed to account hijacking.
We recommend using a secrets store or security tokens for secure access.

### Fix - Buildtime


*Terraform* 




[source,go]
----
provider "oci" {
-  private_key_password = "secretPassword"  
}
----



---

## OCI Compute Policies

**Prisma Cloud Policy ID:** 

**Checkov ID:** CKV_OCI_5

**Severity:** 

**Subtype:** 

**Frameworks:** 

### Description



---

## GCP VPC Network subnets have Private Google access disabled

**Prisma Cloud Policy ID:** ec842076-78f1-4c9c-86dc-e1c0e00f6150

**Checkov ID:** CKV_GCP_76

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform

### Description

Enabling Private Google Access for IPv6 can help improve the security of your Google Cloud Platform (GCP) resources by allowing them to access Google APIs and services over IPv6 networks, rather than over the public internet.
This can help reduce the risk of your traffic being intercepted or tampered with, as it is routed through Google's private network.
Additionally, Private Google Access can help improve the performance and reliability of your GCP resources by reducing network latency and eliminating the need to route traffic through third-party networks.

### Fix - Buildtime


*Terraform* 




[source,go]
----
resource "google_compute_subnetwork" "pass_bidi" {
  name             = "log-test-subnetwork"
  ip_cidr_range    = "10.2.0.0/16"
  stack_type       = "IPV4_IPV6"
  ipv6_access_type = "EXTERNAL"
  region           = "us-central1"
  network          = google_compute_network.custom-test.id
  # purpose="INTERNAL_HTTPS_LOAD_BALANCER" if set ignored
  # log_config {
  #   metadata="EXCLUDE_ALL_METADATA"
  # }
  private_ip_google_access   = true
  private_ipv6_google_access = "ENABLE_BIDIRECTIONAL_ACCESS_TO_GOOGLE"
}
----



---

## OCI Block Storage Block Volume does not have backup enabled

**Prisma Cloud Policy ID:** 142959c0-6cd5-4d66-8bf5-54246de46e28

**Checkov ID:** CKV_OCI_2

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

This policy identifies the OCI Block Storage Volumes that are do not have backup enabled.
It is recommended to have block volume backup policies on each block volume that the block volume can be restored during data loss events.

////

### Fix - Runtime


* OCI Console* 



. Login to the OCI Console

. Type the resource reported in the alert into the Search box at the top of the Console.

. Click the resource reported in the alert from the Resources submenu

. Click on Edit button

. Select the Backup Policy from the Backup Policies section as appropriate

. Click Save Changes
////

### Fix - Buildtime


*Terraform* 


* *Resource:* oci_core_volum
* *Arguments:* backup_policy_id


[source,go]
----
resource "oci_core_volume" "example" {
  ...
+  backup_policy_id    = data.oci_core_volume_backup_policies.test_volume_backup_policies
....
}
----



---

## OCI Compute Instance boot volume has in-transit data encryption is disabled

**Prisma Cloud Policy ID:** 85e6e5a1-79e8-40ce-8d38-274b05168666

**Checkov ID:** CKV_OCI_4

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

This policy identifies the OCI Compute Instances that are configured with disabled in-transit data encryption boot or block volumes.
It is recommended that Compute Instance boot or block volumes should be configured with in-transit data encryption to minimize risk for sensitive data being leaked.

////

### Fix - Runtime


* OCI Console* 



. Login to the OCI Console

. Type the resource reported in the alert into the Search box at the top of the Console.

. Click the resource reported in the alert from the Resources submenu

. Click Edit

. Click on Show Advanced Options

. Select USE IN-TRANSIT ENCRYPTION

. Click Save Changes Note : To update the instance properties, the instance must be rebooted.
////

### Fix - Buildtime


*Terraform* 


* *Resource:* oci_core_instance
* *Arguments:* is_pv_encryption_in_transit_enabled


[source,go]
----
resource "oci_core_instance" "pass" {
...
 
  }
  ipxe_script                         = var.instance_ipxe_script
  is_pv_encryption_in_transit_enabled = var.instance_is_pv_encryption_in_transit_enabled

  launch_options {
    boot_volume_type                    = var.instance_launch_options_boot_volume_type
    firmware                            = var.instance_launch_options_firmware
    is_consistent_volume_naming_enabled = var.instance_launch_options_is_consistent_volume_naming_enabled
    is_pv_encryption_in_transit_enabled = true
    network_type                        = var.instance_launch_options_network_type
    remote_data_volume_type             = var.instance_launch_options_remote_data_volume_type
  }
...
}
----



---

## OCI Compute Instance has Legacy MetaData service endpoint enabled

**Prisma Cloud Policy ID:** a38a8110-054c-4a3b-af99-5e452e564e54

**Checkov ID:** CKV_OCI_5

**Severity:** MEDIUM

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

This policy identifies the OCI Compute Instances that are configured with Legacy MetaData service (IMDSv1) endpoints enabled.
It is recommended that Compute Instances should be configured with legacy v1 endpoints (Instance Metadata Service v1) being disabled, and use Instance Metadata Service v2 instead following security best practices.

////

### Fix - Runtime


* OCI Console* 



. Login to the OCI Console

. Type the resource reported in the alert into the Search box at the top of the Console.

. Click the resource reported in the alert from the Resources submenu

. In the Instance Details section, next to Instance Metadata Service, click Edit.

. For the Allowed IMDS version, select the Version 2 only option.

. Click Save Changes.
+
Note :  If you disable IMDSv1 on an instance that does not support IMDSv2, you might not be able to connect to the instance when you launch it.
+
To re enable IMDSv1: using the Console, on the Instance Details page, next to Instance Metadata Service, click Edit.
+
Select the Version 1 and version 2 option, save your changes, and then restart the instance.
+
Using the API, use the UpdateInstance operation.
+
FMI : https://docs.cloud.oracle.com/en-us/iaas/Content/Compute/Tasks/gettingmetadata.htm#upgrading-v2
////

### Fix - Buildtime


*Terraform* 


* *Resource:* oci_core_instance
* *Arguments:* instance_options.are_legacy_imds_endpoints_disabled


[source,go]
----
resource "oci_core_instance" "pass" {
...
  instance_options {
    are_legacy_imds_endpoints_disabled = true
  }
...
}
----


---

## OCI Compute Instance has monitoring disabled

**Prisma Cloud Policy ID:** 6750266c-3d25-408e-b6a1-18a181f12047

**Checkov ID:** CKV_OCI_6

**Severity:** INFO

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

This policy identifies the OCI Compute Instances that are configured with Monitoring disabled.
It is recommended that Compute Instances should be configured with monitoring is enabled following security best practices.

////

### Fix - Runtime


* OCI Console* 



. Login to the OCI Console

. Type the resource reported in the alert into the Search box at the top of the Console.

. Click the resource reported in the alert from the Resources submenu

. Under Resources, click Metrics.

. Click Enable monitoring.
+
(If monitoring is not enabled (and the instance uses a supported image), then a button is available to enable monitoring.)
+
FMI : https://docs.cloud.oracle.com/en-us/iaas/Content/Compute/Tasks/enablingmonitoring.htm#ExistingEnabling
////

### Fix - Buildtime


*Terraform* 


* *Resource:* oci_core_instance
* *Arguments:* agent_config.is_monitoring_disabled


[source,go]
----
resource "oci_core_instance" "pass" {
  ...
  agent_config {
    ...
    is_monitoring_disabled   = false
   ....
}
----



---

## OCI File Storage File Systems are not encrypted with a Customer Managed Key (CMK)

**Prisma Cloud Policy ID:** cbc96be0-96a1-4586-8a3d-5dc5a8d74c22

**Checkov ID:** CKV_OCI_15

**Severity:** INFO

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

This policy identifies the OCI File Storage File Systems that are not encrypted with a Customer Managed Key (CMK).
It is recommended that File Storage File Systems should be encrypted with a Customer Managed Key (CMK), using  Customer Managed Key (CMK), provides an additional level of security on your data by allowing you to manage your own encryption key lifecycle management for the File System

////

### Fix - Runtime


* OCI Console* 



. Login to the OCI Console

. Type the resource reported in the alert into the Search box at the top of the Console.

. Click the resource reported in the alert from the Resources submenu

. Click Assign next to Encryption Key: Oracle managed key.

. Select a Vault from the appropriate compartment

. Select a Master Encryption Key

. Click Assign
////

### Fix - Buildtime


*Terraform* 


* *Resource:* oci_file_storage_file_system
* *Arguments:* kms_key_id


[source,go]
----
resource "oci_file_storage_file_system" "pass" {
  ...
  kms_key_id         = oci_kms_key.test_key.id
  ...
}
----



---

## OCI Object Storage bucket does not emit object events

**Prisma Cloud Policy ID:** 14a55666-d997-4a62-8f98-fed0efec0977

**Checkov ID:** CKV_OCI_7

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

This policy identifies the OCI Object Storage buckets that are disabled with object events emission.
Monitoring and alerting on object events of bucket objects will help in identifying changes bucket objects.
It is recommended that buckets should be enabled to emit object events.

////

### Fix - Runtime


* OCI Console* 



. Login to the OCI Console

. Type the resource reported in the alert into the Search box at the top of the Console.

. Click the resource reported in the alert from the Resources submenu

. Next to Emit Object Events, click Edit.

. In the dialog box, select  EMIT OBJECT EVENTS (to enable).

. Click Save Changes.
////

### Fix - Buildtime


*Terraform* 


* *Resource:* oci_objectstorage_bucket
* *Arguments:* agent_config.is_monitoring_disabled


[source,go]
----
resource "oci_objectstorage_bucket" "pass" {
  ...
  object_events_enabled = true
...
}
----



---

## OCI Object Storage Bucket has object Versioning disabled

**Prisma Cloud Policy ID:** 24260955-1b50-410a-b24f-48598b5e041d

**Checkov ID:** CKV_OCI_8

**Severity:** LOW

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

This policy identifies the OCI Object Storage buckets that are not configured with a Object Versioning.
It is recommended that Object Storage buckets should be configured with Object Versioning to minimize data loss because of inadvertent deletes by an authorized user or malicious deletes.

////

### Fix - Runtime


* OCI Console* 



. Login to the OCI Console

. Type the resource reported in the alert into the Search box at the top of the Console.

. Click the resource reported in the alert from the Resources submenu

. Next to Object Versioning, click Edit.

. In the dialog box, Clink Enable Versioing (to enable).
////

### Fix - Buildtime


*Terraform* 


* *Resource:* oci_objectstorage_bucket
* *Arguments:* versioning


[source,go]
----
resource "oci_objectstorage_bucket" "pass" {
  ...

  versioning = "Enabled"
}
----



---

## OCI Object Storage Bucket is not encrypted with a Customer Managed Key (CMK)

**Prisma Cloud Policy ID:** b28c3bfd-87bc-4a55-8b59-cd42b02028e6

**Checkov ID:** CKV_OCI_9

**Severity:** INFO

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

This policy identifies the OCI Object Storage buckets that are not encrypted with a Customer Managed Key (CMK).
It is recommended that Object Storage buckets should be encrypted with a Customer Managed Key (CMK), using  Customer Managed Key (CMK), provides an additional level of security on your data by allowing you to manage your own encryption key lifecycle management for the bucket.

////

### Fix - Runtime


* OCI Console* 



. Login to the OCI Console

. Type the resource reported in the alert into the Search box at the top of the Console.

. Click the resource reported in the alert from the Resources submenu

. Click Assign next to Encryption Key: Oracle managed key.

. Select a Vault from the appropriate compartment

. Select a Master Encryption Key

. Click Assign
////

### Fix - Buildtime


*Terraform* 


* *Resource:* oci_objectstorage_bucket
* *Arguments:* kms_key_id


[source,go]
----
resource "oci_objectstorage_bucket" "pass" {
  ...
  kms_key_id            = var.oci_kms_key.id
  ...
}
----



---

## OCI Object Storage bucket is publicly accessible

**Prisma Cloud Policy ID:** 9270d89e-b1ef-4949-8190-449ee1c99a0d

**Checkov ID:** CKV_OCI_10

**Severity:** HIGH

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

This policy identifies the OCI Object Storage buckets that are publicly accessible.
Monitoring and alerting on publicly accessible buckets will help in identifying changes to the security posture and thus reduces risk for sensitive data being leaked.
It is recommended that no bucket be publicly accessible.

////

### Fix - Runtime


* OCI Console* 



. Login to the OCI Console

. Type the resource reported in the alert into the Search box at the top of the Console.

. Click the resource reported in the alert from the Resources submenu

. Click on the Edit Visibility

. Select Visibility as Private

. Click Save Changes
////

### Fix - Buildtime


*Terraform* 


* *Resource:* oci_objectstorage_bucket
* *Arguments:* access_type


[source,go]
----
resource "oci_objectstorage_bucket" "pass2" {
...
  access_type           = "NoPublicAccess"
...
}
----



---

## OCI Network Security Groups (NSG) has stateful security rules

**Prisma Cloud Policy ID:** 326857e9-ce14-4509-afbb-5125e5235c12

**Checkov ID:** CKV_OCI_21

**Severity:** MEDIUM

**Subtype:** Build, Run

**Frameworks:** Terraform

### Description

Stateless rules for network security groups create one way traffic rather than two.
This makes it very explicit which ports are available internally and externally.
This is recommended for high volume websites.

### Fix - Buildtime
* *Resource:* oci_core_network_security_group_security_rule
* *Arguments:* stateless

[source,go]
----
resource "oci_core_network_security_group_security_rule" "pass" {
  network_security_group_id = oci_core_network_security_group.test_network_security_group.id
  direction                 = "INGRESS"
  protocol                  = var.network_security_group_security_rule_protocol
+  stateless                 = true
}
----



---

## OCI security group allows unrestricted ingress access to port 22

**Prisma Cloud Policy ID:** 1701ce20-d68f-47c1-a68e-fb42aeaecb60

**Checkov ID:** CKV_OCI_22

**Severity:** INFO

**Subtype:** Build

**Frameworks:** Terraform

### Description

Security groups are stateful and provide filtering of ingress/egress network traffic to OCI resources.
We recommend that security groups do not allow unrestricted ingress access to port 22.
Removing unfettered connectivity to remote console services, such as SSH, reduces a server's exposure to risk.

### Fix - Buildtime


*Terraform* 




[source,go]
----
resource "oci_core_network_security_group_security_rule" "pass" {
    ...
    direction = "INGRESS"
    protocol = "all"
    source = "0.0.0.0/0"

    tcp_options {
        destination_port_range {
+           max = 25
-           min = 25
-            max = 22
-            min = 22
        }
    }
}
----



---

## OCI Security List allows all traffic on SSH port (22)

**Prisma Cloud Policy ID:** a19da9e9-3959-446b-bbc8-6980354a028f

**Checkov ID:** CKV_OCI_19

**Severity:** INFO

**Subtype:** Build

**Frameworks:** Terraform

### Description

Security list are stateful and provide filtering of ingress/egress network traffic to OCI resources.
We recommend that security groups do not allow unrestricted ingress access to port 22.
Removing unfettered connectivity to remote console services, such as SSH, reduces a server's exposure to risk.

### Fix - Buildtime


*Terraform* 




[source,go]
----
resource "oci_core_security_list" "pass0" {
    ...

    ingress_security_rules {
        ...
        source = "0.0.0.0/0"

        tcp_options {
            max = 25
+            min = 25
-            min = 22
            ...
        }
    }
}
----



---

## OCI security lists allows unrestricted ingress access to port 3389

**Prisma Cloud Policy ID:** 682880bd-f12b-4a81-90bb-b3d6d05fcd90

**Checkov ID:** CKV_OCI_20

**Severity:** INFO

**Subtype:** Build

**Frameworks:** Terraform

### Description

This policy identifies Security list that allow inbound traffic on RDP port (3389) from the public internet.
As a best practice, restrict security groups to only allow permitted traffic and limit brute force attacks on your network.

### Fix - Buildtime


*Terraform* 




[source,go]
----
resource "oci_core_security_list" "pass0" {
    ...
    ingress_security_rules {
        ...
        source = "0.0.0.0/0"

        tcp_options {
            max = 4000
+            min = 3390
-            min = 3389
            ...
        }
    }
}
----



---

## OCI VCN has no inbound security list

**Prisma Cloud Policy ID:** 713fe300-01ef-4981-a3e5-32cded00372d

**Checkov ID:** CKV_OCI_16

**Severity:** INFO

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

This policy identifies the OCI Virtual Cloud Networks (VCN) that lack ingress rules configured in their security lists.
It is recommended that Virtual Cloud Networks (VCN) security lists are configured with ingress rules which provide stateful and stateless firewall capability to control network access to your instances.

////

### Fix - Runtime


* OCI Console* 



. Login to the OCI Console

. Type the resource reported in the alert into the Search box at the top of the Console.

. Click the resource reported in the alert from the Resources submenu

. Click on Ingress rules

. Click on Add Ingress Rules (To add ingress rules appropriately in the pop up)

. Click on Add Ingress Rules
////

### Fix - Buildtime


*Terraform* 


* *Resource:* oci_core_security_list
* *Arguments:* vcn_id + ingress_security_rules


[source,go]
----
resource "oci_core_security_list" "pass" {
    compartment_id = oci_identity_compartment.tf-compartment.id
    vcn_id = oci_core_vcn.test_vcn.id
+    ingress_security_rules {
+        protocol = "all"
+        source="192.168.1.0/24"
+    }
}
----



---

## OCI VCN Security list has stateful security rules

**Prisma Cloud Policy ID:** 54827b06-7c86-4886-85b6-3d984c6fddf4

**Checkov ID:** CKV_OCI_17

**Severity:** MEDIUM

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

This policy identifies the OCI Virtual Cloud Networks (VCN) security lists that have stateful ingress rules configured in their security lists.
It is recommended that Virtual Cloud Networks (VCN) security lists are configured with stateless ingress rules to slow the impact of a denial-of-service (DoS) attack.

////

### Fix - Runtime


* OCI Console* 



. Login to the OCI Console

. Type the resource reported in the alert into the Search box at the top of the Console.

. Click the resource reported in the alert from the Resources submenu

. Click on Ingress rule where Stateless column is set to No

. Click on Edit

. Select the checkbox STATELESS

. Click on Save Changes
////

### Fix - Buildtime


*Terraform* 


* *Resource:* oci_core_security_list
* *Arguments:* vcn_id + ingress_security_rule


[source,go]
----
resource "oci_core_security_list" "pass" {
    compartment_id = oci_identity_compartment.tf-compartment.id
    vcn_id = oci_core_vcn.test_vcn.id
    ingress_security_rules {
        protocol = "all"
        source="192.168.1.0/24"
-        stateless = false
    }
}
----



---

## OCI General Policies

**Prisma Cloud Policy ID:** 

**Checkov ID:** 

**Severity:** 

**Subtype:** 

**Frameworks:** 

### Description



---

## OCI IAM Policies

**Prisma Cloud Policy ID:** 

**Checkov ID:** CKV_OCI_11

**Severity:** 

**Subtype:** 

**Frameworks:** 

### Description



---

## OCI Logging Policies

**Prisma Cloud Policy ID:** 

**Checkov ID:** CKV_OCI_6

**Severity:** 

**Subtype:** 

**Frameworks:** 

### Description



---

## OCI Networking Policies

**Prisma Cloud Policy ID:** 

**Checkov ID:** CKV_OCI_23

**Severity:** 

**Subtype:** 

**Frameworks:** 

### Description



---

## OCI Block Storage Block Volumes are not encrypted with a Customer Managed Key (CMK)

**Prisma Cloud Policy ID:** 7ef4404e-a110-4dd5-b518-ec79fa3d5e9d

**Checkov ID:** CKV_OCI_3

**Severity:** INFO

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

This policy identifies the OCI Block Storage Volumes that are not encrypted with a Customer Managed Key (CMK).
It is recommended that Block Storage Volumes should be encrypted with a Customer Managed Key (CMK), using  Customer Managed Key (CMK), provides an additional level of security on your data by allowing you to manage your own encryption key lifecycle management for the Block Storage Volume.

////

### Fix - Runtime


* OCI Console* 



. Login to the OCI Console

. Type the resource reported in the alert into the Search box at the top of the Console.

. Click the resource reported in the alert from the Resources submenu

. Click Assign next to Encryption Key: Oracle managed key.

. Select a Vault from the appropriate compartment

. Select a Master Encryption Key

. Click Assign
////

### Fix - Buildtime


*Terraform* 


* *Resource:* oci_core_volum
* *Arguments:* kms_key_id


[source,go]
----
resource "oci_core_volume" "pass" {
  ...
+  kms_key_id           = oci_kms_key.test_key.id
  ...
}
----



---

## OCI IAM password policy for local (non-federated) users does not have minimum 14 characters

**Prisma Cloud Policy ID:** dee1d98b-0a20-467b-8f2e-a33d79717d04

**Checkov ID:** CKV_OCI_18

**Severity:** MEDIUM

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

This policy identifies Oracle Cloud Infrastructure(OCI) accounts that do not have a minimum of 14 characters in the password policy for local (non-federated) users.
As a security best practice, configure a strong password policy for secure access to the OCI console.

////

### Fix - Runtime


* OCI Console* 



. Login to the OCI Console Page: https://console.ap-mumbai-1.oraclecloud.com/

. Go to Identity in the Services menu.

. Select Authentication Settings from the Identity menu.

. Click Edit Authentication Settings in the middle of the page.

. Type the number in range 14-100 into the box below the text: MINIMUM PASSWORD LENGTH (IN CHARACTERS).
+
Note : The console URL is region specific, your tenancy might have a different home region and thus console URL.
////

### Fix - Buildtime


*Terraform* 


* *Resource:* oci_identity_authentication_policy
* *Arguments:* password_policy.minimum_password_length


[source,go]
----
resource "oci_identity_authentication_policy" "pass" {

  compartment_id = var.tenancy_id

  password_policy {
...
    minimum_password_length          = 14
  }
}
----



---

## OCI IAM password policy for local (non-federated) users does not have a lowercase character

**Prisma Cloud Policy ID:** 31f6c364-9023-4bf1-8679-f31cd660a18d

**Checkov ID:** CKV_OCI_11

**Severity:** MEDIUM

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

This policy identifies Oracle Cloud Infrastructure(OCI) accounts that do not have a lowercase character in the password policy for local (non-federated) users.
As a security best practice, configure a strong password policy for secure access to the OCI console.

////

### Fix - Runtime


* OCI Console* 



. Login to the OCI Console Page: https://console.ap-mumbai-1.oraclecloud.com/

. Go to Identity in the Services menu.

. Select Authentication Settings from the Identity menu.
+
4.Click Edit Authentication Settings in the middle of the page.
+
5.Ensure the checkbox is selected next to MUST CONTAIN AT LEAST 1 LOWERCASE CHARACTER.
+
Note : The console URL is region specific, your tenancy might have a different home region and thus console URL.
////

### Fix - Buildtime


*Terraform* 


* *Resource:* oci_identity_authentication_policy
* *Arguments:* password_policy.is_lowercase_characters_required


[source,go]
----
resource "oci_identity_authentication_policy" "pass" {
...

  password_policy {
    is_lowercase_characters_required = true
...
  }
}
----



---

## OCI IAM password policy for local (non-federated) users does not have a number

**Prisma Cloud Policy ID:** 32e382d2-6925-47d7-a6ff-5310153cf8d7

**Checkov ID:** CKV_OCI_12

**Severity:** MEDIUM

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

This policy identifies Oracle Cloud Infrastructure(OCI) accounts that do not have a lowercase character in the password policy for local (non-federated) users.
As a security best practice, configure a strong password policy for secure access to the OCI console.

////

### Fix - Runtime


* OCI Console* 



. Login to the OCI Console Page: https://console.ap-mumbai-1.oraclecloud.com/

. Go to Identity in the Services menu.

. Select Authentication Settings from the Identity menu.
+
4.Click Edit Authentication Settings in the middle of the page.
+
5.Ensure the checkbox is selected next to MUST CONTAIN AT LEAST 1 LOWERCASE CHARACTER.
+
Note : The console URL is region specific, your tenancy might have a different home region and thus console URL.
////

### Fix - Buildtime


*Terraform* 


* *Resource:* oci_identity_authentication_policy
* *Arguments:* password_policy.is_numeric_characters_required


[source,go]
----
resource "oci_identity_authentication_policy" "pass" {
...
  password_policy {
    ...
    is_numeric_characters_required   = true
    ...
  }
}
----



---

## OCI IAM password policy for local (non-federated) users does not have a symbol

**Prisma Cloud Policy ID:** fd39d77b-3d8b-4a35-9764-fc9ffcd7959d

**Checkov ID:** CKV_OCI_13

**Severity:** MEDIUM

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

This policy identifies Oracle Cloud Infrastructure(OCI) accounts that do not have a symbol in the password policy for local (non-federated) users.
As a security best practice, configure a strong password policy for secure access to the OCI console.

////

### Fix - Runtime


* OCI Console* 



. Login to the OCI Console Page: https://console.ap-mumbai-1.oraclecloud.com/

. Go to Identity in the Services menu.

. Select Authentication Settings from the Identity menu.

. Click Edit Authentication Settings in the middle of the page.

. Ensure the checkbox is selected next to MUST CONTAIN AT LEAST 1 SPECIAL CHARACTER.
+
Note : The console URL is region specific, your tenancy might have a different home region and thus console URL.
////

### Fix - Buildtime


*Terraform* 


* *Resource:* oci_identity_authentication_policy
* *Arguments:*  password_policy.is_special_characters_required


[source,go]
----
resource "oci_identity_authentication_policy" "pass" {

  compartment_id = var.tenancy_id

  password_policy {
    ...
    is_special_characters_required   = true
    ...
  }
}
----



---

## OCI IAM password policy for local (non-federated) users does not have an uppercase character

**Prisma Cloud Policy ID:** 3772cf24-3db1-46ac-8332-f04a02bb184e

**Checkov ID:** CKV_OCI_14

**Severity:** MEDIUM

**Subtype:** Build

**Frameworks:** Terraform,TerraformPlan

### Description

This policy identifies Oracle Cloud Infrastructure(OCI) accounts that do not have an uppercase character in the password policy for local (non-federated) users.
As a security best practice, configure a strong password policy for secure access to the OCI console.

////

### Fix - Runtime


* OCI Console* 



. Login to the OCI Console Page:https://console.ap-mumbai-1.oraclecloud.com/

. Go to Identity in the Services menu.

. Select Authentication Settings from the Identity menu.

. Click Edit Authentication Settings in the middle of the page.

. Ensure the checkbox is selected next to MUST CONTAIN AT LEAST 1 UPPERCASE CHARACTER.
+
Note : The console URL is region specific, your tenancy might have a different home region and thus console URL.
////

### Fix - Buildtime


*Terraform* 


* *Resource:* oci_identity_authentication_policy
* *Arguments:* password_policy.is_uppercase_characters_required


[source,go]
----
resource "oci_identity_authentication_policy" "pass" {
...
  password_policy {
    ...
    is_uppercase_characters_required = true
    ...
  }
}
----



---

## OCI Secrets Policies

**Prisma Cloud Policy ID:** 

**Checkov ID:** CKV_OCI_1

**Severity:** 

**Subtype:** 

**Frameworks:** 

### Description



---

## OCI Storage Policies

**Prisma Cloud Policy ID:** 

**Checkov ID:** CKV_OCI_10

**Severity:** 

**Subtype:** 

**Frameworks:** 

### Description



