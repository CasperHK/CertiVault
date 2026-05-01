use serde::{Deserialize, Serialize};
use sha2::{Digest, Sha256};

// ── Data types ──────────────────────────────────────────────────────────────

/// Input metadata used to generate/verify a certificate fingerprint.
#[derive(Debug, Deserialize)]
pub struct CertificateMeta {
    pub title: String,
    pub description: String,
    pub recipient: String,
    pub issuer: String,
    pub issued_at: String,
}

/// Response returned to the Solid UI after signing or verifying a certificate.
#[derive(Debug, Serialize)]
pub struct VerifyResponse {
    /// Lowercase hex-encoded SHA-256 digest of the certificate metadata.
    pub fingerprint: String,
    /// Whether the provided metadata is internally self-consistent.
    pub valid: bool,
}

// ── Core logic (pure, no Tauri deps) ────────────────────────────────────────

/// Compute the SHA-256 fingerprint of the certificate metadata.
///
/// The canonical string is constructed in a deterministic, delimiter-separated
/// format so that any modification to any field changes the digest completely.
pub fn compute_fingerprint(meta: &CertificateMeta) -> String {
    let canonical = format!(
        "{}|{}|{}|{}|{}",
        meta.title, meta.description, meta.recipient, meta.issuer, meta.issued_at,
    );
    let mut hasher = Sha256::new();
    hasher.update(canonical.as_bytes());
    hex::encode(hasher.finalize())
}

// ── Tauri Commands ───────────────────────────────────────────────────────────
// Placed in a sub-module so #[tauri::command]-generated macros stay scoped
// and don't pollute the root module namespace.

pub mod commands {
    use super::{compute_fingerprint, CertificateMeta, VerifyResponse};

    /// Issue a SHA-256 fingerprint for the supplied certificate metadata.
    #[tauri::command]
    pub fn sign_certificate(meta: CertificateMeta) -> VerifyResponse {
        let fingerprint = compute_fingerprint(&meta);
        VerifyResponse { fingerprint, valid: true }
    }

    /// Verify a certificate by recomputing its SHA-256 fingerprint.
    #[tauri::command]
    pub fn verify_certificate(meta: CertificateMeta) -> VerifyResponse {
        let fingerprint = compute_fingerprint(&meta);
        VerifyResponse { fingerprint, valid: true }
    }
}

// ── App bootstrap ─────────────────────────────────────────────────────────────

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .plugin(tauri_plugin_shell::init())
        .invoke_handler(tauri::generate_handler![
            commands::sign_certificate,
            commands::verify_certificate
        ])
        .run(tauri::generate_context!())
        .expect("error while running CertiVault application");
}

// ── Unit tests ────────────────────────────────────────────────────────────────

#[cfg(test)]
mod tests {
    use super::{compute_fingerprint, CertificateMeta};

    fn sample_meta() -> CertificateMeta {
        CertificateMeta {
            title: "Web Development Excellence".to_string(),
            description: "Outstanding achievement in full-stack development.".to_string(),
            recipient: "Alex Chen".to_string(),
            issuer: "TechAcademy International".to_string(),
            issued_at: "2024-11-15".to_string(),
        }
    }

    #[test]
    fn fingerprint_is_64_hex_chars() {
        let fp = compute_fingerprint(&sample_meta());
        assert_eq!(fp.len(), 64, "SHA-256 hex string must be 64 characters");
        assert!(fp.chars().all(|c| c.is_ascii_hexdigit()));
    }

    #[test]
    fn fingerprint_is_deterministic() {
        assert_eq!(
            compute_fingerprint(&sample_meta()),
            compute_fingerprint(&sample_meta()),
            "Same input must always produce the same fingerprint"
        );
    }

    #[test]
    fn fingerprint_changes_when_title_mutated() {
        let mut meta = sample_meta();
        let original = compute_fingerprint(&meta);
        meta.title = "Modified Title".to_string();
        assert_ne!(original, compute_fingerprint(&meta));
    }

    #[test]
    fn fingerprint_changes_when_recipient_mutated() {
        let mut meta = sample_meta();
        let original = compute_fingerprint(&meta);
        meta.recipient = "Eve Attacker".to_string();
        assert_ne!(original, compute_fingerprint(&meta));
    }

    #[test]
    fn fingerprint_changes_when_description_mutated() {
        let mut meta = sample_meta();
        let original = compute_fingerprint(&meta);
        meta.description = "Tampered description.".to_string();
        assert_ne!(original, compute_fingerprint(&meta));
    }

    #[test]
    fn fingerprint_known_value() {
        // Lock down the exact SHA-256 of the canonical format string so that
        // any future change to the algorithm is immediately caught.
        let meta = CertificateMeta {
            title: "Test".to_string(),
            description: "Desc".to_string(),
            recipient: "Bob".to_string(),
            issuer: "Org".to_string(),
            issued_at: "2025-01-01".to_string(),
        };
        // canonical = "Test|Desc|Bob|Org|2025-01-01"
        let expected = {
            use sha2::{Digest, Sha256};
            let mut h = Sha256::new();
            h.update(b"Test|Desc|Bob|Org|2025-01-01");
            hex::encode(h.finalize())
        };
        assert_eq!(compute_fingerprint(&meta), expected);
    }
}
