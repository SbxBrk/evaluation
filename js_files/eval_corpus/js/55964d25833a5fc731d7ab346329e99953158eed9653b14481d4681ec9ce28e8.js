
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {

    return a2;

}

const v5 = { type: "function" };

const v6 = new Worker(f0, v5);

function f7(a8, a9) {

    try {

        v6.postMessage();

    } catch(e11) {

    }

    return a9;

}

f7("function", f7(Worker, v5));

%OptimizeFunctionOnNextCall(f7);

f7(Worker, f0);