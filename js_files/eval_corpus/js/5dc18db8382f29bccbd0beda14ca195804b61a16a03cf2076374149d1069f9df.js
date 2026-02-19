
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
}
FuzzerInjectionPoint(3);
class C1 extends f0 {

    valueOf(a3) {
FuzzerInjectionPoint(5);
        try { a3(); } catch (e) {}
FuzzerInjectionPoint(6);
    }

}
FuzzerInjectionPoint(8);
const v5 = new C1();
FuzzerInjectionPoint(9);
function f6() {
FuzzerInjectionPoint(10);
    return v5.valueOf(f6);
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
f6();
FuzzerInjectionPoint(13);
%OptimizeMaglevOnNextCall(f6);
FuzzerInjectionPoint(14);
f6();