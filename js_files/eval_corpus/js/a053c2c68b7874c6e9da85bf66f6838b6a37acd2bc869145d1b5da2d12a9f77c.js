
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {

    return this.postMessage(83);

}

new Worker(f1, { type: "function" });

new Uint16Array(1073741824);