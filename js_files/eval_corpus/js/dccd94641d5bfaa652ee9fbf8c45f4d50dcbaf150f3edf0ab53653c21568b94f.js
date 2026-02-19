
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F2(a4, a5, a6, a7) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    const v10 = ("undefined").constructor;
FuzzerInjectionPoint(4);
    function f11(a12, a13) {
FuzzerInjectionPoint(5);
        return -4294967297;
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    v10[Symbol.toPrimitive] = f11;
FuzzerInjectionPoint(8);
    v10.fromCharCode(1, 4294967296, F2, a7, v10).localeCompare();
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
function f19(a20, a21) {
FuzzerInjectionPoint(11);
    return 3953;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
F2.toString = f19;
FuzzerInjectionPoint(14);
new F2(F2, 3953, 4294967296, 3953);
FuzzerInjectionPoint(15);