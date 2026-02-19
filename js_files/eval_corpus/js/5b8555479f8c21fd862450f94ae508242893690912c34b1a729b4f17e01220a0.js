
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    function f4(a5, a6, a7) {

        f4 = f0;

        throw f0;

        return a5;

    }

    return a3;

}

new Worker(f0, { type: "function" });