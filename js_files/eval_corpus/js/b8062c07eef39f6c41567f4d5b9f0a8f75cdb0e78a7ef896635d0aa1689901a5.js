
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v2 = new F0();
FuzzerInjectionPoint(5);
function f4() {
FuzzerInjectionPoint(6);
    const v5 = v2 !== 4n;
FuzzerInjectionPoint(7);
    v2[4] = v5;
FuzzerInjectionPoint(8);
    return v5;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
%PrepareFunctionForOptimization(f4);
FuzzerInjectionPoint(11);
%OptimizeMaglevOnNextCall(f4);
FuzzerInjectionPoint(12);
f4();
FuzzerInjectionPoint(13);