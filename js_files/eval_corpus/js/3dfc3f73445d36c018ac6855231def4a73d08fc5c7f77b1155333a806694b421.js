
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = 10;

function f1(a2, a3, a4) {

    const v7 = Math.trunc(v0--);

    eval();

    return v7;

}

new Worker(f1, { type: "function" });