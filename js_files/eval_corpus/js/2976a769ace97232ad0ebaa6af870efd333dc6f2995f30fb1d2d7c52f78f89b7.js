
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = `

    function f1(a2, a3, a4) {

        new Int8Array(178088607);

        class C8 {

            constructor(a10) {

                function f11() {

                    return f11;

                }

            }

        }

        const t10 = C8.constructor;

        t10(C8);

        return v0;

    }

    new Worker(f1, { type: "function" });

`;

eval(v0).getMessage();