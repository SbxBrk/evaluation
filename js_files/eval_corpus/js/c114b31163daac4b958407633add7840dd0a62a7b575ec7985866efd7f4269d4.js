
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
function f2() {
FuzzerInjectionPoint(4);
    for (let v3 = 0; v3 < 5; v3++) {
FuzzerInjectionPoint(5);
        v3 % v3;
FuzzerInjectionPoint(6);
        class C5 {

        }
FuzzerInjectionPoint(8);
        try { C5.apply(C0, Uint8ClampedArray); } catch (e) {}
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    return C0;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
f2();
FuzzerInjectionPoint(13);
f2();
FuzzerInjectionPoint(14);
%OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(15);
f2();