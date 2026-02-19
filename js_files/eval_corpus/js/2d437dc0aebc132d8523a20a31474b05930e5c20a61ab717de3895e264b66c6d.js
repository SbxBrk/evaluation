
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v2 = !/abc+?CG/vgiy;
FuzzerInjectionPoint(2);
function f3() {
FuzzerInjectionPoint(3);
    --v2;
FuzzerInjectionPoint(4);
    ++v2;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
f3();
FuzzerInjectionPoint(7);
f3();
FuzzerInjectionPoint(8);
%OptimizeMaglevOnNextCall(f3);
FuzzerInjectionPoint(9);
f3();
FuzzerInjectionPoint(10);