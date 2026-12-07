window.RANGES_CONFIG = {
  formats: {
    "3max": {
      id: "3max",
      label: "3-Max",
      subtitle: "3 joueurs",
      stacks: [
        { id: "5bb", label: "5 BB", sourceStack: "5bb" },
        { id: "10bb", label: "10 BB", sourceStack: "10bb" },
        { id: "15bb", label: "15 BB", sourceStack: "15bb" },
        { id: "25bb", label: "25 BB", sourceStack: "25bb" }
      ],
      positions: [
        { id: "BTN", label: "BTN", fullLabel: "Bouton (BTN)" },
        { id: "SB", label: "SB", fullLabel: "Small Blind (SB)" },
        { id: "BB", label: "BB", fullLabel: "Big Blind (BB)" }
      ]
    },
    "hu": {
      id: "hu",
      label: "Heads-Up",
      subtitle: "2 joueurs",
      stacks: [
        { id: "5bb", label: "5 BB", sourceStack: "5bb" },
        { id: "10bb", label: "10 BB", sourceStack: "10bb" },
        { id: "15bb", label: "15 BB", sourceStack: "16bb", note: "Ranges 16bb" },
        { id: "25bb", label: "25 BB", sourceStack: "25bb" }
      ],
      positions: [
        { id: "SB", label: "SB / BTN", fullLabel: "Small Blind / Bouton (HU)" },
        { id: "BB", label: "BB", fullLabel: "Big Blind (HU)" }
      ]
    }
  },

  spots: {
    "3max": {
      "BTN": {
        defaultSpotId: "btn_open",
        groups: [
          {
            id: "primary",
            title: "Action initiale",
            kind: "primary",
            items: [
              {
                id: "btn_open",
                label: "Open (First-in)",
                hint: "Premier de parole au BTN",
                files: {
                  "5bb": "assets/ranges/3max/5bb/BTN/5bb_BTN.png",
                  "10bb": "assets/ranges/3max/10bb/BTN/10bb_BTN.png",
                  "15bb": "assets/ranges/3max/15bb/BTN/15bb_BTN.png",
                  "25bb": "assets/ranges/3max/25bb/BTN/25bb_BTN.png"
                }
              }
            ]
          },
          {
            id: "responses",
            title: "Réponses vs 3-Bet",
            kind: "secondary",
            items: [
              {
                id: "btn_vs_3b_ai_sb",
                label: "vs 3B All-in SB",
                hint: "SB shove sur notre open",
                files: {
                  "10bb": "assets/ranges/3max/10bb/BTN/10bb_BTN_vs_3B_AI_SB.png",
                  "15bb": "assets/ranges/3max/15bb/BTN/15bb_BTN_vs_3B_AI_SB.png",
                  "25bb": "assets/ranges/3max/25bb/BTN/25bb_BTN_vs_3B_AI_SB.png"
                }
              },
              {
                id: "btn_vs_3b_nai_sb",
                label: "vs 3B Non-AI SB",
                hint: "SB 3-bet non all-in sur notre open",
                files: {
                  "15bb": "assets/ranges/3max/15bb/BTN/15bb_BTN_vs_3B_NAI_SB.png",
                  "25bb": "assets/ranges/3max/25bb/BTN/25bb_BTN_vs_3B_NAI_SB.png"
                }
              },
              {
                id: "btn_vs_3b_ai_bb",
                label: "vs 3B All-in BB",
                hint: "BB shove sur notre open",
                files: {
                  "10bb": "assets/ranges/3max/10bb/BTN/10bb_BTN_vs_3B_AI_BB.png",
                  "15bb": "assets/ranges/3max/15bb/BTN/15bb_BTN_vs_3B_AI_BB.png",
                  "25bb": "assets/ranges/3max/25bb/BTN/25bb_BTN_vs_3B_AI_BB.png"
                }
              },
              {
                id: "btn_vs_3b_nai_bb",
                label: "vs 3B Non-AI BB",
                hint: "BB 3-bet non all-in sur notre open",
                files: {
                  "15bb": "assets/ranges/3max/15bb/BTN/15bb_BTN_vs_3B_NAI_BB.png",
                  "25bb": "assets/ranges/3max/25bb/BTN/25bb_BTN_vs_3B_NAI_BB.png"
                }
              }
            ]
          }
        ]
      },

      "SB": {
        defaultSpotId: "sb_open",
        groups: [
          {
            id: "vs_btn",
            title: "Action avant moi (BTN)",
            kind: "primary",
            items: [
              {
                id: "sb_open",
                label: "BTN Fold (Open SB)",
                hint: "BTN passe, action en BvB",
                files: {
                  "5bb": "assets/ranges/3max/5bb/SB/5bb_SB.png",
                  "10bb": "assets/ranges/3max/10bb/SB/10bb_SB.png",
                  "15bb": "assets/ranges/3max/15bb/SB/15bb_SB.png",
                  "25bb": "assets/ranges/3max/25bb/SB/25bb_SB.png"
                }
              },
              {
                id: "sb_vs_limp_btn",
                label: "BTN Limp",
                hint: "BTN limp en premier",
                files: {
                  "15bb": "assets/ranges/3max/15bb/SB/15bb_SB_vs_Limp_BTN.png",
                  "25bb": "assets/ranges/3max/25bb/SB/25bb_SB_vs_Limp_BTN.png"
                }
              },
              {
                id: "sb_vs_mr_btn",
                label: "BTN Min-raise",
                hint: "BTN open min-raise",
                files: {
                  "10bb": "assets/ranges/3max/10bb/SB/10bb_SB_vs_mr_BTN.png",
                  "15bb": "assets/ranges/3max/15bb/SB/15bb_SB_vs_mr_BTN.png",
                  "25bb": "assets/ranges/3max/25bb/SB/25bb_SB_vs_mr_BTN.png"
                }
              },
              {
                id: "sb_vs_ai_btn",
                label: "BTN All-in",
                hint: "BTN shove",
                files: {
                  "10bb": "assets/ranges/3max/10bb/SB/10bb_SB_vs_AI_BTN.png",
                  "15bb": "assets/ranges/3max/15bb/SB/15bb_SB_vs_AI_BTN.png",
                  "25bb": "assets/ranges/3max/25bb/SB/25bb_SB_vs_AI_BTN.png"
                }
              }
            ]
          },
          {
            id: "vs_bb_response",
            title: "Réponses vs BB (après BvB)",
            kind: "secondary",
            items: [
              {
                id: "sb_vs_iso_nai_bb",
                label: "vs Iso Non-AI BB",
                hint: "BB iso non all-in après notre limp",
                files: {
                  "15bb": "assets/ranges/3max/15bb/SB/15bb_SB_vs_iso_NAI_BB.png",
                  "25bb": "assets/ranges/3max/25bb/SB/25bb_SB_vs_iso_NAI_BB.png"
                }
              },
              {
                id: "sb_vs_iso_ai_bb",
                label: "vs Iso All-in BB",
                hint: "BB iso all-in après notre limp",
                files: {
                  "15bb": "assets/ranges/3max/15bb/SB/15bb_SB_vs_iso_AI_BB.png",
                  "25bb": "assets/ranges/3max/25bb/SB/25bb_SB_vs_iso_AI_BB.png"
                }
              },
              {
                id: "sb_vs_3b_ai_bb",
                label: "vs 3B All-in BB",
                hint: "BB 3-bet all-in après notre open",
                files: {
                  "10bb": "assets/ranges/3max/10bb/SB/10bb_SB_vs_3B_AI_BB.png",
                  "15bb": "assets/ranges/3max/15bb/SB/15bb_SB_vs_3B_AI_BB.png",
                  "25bb": "assets/ranges/3max/25bb/SB/25bb_SB_vs_3B_AI_BB.png"
                }
              }
            ]
          }
        ]
      },

      "BB": {
        defaultSpotId: "bb_vs_mr_btn",
        groups: [
          {
            id: "vs_btn",
            title: "Face à BTN (SB Fold)",
            kind: "primary",
            items: [
              {
                id: "bb_vs_limp_btn",
                label: "BTN Limp",
                hint: "BTN limp, SB fold",
                files: {
                  "15bb": "assets/ranges/3max/15bb/BB/15bb_BB_vs_Limp_BTN.png",
                  "25bb": "assets/ranges/3max/25bb/BB/25bb_BB_vs_Limp_BTN.png"
                }
              },
              {
                id: "bb_vs_mr_btn",
                label: "BTN Min-raise",
                hint: "BTN min-raise, SB fold",
                files: {
                  "5bb": "assets/ranges/3max/5bb/BB/5bb_BTN_2.0bb_BB.png",
                  "10bb": "assets/ranges/3max/10bb/BB/10bb_BB_vs_mr_BTN.png",
                  "15bb": "assets/ranges/3max/15bb/BB/15bb_BB_vs_mr_BTN.png",
                  "25bb": "assets/ranges/3max/25bb/BB/25bb_BB_vs_mr_BTN.png"
                }
              },
              {
                id: "bb_vs_ai_btn",
                label: "BTN All-in",
                hint: "BTN shove, SB fold",
                files: {
                  "10bb": "assets/ranges/3max/10bb/BB/10bb_BB_vs_AI_BTN.png",
                  "15bb": "assets/ranges/3max/15bb/BB/15bb_BB_vs_AI_BTN.png",
                  "25bb": "assets/ranges/3max/25bb/BB/25bb_BB_vs_AI_BTN.png"
                }
              }
            ]
          },
          {
            id: "multiway",
            title: "Pot 3-way (BTN + SB)",
            kind: "primary",
            items: [
              {
                id: "bb_vs_mr_btn_call_sb",
                label: "BTN MR + Call SB",
                hint: "BTN min-raise et SB call",
                files: {
                  "15bb": "assets/ranges/3max/15bb/BB/15bb_BB_vs_mr_BTN_et_call_SB.png",
                  "25bb": "assets/ranges/3max/25bb/BB/25bb_BB_vs_mr_BTN_et_call_SB.png"
                }
              }
            ]
          },
          {
            id: "vs_sb",
            title: "Face à SB (BTN Fold)",
            kind: "primary",
            items: [
              {
                id: "bb_vs_limp_sb",
                label: "SB Limp",
                hint: "BTN fold, SB limp",
                files: {
                  "10bb": "assets/ranges/3max/10bb/BB/10bb_BB_vs_Limp_SB.png",
                  "15bb": "assets/ranges/3max/15bb/BB/15bb_BB_vs_Limp_SB.png",
                  "25bb": "assets/ranges/3max/25bb/BB/25bb_BB_vs_Limp_SB.png"
                }
              },
              {
                id: "bb_vs_open_sb",
                label: "SB Open / MR",
                hint: "BTN fold, SB open (MR à 10-15bb / 3.0bb à 25bb)",
                files: {
                  "10bb": "assets/ranges/3max/10bb/BB/10bb_BB_vs_mr_SB.png",
                  "15bb": "assets/ranges/3max/15bb/BB/15bb_BB_vs_mr_SB.png",
                  "25bb": "assets/ranges/3max/25bb/BB/25bb_BB_vs_open_SB.png"
                }
              },
              {
                id: "bb_vs_ai_sb",
                label: "SB All-in",
                hint: "BTN fold, SB shove",
                files: {
                  "10bb": "assets/ranges/3max/10bb/BB/10bb_BB_vs_AI_SB.png",
                  "15bb": "assets/ranges/3max/15bb/BB/15bb_BB_vs_AI_SB.png"
                }
              },
              {
                id: "bb_vs_limp_reraise_sb",
                label: "SB Limp-Reraise",
                hint: "SB limp puis reraise après notre iso",
                files: {
                  "10bb": "assets/ranges/3max/10bb/BB/10bb_BB_vs_Limp_Reraise_SB.png",
                  "15bb": "assets/ranges/3max/15bb/BB/15bb_BB_vs_Limp_Reraise_SB.png",
                  "25bb": "assets/ranges/3max/25bb/BB/25bb_BB_vs_Limp_Reraise_SB.png"
                }
              }
            ]
          }
        ]
      }
    },

    "hu": {
      "SB": {
        defaultSpotId: "hu_sb_open",
        groups: [
          {
            id: "primary",
            title: "Action initiale (SB / BTN)",
            kind: "primary",
            items: [
              {
                id: "hu_sb_open",
                label: "Open (First-in)",
                hint: "Premier de parole en HU",
                files: {
                  "5bb": "assets/ranges/hu/5bb/SB/5bb_SB.png",
                  "10bb": "assets/ranges/hu/10bb/SB/10bb_SB.png",
                  "15bb": "assets/ranges/hu/16bb/SB/16bb_SB.png",
                  "25bb": "assets/ranges/hu/25bb/SB/25bb_SB.png"
                }
              }
            ]
          },
          {
            id: "responses",
            title: "Réponses vs BB",
            kind: "secondary",
            items: [
              {
                id: "hu_sb_vs_iso_nai",
                label: "vs Iso Non-AI",
                hint: "BB iso non all-in après notre limp",
                files: {
                  "5bb": "assets/ranges/hu/5bb/SB/5bb_SB_vs_iso_NAI.png",
                  "10bb": "assets/ranges/hu/10bb/SB/10bb_SB_vs_iso_NAI.png",
                  "15bb": "assets/ranges/hu/16bb/SB/16bb_SB_vs_iso_NAI.png",
                  "25bb": "assets/ranges/hu/25bb/SB/25bb_SB_vs_iso_NAI.png"
                }
              },
              {
                id: "hu_sb_vs_iso_ai",
                label: "vs Iso All-in",
                hint: "BB iso all-in après notre limp",
                files: {
                  "5bb": "assets/ranges/hu/5bb/SB/5bb_SB_vs_iso_AI.png",
                  "10bb": "assets/ranges/hu/10bb/SB/10bb_SB_vs_iso_AI.png",
                  "15bb": "assets/ranges/hu/16bb/SB/16bb_SB_vs_iso_AI.png",
                  "25bb": "assets/ranges/hu/25bb/SB/25bb_SB_vs_iso_AI.png"
                }
              },
              {
                id: "hu_sb_vs_3b_nai",
                label: "vs 3B Non-AI",
                hint: "BB 3-bet non all-in sur notre open",
                files: {
                  "25bb": "assets/ranges/hu/25bb/SB/25bb_SB_vs_3B_NAI.png"
                }
              },
              {
                id: "hu_sb_vs_3b_ai",
                label: "vs 3B All-in",
                hint: "BB 3-bet all-in sur notre open",
                files: {
                  "15bb": "assets/ranges/hu/16bb/SB/16bb_SB_vs_3B_AI.png",
                  "25bb": "assets/ranges/hu/25bb/SB/25bb_SB_vs_3B_AI.png"
                }
              }
            ]
          }
        ]
      },

      "BB": {
        defaultSpotId: "hu_bb_vs_limp",
        groups: [
          {
            id: "vs_sb",
            title: "Action avant moi (SB)",
            kind: "primary",
            items: [
              {
                id: "hu_bb_vs_limp",
                label: "SB Limp",
                hint: "SB complète sa blind",
                files: {
                  "5bb": "assets/ranges/hu/5bb/BB/5bb_BB_v_Limp.png",
                  "10bb": "assets/ranges/hu/10bb/BB/10bb_BB_vs_Limp.png",
                  "15bb": "assets/ranges/hu/16bb/BB/16bb_BB_vs_Limp.png",
                  "25bb": "assets/ranges/hu/25bb/BB/25bb_BB_vs_Limp.png"
                }
              },
              {
                id: "hu_bb_vs_mr",
                label: "SB Min-raise",
                hint: "SB open min-raise",
                files: {
                  "10bb": "assets/ranges/hu/10bb/BB/10bb_BB_vs_mr.png",
                  "15bb": "assets/ranges/hu/16bb/BB/16bb_BB_vs_mr.png",
                  "25bb": "assets/ranges/hu/25bb/BB/25bb_BB_vs_mr.png"
                }
              },
              {
                id: "hu_bb_vs_ai",
                label: "SB All-in",
                hint: "SB shove",
                files: {
                  "10bb": "assets/ranges/hu/10bb/BB/10bb_BB_vs_AI.png",
                  "15bb": "assets/ranges/hu/16bb/BB/16bb_BB_vs_AI.png",
                  "25bb": "assets/ranges/hu/25bb/BB/25bb_BB_vs_AI.png"
                }
              }
            ]
          }
        ]
      }
    }
  }
};
