
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = 2147483647;
FuzzerInjectionPoint(2);
v0--;
FuzzerInjectionPoint(3);
function f2(a3, a4, a5) {
FuzzerInjectionPoint(4);
    v0 > v0;
FuzzerInjectionPoint(5);
    return a5;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
const v7 = f2();
FuzzerInjectionPoint(8);
const v8 = f2(v0, v7, v7);
FuzzerInjectionPoint(9);
%OptimizeMaglevOnNextCall(f2);
FuzzerInjectionPoint(10);
f2(v0, v8, v8);
FuzzerInjectionPoint(11);