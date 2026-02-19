
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = 0;
FuzzerInjectionPoint(2);
const v1 = v0--;
FuzzerInjectionPoint(3);
function f2(a3, a4, a5) {
FuzzerInjectionPoint(4);
    return { f: v0 };
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
const v7 = f2(v0, v0, f2);
FuzzerInjectionPoint(7);
f2();
FuzzerInjectionPoint(8);
%OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(9);
f2(v0, v7, v1);
FuzzerInjectionPoint(10);
const v10 = [1073741824];
FuzzerInjectionPoint(11);
with (11) {
FuzzerInjectionPoint(12);
    v0 -= v10;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);