
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    for (let v4 = 0; v4 < 5; v4++) {

        function f5(a6, a7, a8) {

            const v11 = 10830 != undefined;

            undefined === v11 ? undefined : v11;

            return undefined;

        }

        f5(a2, a1, f0);

        f5();

    }

    return a2;

}

const v20 = new Worker(f0, { type: "function" });

v20.getMessage();