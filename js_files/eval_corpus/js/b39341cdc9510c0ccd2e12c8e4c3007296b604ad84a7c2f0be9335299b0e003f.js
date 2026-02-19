
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {

    return a1;

}

const v6 = new Worker(f0, { type: "function" });

const v7 = v6.terminateAndWait;

try { new v7(); } catch (e) {}