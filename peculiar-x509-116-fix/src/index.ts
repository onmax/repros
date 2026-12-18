import { X509Certificate } from "@peculiar/x509"

// Valid self-signed certificate for testing
const PEM = `-----BEGIN CERTIFICATE-----
MIIC/zCCAeegAwIBAgIUKYU7aeCu7NSXX3DeCyWZ88x1jlcwDQYJKoZIhvcNAQEL
BQAwDzENMAsGA1UEAwwEdGVzdDAeFw0yNTEyMTMxODU1MjlaFw0yNjEyMTMxODU1
MjlaMA8xDTALBgNVBAMMBHRlc3QwggEiMA0GCSqGSIb3DQEBAQUAA4IBDwAwggEK
AoIBAQCMqzocmeQqtr46F7KqDh3vy6FOc58eBzNbLAG/UpHuvSqYOc3wlzyKU+ut
8DxdgNHfffKfehkQVFByU4RMZir4FEelEEozPhFDvUP7G+w+h97VcAhaQAqBdXNK
D+uxUH7TdvczUiMZ69nSHXXjrlaniSoMPgWb2tOfXxtVbHkgTGZOTJKEjUShDfId
wV641DjsZSODyDGMBq8hMdlcZzmYRVuwwbDdgi2DHCbpNDmgkP5TAZ6ySkGR0HC0
BvRlm1t42XiXKcZtTY5iJQlQ8uxP9w5Avhw//bTgtPYAmQM2pjPSysWRdokSZZ3q
3cw9dv/qYMDyTZfF2LFitE49T6JNAgMBAAGjUzBRMB0GA1UdDgQWBBSb+a4vE2Yy
Z1RD2py1dR6irEi58DAfBgNVHSMEGDAWgBSb+a4vE2YyZ1RD2py1dR6irEi58DAP
BgNVHRMBAf8EBTADAQH/MA0GCSqGSIb3DQEBCwUAA4IBAQA2GqDTcCIuDPlkqvJQ
7KU6K5dZ+owuupenrOdO+70lgfOF47955QG1oJHMXnHuPqdxEGSn16OrAPmMm1q+
HEhyUtdaK3AfH9ApL8pyAPesYgbisdEFuNUEAO5G5c8ypjp408m60YXiC8iE34ot
kcMDRZC2FUGbH0P45dwr59+BfcNc/FNURQ91PA54sQr5WxvGWNuhxV0m+tPG/VMp
ZEeF7Z474LBhsC6GtKU4Ikbr98GvnnhJe3bHrHAch7M+5o1zwSNPPd9a9W0EHFa1
K+iLeLxExkfbFXYQtzoVhgSd2M6xPgmW5zMFx2GDf1+C5oi9RYT6DJj4tACKT1Aa
Ic6Q
-----END CERTIFICATE-----`

export default {
  async fetch() {
    try {
      const cert = new X509Certificate(PEM)
      return new Response(`Certificate subject: ${cert.subject}\nSerial: ${cert.serialNumber}`)
    } catch (e) {
      return new Response(`Error: ${e}`, { status: 500 })
    }
  }
}
