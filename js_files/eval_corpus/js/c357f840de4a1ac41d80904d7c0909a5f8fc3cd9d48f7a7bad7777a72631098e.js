
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    f0 *= a2;

    function f4(a5, a6, a7, a8) {

        return f0;

    }

    function* f10(a11, a12, a13, a14) {

        f4(new.target);

        return f0;

    }

    f10(f0, a2, f0, f0);

    function f17(a18) {

        return f0;

    }

    return f0;

}

new Worker(f0, { type: "function" });