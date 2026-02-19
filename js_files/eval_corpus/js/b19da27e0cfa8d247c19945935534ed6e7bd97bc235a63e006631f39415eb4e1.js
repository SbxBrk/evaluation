
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    const v5 = new Map(a1);

    const v6 = v5.values();

    function f7(a8, a9) {

        return a9;

    }

    v6[Symbol.iterator] = f7;

    return f0;

}

const v15 = new Worker(f0, { type: "function" });

v15.getMessage();