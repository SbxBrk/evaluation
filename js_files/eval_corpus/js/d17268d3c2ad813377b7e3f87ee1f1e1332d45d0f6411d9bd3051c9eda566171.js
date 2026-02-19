
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {

    return a2;

}

const v6 = new Worker(f0, { type: "function" });

function f7() {

    return v6.onmessage;

}

f7();

f7();

%OptimizeMaglevOnNextCall(f7);

f7();