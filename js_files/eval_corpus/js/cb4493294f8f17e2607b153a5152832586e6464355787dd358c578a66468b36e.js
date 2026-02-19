
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    for (let i7 = 0, i8 = 10; i7 < i8; i7++) {
FuzzerInjectionPoint(3);
        %PrepareFunctionForOptimization(Array);
FuzzerInjectionPoint(4);
        Array();
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    const v17 = Array().findIndex(f0);
FuzzerInjectionPoint(7);
    v17 - v17;
FuzzerInjectionPoint(8);
    return a1;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
const v19 = f0(f0);
FuzzerInjectionPoint(11);
v19(v19);
FuzzerInjectionPoint(12);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(13);
f0();
FuzzerInjectionPoint(14);