
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    return Uint8Array.bind(Uint8Array);
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v3 = f0();
FuzzerInjectionPoint(5);
function f4(a5, a6, a7) {
FuzzerInjectionPoint(6);
    try { a6(...a7, a6); } catch (e) {}
FuzzerInjectionPoint(7);
    function F9(a11, a12, a13) {
FuzzerInjectionPoint(8);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(9);
        this.c = v3;
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
    new F9();
FuzzerInjectionPoint(12);
    return a6;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
f4(v3, v3, v3);
FuzzerInjectionPoint(15);
const v16 = f4();
FuzzerInjectionPoint(16);
%OptimizeFunctionOnNextCall(f4);
FuzzerInjectionPoint(17);
f4(v16, v3, f0);
FuzzerInjectionPoint(18);