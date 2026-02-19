
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = /a{0}[\c~]NCzja\Bbfoo(?!bar)baz*/mdgy;
FuzzerInjectionPoint(2);
function f1() {
FuzzerInjectionPoint(3);
    ++v0;
FuzzerInjectionPoint(4);
    v0 = 4;
FuzzerInjectionPoint(5);
    return 4;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
f1();
FuzzerInjectionPoint(8);
f1();
FuzzerInjectionPoint(9);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(10);
f1();
FuzzerInjectionPoint(11);