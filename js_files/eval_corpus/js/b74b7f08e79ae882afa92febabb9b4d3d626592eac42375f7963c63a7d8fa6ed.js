
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}

function f1(a2, a3) {

    Uint16Array.from(Uint16Array, C0, Uint16Array, C0);

    C0.constructor;

    return f1;

}

new Worker(f1, { type: "function" });