
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    return f0;

}

const v6 = { type: "function" };

const v7 = new Worker(f0, v6);

v7.terminateAndWait(v7, v6, f0, Worker, "function");