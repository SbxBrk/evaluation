
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = 0;
FuzzerInjectionPoint(2);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(3);
    return { f: v0 };
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
const v6 = f1();
FuzzerInjectionPoint(6);
const v7 = f1();
FuzzerInjectionPoint(7);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(8);
f1(v7, v6, v0);
FuzzerInjectionPoint(9);
const v9 = [1073741824];
FuzzerInjectionPoint(10);
with (11) {
FuzzerInjectionPoint(11);
    v0 -= v9;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);