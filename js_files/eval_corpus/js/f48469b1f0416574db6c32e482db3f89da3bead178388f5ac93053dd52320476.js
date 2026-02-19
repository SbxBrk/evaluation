
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C3 extends Date().constructor {

}
FuzzerInjectionPoint(3);
function f4() {
FuzzerInjectionPoint(4);
    class C5 extends C3 {

    }
FuzzerInjectionPoint(6);
    const v6 = new C5();
FuzzerInjectionPoint(7);
    v6.length;
FuzzerInjectionPoint(8);
    return C5;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
f4();
FuzzerInjectionPoint(11);
f4();
FuzzerInjectionPoint(12);
%OptimizeMaglevOnNextCall(f4);
FuzzerInjectionPoint(13);
f4();