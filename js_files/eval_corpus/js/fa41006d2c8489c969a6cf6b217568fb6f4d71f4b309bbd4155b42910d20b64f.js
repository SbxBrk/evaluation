
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = 1000000000000.0;

function f1(a2, a3, a4) {

    a3.__proto__;

    v0 &&= a2;

    return a4;

}

new Worker(f1, { type: "function" });