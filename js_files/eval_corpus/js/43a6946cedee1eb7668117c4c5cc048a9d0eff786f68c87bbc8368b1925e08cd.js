
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
function f1() {
FuzzerInjectionPoint(4);
    const v2 = f1 << C0;
FuzzerInjectionPoint(5);
    const v3 = v2 + v2;
FuzzerInjectionPoint(6);
    class C4 {

    }
FuzzerInjectionPoint(8);
    v3 - v3;
FuzzerInjectionPoint(9);
    return f1;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
f1();
FuzzerInjectionPoint(12);
%OptimizeMaglevOnNextCall(f1());
FuzzerInjectionPoint(13);
f1();