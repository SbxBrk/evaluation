
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    return a2;

}

const v6 = { type: "function" };

const v7 = new Worker(f0, v6);

v7.terminate();

v7.postMessage([v6]);