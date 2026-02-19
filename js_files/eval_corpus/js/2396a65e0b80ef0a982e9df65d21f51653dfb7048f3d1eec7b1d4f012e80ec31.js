
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [1,9007199254740990,-1024,1073741824,7,-1313372908,536870912];
FuzzerInjectionPoint(2);
function f1(a2, a3) {
FuzzerInjectionPoint(3);
    return Number.isInteger(Number) || a3;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
function f7(a8, a9, a10) {
FuzzerInjectionPoint(6);
    v0.map(f1);
FuzzerInjectionPoint(7);
    return f1;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
const v12 = f7(f7, f1, v0);
FuzzerInjectionPoint(10);
f7();
FuzzerInjectionPoint(11);
%OptimizeFunctionOnNextCall(f7);
FuzzerInjectionPoint(12);
f7(v12, f7, v0);
FuzzerInjectionPoint(13);