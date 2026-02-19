
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = /(x)(x)(x)\1*/msgi;
FuzzerInjectionPoint(2);
const v2 = new Float32Array();
FuzzerInjectionPoint(3);
function f3() {
FuzzerInjectionPoint(4);
    function F4(a6) {
FuzzerInjectionPoint(5);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    function f7(a8, a9) {
FuzzerInjectionPoint(8);
        const v10 = { 255: v2, f: F4 };
FuzzerInjectionPoint(9);
        return arguments;
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
    try { f7(Float32Array, v0); } catch (e) {}
FuzzerInjectionPoint(12);
    return f7;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
f3();
FuzzerInjectionPoint(15);
f3();
FuzzerInjectionPoint(16);
%OptimizeMaglevOnNextCall(f3);
FuzzerInjectionPoint(17);
f3();
FuzzerInjectionPoint(18);