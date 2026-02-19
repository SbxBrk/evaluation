
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    for (let v4 = 0; v4 < 50; v4++) {

        const v7 = new BigUint64Array(1000);

        gc({ execution: "async", type: "minor" });

        function f13() {

            return BigUint64Array;

        }

        const t7 = f13.constructor;

        t7(v7);

    }

    return a2;

}

const v19 = new Worker(f0, { type: "function" });

v19.getMessage();