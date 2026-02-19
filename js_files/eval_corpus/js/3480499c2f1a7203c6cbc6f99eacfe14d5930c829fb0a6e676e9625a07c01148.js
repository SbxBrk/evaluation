
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {

    return a1;

}

const v5 = { type: "function" };

const v6 = new Worker(f0, v5);

const v7 = v6.terminate;

try { new v7(f0, "function", v5, Worker); } catch (e) {}

Array(122).indexOf();