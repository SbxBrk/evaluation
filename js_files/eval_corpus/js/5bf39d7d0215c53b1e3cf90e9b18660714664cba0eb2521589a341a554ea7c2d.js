
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2() {
FuzzerInjectionPoint(2);
    const v4 = new Uint32Array(151);
FuzzerInjectionPoint(3);
    const v5 = v4[127];
FuzzerInjectionPoint(4);
    v4.return = v5;
FuzzerInjectionPoint(5);
    new Float64Array();
FuzzerInjectionPoint(6);
    function F8(a10, a11, a12) {
FuzzerInjectionPoint(7);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    try { F8(Uint32Array, "n", v5); } catch (e) {}
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
f2();
FuzzerInjectionPoint(12);
f2();
FuzzerInjectionPoint(13);
%OptimizeMaglevOnNextCall(f2);
FuzzerInjectionPoint(14);
f2();
FuzzerInjectionPoint(15);