
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [0.47449828759740453];
FuzzerInjectionPoint(2);
/abc?/musg;
FuzzerInjectionPoint(3);
function f5(a6, a7) {
FuzzerInjectionPoint(4);
    ({ ...BigInt64Array, __proto__: v0, 105: a6 })[105];
FuzzerInjectionPoint(5);
    function F10(a12, a13, a14) {
FuzzerInjectionPoint(6);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    const v15 = new F10();
FuzzerInjectionPoint(9);
    v15.c = v15;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
f5();
FuzzerInjectionPoint(12);
f5();
FuzzerInjectionPoint(13);
%OptimizeMaglevOnNextCall(f5);
FuzzerInjectionPoint(14);
f5();
FuzzerInjectionPoint(15);