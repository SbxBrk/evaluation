
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    for (let v4 = 0; v4 < 5; v4++) {

        function f5(a6, a7, a8) {

            function f9() {

                return f0;

            }

            async function f10(a11, a12, a13) {

                const t7 = a13.constructor;

                t7();

                return a11;

            }

            f10(f9, f9, f10);

        }

        f5(a1, f5(a1, f5(f0, a3, a2), f5), f0);

    }

    return a2;

}

const v22 = { type: "function" };

const v23 = new Worker(f0, v22);

v23.getMessage("function", "function", v22, f0);