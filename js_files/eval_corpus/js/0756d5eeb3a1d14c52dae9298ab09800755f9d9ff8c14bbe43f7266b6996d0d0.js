
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    for (let v4 = 0; v4 < 5; v4++) {

        function f5(a6, a7, a8) {

            const v11 = Array(43280);

            const v12 = { __proto__: v11 };

            return a8;

        }

        f5();

        f5.call();

    }

    return a1;

}

const v18 = new Worker(f0, { type: "function" });

v18.getMessage();