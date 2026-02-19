
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    return ("function").concat("function");
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v6 = f0(f0, f0);
FuzzerInjectionPoint(5);
function f7() {
FuzzerInjectionPoint(6);
    v6.charCodeAt();
FuzzerInjectionPoint(7);
    return f7;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
f7();
FuzzerInjectionPoint(10);
f7();
FuzzerInjectionPoint(11);
%OptimizeMaglevOnNextCall(f7);
FuzzerInjectionPoint(12);
f7();
FuzzerInjectionPoint(13);