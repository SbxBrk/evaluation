
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {

    return f0;

}

const v6 = new Worker(f0, { type: "function" });

function f7() {

    for (let v8 = 0; v8 < 5; v8++) {

        v6.terminateAndWait();

    }

    return v6;

}

f7();

f7();

%OptimizeMaglevOnNextCall(f7);

f7();