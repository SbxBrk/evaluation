
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    for (let v4 = 0; v4 < 5; v4++) {

        const v5 = { 3947: a1 };

        function f6(a7) {

            return a7;

        }

        for (const v8 in f6) {

        }

    }

    return a3;

}

const v12 = new Worker(f0, { type: "function" });

v12.getMessage();