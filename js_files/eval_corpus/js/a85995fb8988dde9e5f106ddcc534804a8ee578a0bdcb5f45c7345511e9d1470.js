
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = Date();
FuzzerInjectionPoint(2);
class C3 extends v1.constructor {

}
FuzzerInjectionPoint(4);
function f4() {
FuzzerInjectionPoint(5);
    class C5 extends C3 {

    }
FuzzerInjectionPoint(7);
    const v6 = new C5();
FuzzerInjectionPoint(8);
    v6.length;
FuzzerInjectionPoint(9);
    v6.length;
FuzzerInjectionPoint(10);
    return v1;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
f4();
FuzzerInjectionPoint(13);
f4();
FuzzerInjectionPoint(14);
%OptimizeMaglevOnNextCall(f4);
FuzzerInjectionPoint(15);
f4();