
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    a1 >= a1;
FuzzerInjectionPoint(3);
    const v4 = {};
FuzzerInjectionPoint(4);
    const v5 = v4.constructor;
FuzzerInjectionPoint(5);
    function F6(a8, a9, a10) {
FuzzerInjectionPoint(6);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(7);
        this(v5);
FuzzerInjectionPoint(8);
        a8.compile(v4);
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    return f0;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
const v13 = f0(f0, f0);
FuzzerInjectionPoint(13);
const v14 = f0(f0, f0);
FuzzerInjectionPoint(14);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(15);
f0(v14, v13);
FuzzerInjectionPoint(16);