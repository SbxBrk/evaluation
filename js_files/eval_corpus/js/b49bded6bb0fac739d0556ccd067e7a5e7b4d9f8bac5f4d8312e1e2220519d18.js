
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {

    f0 = a1;

    const v2 = %WasmArray();

    return f0;

}

new Worker(f0, { type: "function" });