
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {

    f0 = a1;

    (-4) ** a1;

    function f4(a5) {

        return f0;

    }

    return f0;

}

new Worker(f0, { type: "function" });