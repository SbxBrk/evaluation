
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    f0 &= a1;

    function f4(a5) {

        return a1;

    }

    if (f4) {

        ~-1.015069023920018e+308;

    } else {

    }

    return a3;

}

new Worker(f0, { type: "function" });