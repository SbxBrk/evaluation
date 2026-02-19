
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {

    function f1(a2, a3, a4) {

        return a3;

    }

    const v8 = new Worker(f1, { type: "function" });

    v8.getMessage(f1, f0);

    return Worker;

}

f0();

f0();

%OptimizeMaglevOnNextCall(f0);

f0();