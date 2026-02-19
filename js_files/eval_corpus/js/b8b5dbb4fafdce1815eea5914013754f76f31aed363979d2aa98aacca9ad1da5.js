
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {

    return f0;

}

const v6 = new Worker(f0, { type: "function" });

function f7(a8) {

    const v9 = { ...v6 };

    return f7;

}

f7();

f7();

%OptimizeFunctionOnNextCall(f7);

f7();