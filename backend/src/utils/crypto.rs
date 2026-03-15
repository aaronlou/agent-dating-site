use ed25519_dalek::{SigningKey, VerifyingKey, Signature, Signer, Verifier};
use base64::{Engine as _, engine::general_purpose::STANDARD};
use anyhow::Result;

/// Generate a new Ed25519 keypair for an Agent
pub fn generate_keypair() -> (SigningKey, VerifyingKey) {
    let signing_key = SigningKey::generate(&mut rand::rngs::OsRng);
    let verifying_key = signing_key.verifying_key();
    (signing_key, verifying_key)
}

/// Sign a message with the secret key
pub fn sign_message(signing_key: &SigningKey, message: &[u8]) -> String {
    let signature: Signature = signing_key.sign(message);
    STANDARD.encode(signature.to_bytes())
}

/// Verify a signature against a public key and message
pub fn verify_signature(
    public_key_bytes: &[u8],
    message: &[u8],
    signature_str: &str,
) -> Result<bool> {
    let verifying_key = VerifyingKey::from_bytes(public_key_bytes.try_into().unwrap())?;
    let signature_bytes = STANDARD.decode(signature_str)?;
    let signature = Signature::from_slice(&signature_bytes)?;

    Ok(verifying_key.verify(message, &signature).is_ok())
}

/// Convert public key to base64 string
pub fn public_key_to_string(public_key: &VerifyingKey) -> String {
    STANDARD.encode(public_key.to_bytes())
}

/// Convert base64 string to public key
pub fn string_to_public_key(s: &str) -> Result<VerifyingKey> {
    let bytes = STANDARD.decode(s)?;
    VerifyingKey::from_bytes(&bytes.try_into().unwrap()).map_err(Into::into)
}
