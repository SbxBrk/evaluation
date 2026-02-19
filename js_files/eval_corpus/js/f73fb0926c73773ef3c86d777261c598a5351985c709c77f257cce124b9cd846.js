
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

}
FuzzerInjectionPoint(3);
function f2() {
FuzzerInjectionPoint(4);
    const v4 = C1 || 0.6975918451492173;
FuzzerInjectionPoint(5);
    const v5 = !v4;
FuzzerInjectionPoint(6);
    v5 && v5;
FuzzerInjectionPoint(7);
    v4 && 512;
FuzzerInjectionPoint(8);
    eval();
FuzzerInjectionPoint(9);
    return C1;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
f2();
FuzzerInjectionPoint(12);
f2();
FuzzerInjectionPoint(13);
%OptimizeMaglevOnNextCall(f2);
FuzzerInjectionPoint(14);
f2();