
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {

    this.postMessage(83);

    return f1;

}

new Worker(f1, { type: "function" });

function f8(a9, a10, a11) {

    return f8;

}

new Worker(f8, { type: "function" });