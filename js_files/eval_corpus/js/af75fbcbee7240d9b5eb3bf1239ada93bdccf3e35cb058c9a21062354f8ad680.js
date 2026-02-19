
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [-14,1073741824,-6,-9007199254740991,-296689230,1073741824];
FuzzerInjectionPoint(2);
function f2(a3, a4, a5) {
FuzzerInjectionPoint(3);
    for (let i8 = 0, i9 = 4294967296; (i9 % -1268938823) >> v1, i8;) {
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
    return a3;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
const v16 = f2(v1, f2, v1);
FuzzerInjectionPoint(8);
f2(v16, f2, v16);
FuzzerInjectionPoint(9);
%OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(10);
f2();
FuzzerInjectionPoint(11);