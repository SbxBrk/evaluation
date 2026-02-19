
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    function f6(a7) {

        Uint16Array.__proto__ = Uint8Array;

        return a7;

    }

    f6(f0);

    f6();

    %OptimizeFunctionOnNextCall(f6);

    f6(a3);

    return f0;

}

const v14 = new Worker(f0, { type: "function" });

v14.getMessage();