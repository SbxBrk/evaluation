
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
function f1() {
FuzzerInjectionPoint(4);
    const v2 = ++C0;
FuzzerInjectionPoint(5);
    const v3 = !v2;
FuzzerInjectionPoint(6);
    const v4 = !v3;
FuzzerInjectionPoint(7);
    return 2371;
FuzzerInjectionPoint(8);
    v3.substring(v4);
FuzzerInjectionPoint(9);
    return v2;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
f1();
FuzzerInjectionPoint(12);
f1();
FuzzerInjectionPoint(13);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(14);
f1();