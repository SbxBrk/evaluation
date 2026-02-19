
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    const v4 = `

        function f5() {

            return f5;

        }

        async function f6(a7, a8, a9) {

            await using v11 = {};

            return f6;

        }

        class C12 extends f5 {

            constructor(a14) {

                eval = [5.0,-2.2250738585072014e-308];

            }

        }

    `;

    return eval(v4);

}

const v22 = new Worker(f0, { type: "function" });

v22.getMessage();