
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F3(a5, a6, a7, a8) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    const v11 = ("undefined").constructor;
FuzzerInjectionPoint(4);
    function f12(a13, a14) {
FuzzerInjectionPoint(5);
        return -4294967297;
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    v11[Symbol.toPrimitive] = f12;
FuzzerInjectionPoint(8);
    v11.fromCharCode(1, 4294967296, F3, a8, v11).localeCompare();
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
function f20(a21, a22) {
FuzzerInjectionPoint(11);
    return 3953;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
F3.toString = f20;
FuzzerInjectionPoint(14);
new F3(F3, 257, 4294967296, 257);
FuzzerInjectionPoint(15);