
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 extends Uint32Array {

}
FuzzerInjectionPoint(3);
function f2(a3, a4, a5) {
FuzzerInjectionPoint(4);
    function f6(a7, a8, a9) {
FuzzerInjectionPoint(5);
        for (let v10 = 0; v10 < 5; v10++) {
FuzzerInjectionPoint(6);
            try { C1.includes(); } catch (e) {}
FuzzerInjectionPoint(7);
            a7 = C1;
FuzzerInjectionPoint(8);
            "p" + v10;
FuzzerInjectionPoint(9);
        }
FuzzerInjectionPoint(10);
        return a5;
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    f6();
FuzzerInjectionPoint(13);
    return C1;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
f2(Uint32Array, f2, C1);
FuzzerInjectionPoint(16);
f2();
FuzzerInjectionPoint(17);
%OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(18);
f2();