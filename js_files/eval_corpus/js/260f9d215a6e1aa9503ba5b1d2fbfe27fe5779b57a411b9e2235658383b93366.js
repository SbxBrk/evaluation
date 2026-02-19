
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v2 = !/abc+?CG/vgiy;
FuzzerInjectionPoint(2);
function f3() {
FuzzerInjectionPoint(3);
    const v4 = [536870912,4];
FuzzerInjectionPoint(4);
    v4[7] = undefined;
FuzzerInjectionPoint(5);
    v4[7] = v4;
FuzzerInjectionPoint(6);
    const v5 = --v2;
FuzzerInjectionPoint(7);
    v4[7];
FuzzerInjectionPoint(8);
    return v5;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
f3();
FuzzerInjectionPoint(11);
f3();
FuzzerInjectionPoint(12);
%OptimizeMaglevOnNextCall(f3);
FuzzerInjectionPoint(13);
f3();
FuzzerInjectionPoint(14);