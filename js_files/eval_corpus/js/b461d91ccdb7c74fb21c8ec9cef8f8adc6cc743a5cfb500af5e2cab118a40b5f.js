
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    const v3 = {};
FuzzerInjectionPoint(3);
    function F4(a6, a7, a8) {
FuzzerInjectionPoint(4);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    const v9 = new F4();
FuzzerInjectionPoint(7);
    const t6 = v9.constructor;
FuzzerInjectionPoint(8);
    const v11 = new t6();
FuzzerInjectionPoint(9);
    v11.a = v3;
FuzzerInjectionPoint(10);
    v11.propertyIsEnumerable();
FuzzerInjectionPoint(11);
    v11.a = v11;
FuzzerInjectionPoint(12);
    return v11;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
const v13 = f0(f0, f0);
FuzzerInjectionPoint(15);
const v14 = f0();
FuzzerInjectionPoint(16);
f0(v13, v14);
FuzzerInjectionPoint(17);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(18);
f0(v14, v14);
FuzzerInjectionPoint(19);