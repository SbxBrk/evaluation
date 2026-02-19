
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    const v18 = {

        toString(a5, a6, a7, a8) {

            function f9(a10, a11, a12, a13) {

                ({ ...this }).testRunner.quit();

                return a11;

            }

            f9();

            return a3;

        },

    };

    return v18.toString(a3, a1, f0, v18);

}

const v23 = new Worker(f0, { type: "function" });

v23.getMessage();