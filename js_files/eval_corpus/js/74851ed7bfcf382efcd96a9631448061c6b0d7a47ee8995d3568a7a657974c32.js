
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {

    return f0;

}

const v4 = new Worker(f0, { type: "function" });

try { v4.postMessage(); } catch (e) {}