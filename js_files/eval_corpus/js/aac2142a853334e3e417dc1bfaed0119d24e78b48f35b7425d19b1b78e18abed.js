
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    return -1188967861;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
let v2 = /a{0}[\c~]NCzja\Bbfoo(?!bar)baz*/mdgy;
FuzzerInjectionPoint(5);
v2.toString = f1;
FuzzerInjectionPoint(6);
function f3() {
FuzzerInjectionPoint(7);
    ++v2;
FuzzerInjectionPoint(8);
    v2 = 4;
FuzzerInjectionPoint(9);
    return v2;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
f3();
FuzzerInjectionPoint(12);
f3();
FuzzerInjectionPoint(13);
%OptimizeMaglevOnNextCall(f3);
FuzzerInjectionPoint(14);
f3();
FuzzerInjectionPoint(15);