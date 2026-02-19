
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = ("deleteProperty")[256];
FuzzerInjectionPoint(2);
class C4 extends WeakSet {

}
FuzzerInjectionPoint(4);
function f5(a6) {
FuzzerInjectionPoint(5);
    const v7 = v1 << 3;
FuzzerInjectionPoint(6);
    class C8 {

    }
FuzzerInjectionPoint(8);
    return v7;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
C4.constructor = f5;
FuzzerInjectionPoint(11);
function f9(a10, a11, a12) {
FuzzerInjectionPoint(12);
    const t11 = C4.constructor;
FuzzerInjectionPoint(13);
    t11();
FuzzerInjectionPoint(14);
    return WeakSet;
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
f9(WeakSet, f5, C4);
FuzzerInjectionPoint(17);
f9();
FuzzerInjectionPoint(18);
%OptimizeFunctionOnNextCall(f9);
FuzzerInjectionPoint(19);
f9();