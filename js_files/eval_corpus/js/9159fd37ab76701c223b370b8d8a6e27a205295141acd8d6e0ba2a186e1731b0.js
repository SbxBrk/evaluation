
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {

    Symbol.dispose;

    function f3(a4, a5) {

    }

    const v9 = new Worker(f3, { type: "function" });

    const v10 = v9.terminate;

    try { v10(); } catch (e) {}

}

f0();

f0();

%OptimizeMaglevOnNextCall(f0);

f0();