
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F2(a4) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    this.c = a4;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
const v5 = new F2(1);
FuzzerInjectionPoint(6);
const v6 = new F2(-2147483647);
FuzzerInjectionPoint(7);
function f8(a9, a10, a11) {
FuzzerInjectionPoint(8);
    try { a9.reduce(v5, a9); } catch (e) {}
FuzzerInjectionPoint(9);
    const v14 = Math.log10(a9);
FuzzerInjectionPoint(10);
    const v15 = v14 % v14;
FuzzerInjectionPoint(11);
    function f16(a17, a18, a19) {
FuzzerInjectionPoint(12);
        a17.caller = v14;
FuzzerInjectionPoint(13);
        return v15;
FuzzerInjectionPoint(14);
    }
FuzzerInjectionPoint(15);
    return f8;
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
const t16 = f8(Uint8Array);
FuzzerInjectionPoint(18);
const v21 = t16(v5);
FuzzerInjectionPoint(19);
%OptimizeFunctionOnNextCall(f8);
FuzzerInjectionPoint(20);
f8(-2147483647, v21, v6);
FuzzerInjectionPoint(21);