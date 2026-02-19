
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {

    try { this.getMessage(); } catch (e) {}

    !this;

    let v5;

    try { v5 = this.postMessage(83); } catch (e) {}

    v5 ?? v5;

}

const v10 = new Worker(f1, { type: "function" });

v10[Symbol.toPrimitive] = f1;

v10 != 512;