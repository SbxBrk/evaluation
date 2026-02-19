
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = -2.0;
FuzzerInjectionPoint(2);
function f1() {
FuzzerInjectionPoint(3);
    const v3 = v0--;
FuzzerInjectionPoint(4);
    const v4 = -v3;
FuzzerInjectionPoint(5);
    const v5 = v3 && v0;
FuzzerInjectionPoint(6);
    Math.sqrt(v3);
FuzzerInjectionPoint(7);
    return v5 && v4;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
f1();
FuzzerInjectionPoint(10);
f1();
FuzzerInjectionPoint(11);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(12);
f1();
FuzzerInjectionPoint(13);