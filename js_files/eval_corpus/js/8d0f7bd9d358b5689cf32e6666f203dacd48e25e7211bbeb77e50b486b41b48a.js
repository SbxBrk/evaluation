
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {

    const v1 = [9007199254740990,-9007199254740990,256];

    f0(v1, {});

    return f0;

}

new Worker(f0, { type: "function" });