
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F3(a5, a6, a7, a8) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    ("undefined").constructor.fromCharCode(1, 4294967296, F3, a8).localeCompare();
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
function f14(a15, a16) {
FuzzerInjectionPoint(6);
    return 3953;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
F3.toString = f14;
FuzzerInjectionPoint(9);
const v17 = new F3(F3, 257, 4294967296, 257);
FuzzerInjectionPoint(10);
const t9 = v17.constructor;
FuzzerInjectionPoint(11);
new t9(3953, v17, 3953, 257);
FuzzerInjectionPoint(12);