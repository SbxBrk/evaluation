
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
class C1 {

}
FuzzerInjectionPoint(5);
function f2() {
FuzzerInjectionPoint(6);
    try {
FuzzerInjectionPoint(7);
        `number${C0}pI`;
FuzzerInjectionPoint(8);
        C1.trimEnd();
FuzzerInjectionPoint(9);
    } catch(e5) {
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
    return C0;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
f2();
FuzzerInjectionPoint(14);
f2();
FuzzerInjectionPoint(15);
%OptimizeMaglevOnNextCall(f2);
FuzzerInjectionPoint(16);
f2();