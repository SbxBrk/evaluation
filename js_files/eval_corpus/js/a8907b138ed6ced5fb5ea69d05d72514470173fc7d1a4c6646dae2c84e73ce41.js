
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = `

    function f1(a2, a3, a4) {

        const v11 = {

            m(a6, a7, a8) {

                const v9 = \`

                    /\u{12345}\u{23456}/dvi;

                \`;

                return a4;

            },

        };

        return f1;

    }

    new Worker(f1, { type: "function" });

`;

eval(v0);