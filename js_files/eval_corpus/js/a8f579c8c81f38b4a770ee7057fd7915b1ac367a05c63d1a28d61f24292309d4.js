
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    return f0;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function f1() {
FuzzerInjectionPoint(5);
    Math.log10(f0);
FuzzerInjectionPoint(6);
    return f1;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
const v4 = f1();
FuzzerInjectionPoint(9);
f1();
FuzzerInjectionPoint(10);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(11);
function f6() {
FuzzerInjectionPoint(12);
    return v4();
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
f6();
FuzzerInjectionPoint(15);
f6();
FuzzerInjectionPoint(16);
%OptimizeMaglevOnNextCall(f6);
FuzzerInjectionPoint(17);
f6();
FuzzerInjectionPoint(18);