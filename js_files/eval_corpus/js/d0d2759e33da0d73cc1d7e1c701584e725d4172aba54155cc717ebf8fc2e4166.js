
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    for (let v4 = 0; v4 < 5; v4++) {

        function f5(a6, a7, a8) {

            const v11 = 10830 != undefined;

            const v13 = undefined === v11;

            function f14(a15, a16, a17, a18) {

                return a18;

            }

            v13 ? undefined : v11;

            return v4;

        }

        f5(a1, f5(), a3);

    }

    return a2;

}

const v25 = new Worker(f0, { type: "function" });

v25.getMessage();