
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {

    const v4 = Uint8ClampedArray();

    class C5 {

    }

    with (Symbol) {

        typeof C5;

    }

    return v4;

}

new Worker(f0, { type: "function" });