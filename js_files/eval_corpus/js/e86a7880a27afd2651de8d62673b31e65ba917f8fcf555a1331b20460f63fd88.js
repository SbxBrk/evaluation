
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    return a1;

}

const v7 = new Worker(f0, { type: "function" });

const v8 = [v7];

v8.pop();

v7.postMessage(v8, v8);