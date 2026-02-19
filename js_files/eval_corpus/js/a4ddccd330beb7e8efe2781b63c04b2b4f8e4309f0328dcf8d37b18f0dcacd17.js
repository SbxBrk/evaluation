
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = 128;
FuzzerInjectionPoint(2);
const v1 = v0++;
FuzzerInjectionPoint(3);
let v2 = 2147483647;
FuzzerInjectionPoint(4);
v2--;
FuzzerInjectionPoint(5);
function f4(a5, a6, a7) {
FuzzerInjectionPoint(6);
    v2 = v0;
FuzzerInjectionPoint(7);
    return v1;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
f4(v2, v1, v1);
FuzzerInjectionPoint(10);
f4();
FuzzerInjectionPoint(11);
%OptimizeMaglevOnNextCall(f4);
FuzzerInjectionPoint(12);
f4();
FuzzerInjectionPoint(13);