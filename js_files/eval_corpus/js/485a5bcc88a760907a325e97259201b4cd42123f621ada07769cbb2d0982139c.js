
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {

    try { this.getMessage(); } catch (e) {}

    this.postMessage(83);

    return 83;

}

const v8 = new Worker(f1, { type: "function" });

v8[Symbol.toPrimitive] = f1;

v8 != 512;