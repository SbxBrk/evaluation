
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {

    const v6 = new Worker(f0, { type: "function" });

    v6.onmessage = v6;

    return v6;

}

f0();

f0();