
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = Uint8Array.bind(Uint8Array);
FuzzerInjectionPoint(2);
function f2(a3, a4, a5) {
FuzzerInjectionPoint(3);
    function F6(a8, a9, a10) {
FuzzerInjectionPoint(4);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(5);
        this.c = v1;
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    const v11 = new F6(a4, a4, Uint8Array);
FuzzerInjectionPoint(8);
    try { v11.c(); } catch (e) {}
FuzzerInjectionPoint(9);
    return F6;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
const v13 = f2(Uint8Array, v1, Uint8Array);
FuzzerInjectionPoint(12);
const v14 = f2(v13, Uint8Array, Uint8Array);
FuzzerInjectionPoint(13);
%OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(14);
f2(v14, v14, v13);
FuzzerInjectionPoint(15);