window.PROJECT = {
  "repo": "Vault13",
  "name": "Vault13",
  "mark": "hexagon",
  "accent": "#7b4a47",
  "soft": "#f4e9e5",
  "eyebrow": "JAVA / MESSAGEDIGEST / HEX ENCODING",
  "title": "A digest is small.",
  "italic": "The distinction matters.",
  "intro": "A personal Java cryptography notebook with MD5 and SHA-256 digest experiments. Trace text to bytes, a digest, and a hexadecimal representation.",
  "tags": [
    "Historical Java experiment",
    "Two digest classes",
    "Source-first learning"
  ],
  "figure": [
    "TEXT INPUT",
    "MESSAGEDIGEST",
    "HEXADECIMAL OUTPUT"
  ],
  "heroCode": "MessageDigest.getInstance(\"sha-256\")\n                  ↓\n32 digest bytes → 64 hex characters",
  "facts": [
    [
      "02",
      "DIGEST EXPERIMENTS"
    ],
    [
      "SHA-256",
      "32-BYTE DIGEST"
    ],
    [
      "MD5",
      "LEGACY STUDY ONLY"
    ],
    [
      "Hex",
      "OUTPUT REPRESENTATION"
    ]
  ],
  "features": [
    [
      "Choose an algorithm.",
      "HashMd5 and HashSha256 use Java MessageDigest with their respective algorithm identifiers."
    ],
    [
      "See the byte boundary.",
      "The implementations hash the input string’s bytes, then format each digest byte as two hexadecimal characters."
    ],
    [
      "Read the examples.",
      "JUnit tests compare sample input with expected digest strings. The project is a personal experiment, not a security product."
    ]
  ],
  "flow": [
    "Input string → bytes",
    "MessageDigest update / digest",
    "Byte formatting → hex string"
  ],
  "code": "MessageDigest sha256 = MessageDigest.getInstance(\"sha-256\");\nsha256.update(textInput.getBytes());\nbyte[] digestAsBytes = sha256.digest();",
  "codeFile": "src/main/java/HashSha256.java",
  "start": "mvn test\n# Read the two experiment classes:\n# src/main/java/HashMd5.java\n# src/main/java/HashSha256.java",
  "startNote": "The project uses historical Maven dependencies. The Java code uses the platform’s default string encoding; this browser preview uses UTF-8 explicitly.",
  "scope": "Hashing is not encryption or password storage. MD5 is unsuitable for security-sensitive integrity or credential use. This is a historical learning project, not production cryptography or a vault service.",
  "sources": [
    "README.md",
    "src/main/java/HashMd5.java",
    "src/main/java/HashSha256.java",
    "src/test/java/HashSha256Test.java"
  ],
  "demo": "digest",
  "demoTitle": "Inspect a SHA-256 digest.",
  "demoDescription": "This browser computes SHA-256 locally with Web Crypto. Edit the ASCII sample to see the hexadecimal output change. No data is transmitted.",
  "fields": [
    [
      "text",
      "Text to hash",
      "inputStringToBeProcessed"
    ]
  ],
  "action": "Calculate local digest",
  "test": "ae0a019b"
};
