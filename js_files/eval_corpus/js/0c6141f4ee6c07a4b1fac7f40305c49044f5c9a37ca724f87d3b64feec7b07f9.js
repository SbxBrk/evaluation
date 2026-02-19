
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {

    return f0;

}

const v5 = { type: "function" };

const v6 = new Worker(f0, v5);

const v7 = v6.terminate;

function f8(a9, a10) {

    try { v7(); } catch (e) {}

    return a9;

}

f8(f8, f8);

f8();

%OptimizeFunctionOnNextCall(f8);

f8(v7, v5);