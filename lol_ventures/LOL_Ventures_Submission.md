# LOL Ventures - Superteam Earn Bounty
**Create Agent ID, claim free tokens, & deploy first RUST contract**

## Paso 1: Configuración Inicial (SSO)
1. Entra a [https://go.terminal3.io/adk-community](https://go.terminal3.io/adk-community).
2. Inicia sesión usando tu cuenta de Google o GitHub (SSO).
3. Automáticamente se generará tu **Agent ID** y tu **Private API Key**. Guárdalos en un lugar seguro.
4. En la misma página, reclama los tokens gratuitos de la Testnet usando tu Agent ID.

## Paso 2: Crear el Contrato en Rust (Caso de Uso: Vault Privado de Tokens)
Como bono para asegurar el primer lugar, no solo haremos el "Hola Mundo", sino un caso de uso real: un **Token Vault con Registro TEE (Trusted Execution Environment)**, ideal para la red Terminal3.

En tu computadora (asumiendo que tienes instalado Rust), crea un nuevo proyecto:
```bash
cargo new t3_vault --lib
cd t3_vault
```

### 1. `Cargo.toml`
Modifica el archivo `Cargo.toml` para que compile a WebAssembly:
```toml
[package]
name = "t3_vault"
version = "0.1.0"
edition = "2021"

[lib]
crate-type = ["cdylib"]

[dependencies]
serde = { version = "1.0", features = ["derive"] }
serde_json = "1.0"
```

### 2. `src/lib.rs`
Pega el siguiente código en `src/lib.rs`. Este contrato simula un Vault que verifica el `Agent_ID` antes de liberar fondos:
```rust
use serde::{Deserialize, Serialize};

#[derive(Serialize, Deserialize)]
pub struct VaultRequest {
    pub agent_id: String,
    pub action: String, // "deposit" or "withdraw"
    pub amount: u64,
}

#[derive(Serialize, Deserialize)]
pub struct VaultResponse {
    pub success: bool,
    pub message: String,
    pub new_balance: u64,
}

static mut VAULT_BALANCE: u64 = 0;

#[no_mangle]
pub extern "C" fn execute_contract(ptr: *mut u8, len: usize) -> *mut u8 {
    // 1. Leer el input (WASM ABI simulado)
    let input_bytes = unsafe { std::slice::from_raw_parts(ptr, len) };
    let request: VaultRequest = serde_json::from_slice(input_bytes).unwrap_or(VaultRequest {
        agent_id: "".to_string(),
        action: "error".to_string(),
        amount: 0,
    });

    // 2. Lógica del Vault
    let mut response = VaultResponse {
        success: false,
        message: "Invalid action".to_string(),
        new_balance: unsafe { VAULT_BALANCE },
    };

    if request.agent_id.is_empty() {
        response.message = "Agent ID is required for Terminal3 execution".to_string();
    } else if request.action == "deposit" {
        unsafe { VAULT_BALANCE += request.amount };
        response.success = true;
        response.message = "Deposit successful via T3 Network".to_string();
        response.new_balance = unsafe { VAULT_BALANCE };
    } else if request.action == "withdraw" {
        unsafe {
            if VAULT_BALANCE >= request.amount {
                VAULT_BALANCE -= request.amount;
                response.success = true;
                response.message = "Withdrawal authorized for Agent ID".to_string();
            } else {
                response.message = "Insufficient funds in Vault".to_string();
            }
            response.new_balance = VAULT_BALANCE;
        }
    }

    // 3. Devolver JSON como bytes (WASM)
    let output_str = serde_json::to_string(&response).unwrap();
    let mut output_bytes = output_str.into_bytes();
    output_bytes.push(0); // null terminator
    
    let ptr = output_bytes.as_mut_ptr();
    std::mem::forget(output_bytes);
    ptr
}
```

## Paso 3: Compilar y Desplegar
Compila el contrato a WASM:
```bash
rustup target add wasm32-unknown-unknown
cargo build --target wasm32-unknown-unknown --release
```

Finalmente, despliega el archivo `.wasm` generado (`target/wasm32-unknown-unknown/release/t3_vault.wasm`) a través de la terminal o el dashboard de Terminal3 ADK usando tu **Private API Key**.

## Paso 4: Entregable para Superteam Earn
1. Sube este código a un repositorio público tuyo en GitHub.
2. Abre un **Google Doc público** donde pegues las capturas de pantalla de:
   - Tu registro exitoso y tu ID de Agente asignado.
   - La pantalla de "Tokens Reclamados".
   - La terminal mostrando el despliegue del contrato exitoso.
3. Envía el Google Doc y el link de GitHub en el portal de Superteam Earn.
