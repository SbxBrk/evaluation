
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {

    const v1 = `

        let v2 = -9223372036854775808n;

        v2--;

        class C4 {

            n(a6, a7) {

                with (Date) {

                }

            }

        }

    `;

    eval(v1);

    return eval;

}

const v13 = { type: "function" };

const v14 = new Worker(f0, v13);

v14.getMessage(v13, v14);