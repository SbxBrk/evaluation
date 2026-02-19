
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {

    this.console.trace();

    return this;

}

const v8 = new Worker(f0, { type: "function" });

v8.getMessage();