
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2(a3, a4, a5) {
FuzzerInjectionPoint(2);
    a3 <= a3;
FuzzerInjectionPoint(3);
    a5--;
FuzzerInjectionPoint(4);
    const v11 = {

        [a3](a9, a10) {
FuzzerInjectionPoint(6);
        },

    };
FuzzerInjectionPoint(8);
    return a3;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
f2();
FuzzerInjectionPoint(11);
f2(BigUint64Array, Int32Array, "23967842");
FuzzerInjectionPoint(12);
%OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(13);
f2();