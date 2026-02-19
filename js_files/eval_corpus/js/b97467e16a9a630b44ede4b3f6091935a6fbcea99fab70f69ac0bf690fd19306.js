
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {

    const v1 = `

        try {

            function f2(a3, a4) {

                return a4;

            }

        } catch(e5) {

        }

    `;

    eval(v1);

    for (let v8 = 0; v8 < 25; v8++) {

        function f9(a10, a11, a12) {

            return a11;

        }

    }

    return eval;

}

const v16 = new Worker(f0, { type: "function" });

v16.getMessage();