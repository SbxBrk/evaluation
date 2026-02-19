
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2(a3, a4, a5) {

    Int16Array.byteLength >>>= 65535;

    eval(f2());

    return f2;

}

new Worker(f2, { type: "function" });