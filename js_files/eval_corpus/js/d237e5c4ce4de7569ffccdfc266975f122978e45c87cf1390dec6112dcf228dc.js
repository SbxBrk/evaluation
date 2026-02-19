
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v1 = [f0,f0,f0];
FuzzerInjectionPoint(3);
    const v2 = { __proto__: v1 };
FuzzerInjectionPoint(4);
    const v3 = v2.lastIndexOf(v2, f0, v2, v2, v2);
FuzzerInjectionPoint(5);
    function F4(a6, a7, a8, a9) {
FuzzerInjectionPoint(6);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    const v10 = new F4(v1, v3, v1, f0);
FuzzerInjectionPoint(9);
    v10.constructor;
FuzzerInjectionPoint(10);
    return f0;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
f0();
FuzzerInjectionPoint(13);
f0();
FuzzerInjectionPoint(14);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(15);
f0();
FuzzerInjectionPoint(16);