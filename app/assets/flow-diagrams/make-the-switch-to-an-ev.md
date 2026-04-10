# Make the switch to an EV – user journey

```mermaid
flowchart TD
    A([Make the switch to an electric vehicle\nStart now page]) -->|Start now| B

    B["Have you had a grant for a home\nchargepoint before?\n(e.g. EVHS or Domestic Recharge Scheme)"]
    B -->|Yes| STOP1
    B -->|No| C

    C["Will the chargepoint be\nat your own home?"]
    C -->|Yes| D
    C -->|No| STOP1

    D["Do you own or rent\nyour home?"]
    D -->|I own my home| E
    D -->|I rent my home| F

    E["Is your home a flat?"]
    E -->|Yes| STOP1
    E -->|No| F

    STOP1["You cannot apply for the\nElectric Vehicle Homecharge Scheme"]
    STOP1 -->|Return to start| A

    F["Where will the chargepoint be installed?\nBuilding number + Postcode lookup"]
    F --> G

    G["Select an address"]
    G --> H

    H["Do you know the vehicle's\nregistration number?"]
    H -->|Yes| I
    H -->|No| J

    I["Enter the registration number\nof the vehicle"]
    I --> K

    J["Enter the name of the\nvehicle's manufacturer"]
    J --> K

    K["Confirm the vehicle's details"]
    K --> L

    L["Check your answers"]
    L -->|Submit| M

    M(["You are eligible for a grant\nReference number issued\nContact your installer with reference"])

    style STOP1 fill:#F24822,color:#fff,stroke:#F24822
    style M fill:#66D575,stroke:#66D575
    style A fill:#fff,stroke:#66D575,stroke-width:3px
```
