
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {

    for (let v5 = 0; v5 < 5; v5++) {

        const v6 = [-330921396];

        async function* f7(a8, a9) {

            yield* -128;

            yield* v6;

            return a9;

        }

        try {

            function F10(a12, a13, a14, a15) {

                if (!new.target) { throw 'must be called with new'; }

            }

            function f16(a17, a18, a19) {

                eval();

                for (let i = 0; i < 5; i++) {

                    typeof F10;

                }

                return a4;

            }

            f16(f16, f7, -128);

        } catch(e24) {

            function f25(a26, a27, a28) {

                return a27;

            }

        }

    }

    return f1;

}

const v32 = new Worker(f1, { type: "function" });

v32.getMessage(v32);