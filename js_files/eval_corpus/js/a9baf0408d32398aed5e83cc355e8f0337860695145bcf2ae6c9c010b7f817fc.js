
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    class C1 {

    }
FuzzerInjectionPoint(4);
    function f2(a3) {
FuzzerInjectionPoint(5);
        a3 - a3;
FuzzerInjectionPoint(6);
        let v5 = a3 / a3;
FuzzerInjectionPoint(7);
        return v5--;
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    try { f2(C1); } catch (e) {}
FuzzerInjectionPoint(10);
    f2();
FuzzerInjectionPoint(11);
    return C1;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
f0();
FuzzerInjectionPoint(14);
f0();
FuzzerInjectionPoint(15);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(16);
f0();