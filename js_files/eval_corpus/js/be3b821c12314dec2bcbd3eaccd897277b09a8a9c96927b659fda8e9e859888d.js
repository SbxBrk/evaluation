
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    function f1(a2) {
FuzzerInjectionPoint(3);
        return a2;
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
    function F4(a6, a7) {
FuzzerInjectionPoint(6);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(7);
        this.f = f1;
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    const v8 = Math.cbrt(f0);
FuzzerInjectionPoint(10);
    const v10 = new BigInt64Array();
FuzzerInjectionPoint(11);
    v8 ** f1;
FuzzerInjectionPoint(12);
    return v10;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
f0();
FuzzerInjectionPoint(15);
f0();
FuzzerInjectionPoint(16);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(17);
f0();
FuzzerInjectionPoint(18);