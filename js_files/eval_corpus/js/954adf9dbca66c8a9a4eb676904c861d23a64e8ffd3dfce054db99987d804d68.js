
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {

}

function f2(a3, a4, a5) {

}

const v9 = new Worker(f2, { type: "function" });

v9.onmessage = Date;