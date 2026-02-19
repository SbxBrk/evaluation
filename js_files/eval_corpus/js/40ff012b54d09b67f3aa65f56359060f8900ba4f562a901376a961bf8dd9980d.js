
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F1(a3, a4) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    this.c = BigUint64Array;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
const v5 = new F1(F1, BigUint64Array);
FuzzerInjectionPoint(6);
function f6(a7) {
FuzzerInjectionPoint(7);
    function f8(a9, a10) {
FuzzerInjectionPoint(8);
        const v11 = a9.c;
FuzzerInjectionPoint(9);
        try { v11(); } catch (e) {}
FuzzerInjectionPoint(10);
        a9.apply();
FuzzerInjectionPoint(11);
        return F1;
FuzzerInjectionPoint(12);
    }
FuzzerInjectionPoint(13);
    try {
FuzzerInjectionPoint(14);
        f8(v5);
FuzzerInjectionPoint(15);
    } catch(e16) {
FuzzerInjectionPoint(16);
    }
FuzzerInjectionPoint(17);
    new Promise(f8);
FuzzerInjectionPoint(18);
    return F1;
FuzzerInjectionPoint(19);
}
FuzzerInjectionPoint(20);
f6();
FuzzerInjectionPoint(21);
f6(F1);
FuzzerInjectionPoint(22);
%OptimizeFunctionOnNextCall(f6);
FuzzerInjectionPoint(23);
f6(BigUint64Array);
FuzzerInjectionPoint(24);