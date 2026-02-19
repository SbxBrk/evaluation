
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {

    function f5(a6, a7, a8) {

        return a7;

    }

    new Worker(f5, { type: "function" });

    ("NO").includes();

    return f1;

}

f1();

f1(f1, f1, f1);

%OptimizeFunctionOnNextCall(f1);

f1();