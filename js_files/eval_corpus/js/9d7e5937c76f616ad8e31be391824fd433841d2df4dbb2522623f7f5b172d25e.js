
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new SharedArrayBuffer(SharedArrayBuffer);

function f2() {

    return v1;

}

const v6 = new Worker(f2, { type: "function" });

v6.postMessage(v1);