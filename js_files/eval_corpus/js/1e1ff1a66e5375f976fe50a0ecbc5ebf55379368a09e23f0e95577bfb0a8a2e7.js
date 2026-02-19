
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-14,1073741824,-6,-9007199254740991,-296689230,1073741824];
FuzzerInjectionPoint(2);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(3);
    for (let i7 = 0, i8 = 4294967296; (i8 % i8) >> v0, i7;) {
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
    return v0;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
const v15 = f1();
FuzzerInjectionPoint(8);
const v16 = f1(v15, f1, v15);
FuzzerInjectionPoint(9);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(10);
f1(v16, v0, f1);
FuzzerInjectionPoint(11);