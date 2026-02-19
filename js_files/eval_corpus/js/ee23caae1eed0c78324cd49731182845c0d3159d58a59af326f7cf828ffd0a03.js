
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}

function f1(a2, a3) {

    C0.onmessage = this;

    BigUint64Array.f = BigUint64Array;

    return a3;

}

new Worker(f1, { type: "function" });