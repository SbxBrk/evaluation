
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    function F3(a5, a6, a7) {
FuzzerInjectionPoint(3);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
    const v8 = new F3();
FuzzerInjectionPoint(6);
    v8.f;
FuzzerInjectionPoint(7);
    v8.c = v8;
FuzzerInjectionPoint(8);
    v8.f;
FuzzerInjectionPoint(9);
    return f0;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
f0();
FuzzerInjectionPoint(12);
const v12 = f0(f0, f0);
FuzzerInjectionPoint(13);
const v13 = f0(v12, f0);
FuzzerInjectionPoint(14);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(15);
f0(v13, v12);
FuzzerInjectionPoint(16);