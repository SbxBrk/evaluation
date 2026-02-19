
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
function f1(a2) {
FuzzerInjectionPoint(4);
    class C4 extends constructor {

    }
FuzzerInjectionPoint(6);
    const v5 = new C4();
FuzzerInjectionPoint(7);
    v5.length = C0;
FuzzerInjectionPoint(8);
    v5.length = constructor;
FuzzerInjectionPoint(9);
    return constructor;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
f1();
FuzzerInjectionPoint(12);
const v7 = f1(C0);
FuzzerInjectionPoint(13);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(14);
f1(v7);