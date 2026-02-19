
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    const v7 = { type: "function" };

    const v8 = new Worker(Uint8Array, v7);

    function f9() {

        try { v8.postMessage(Uint8Array, v7, f0); } catch (e) {}

        return "function";

    }

    f9();

    f9();

    %OptimizeMaglevOnNextCall(f9);

    f9();

}

f0(f0, f0, f0());