
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {

    const v5 = new BigUint64Array(255);

    ("undefined").matchAll(v5);

    return a1;

}

new Worker(f0, { type: "function" });

function f12(a13, a14) {

    return "function";

}

new Worker(f12, { type: "function" });