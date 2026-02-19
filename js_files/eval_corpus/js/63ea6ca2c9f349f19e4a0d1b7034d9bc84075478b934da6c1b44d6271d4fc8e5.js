
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = `

    function f1(a2, a3, a4) {

        const v9 = {

            valueOf(a6, a7) {

                /\ud808\udf45*/musiy;

                return a2;

            },

        };

        return a3;

    }

    new Worker(f1, { type: "function" });

`;

eval(v0);