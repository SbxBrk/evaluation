
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F3(a5, a6, a7, a8) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    const v11 = ("undefined").constructor;
FuzzerInjectionPoint(4);
    v11.fromCharCode(1, 4294967296, F3, a8, v11).localeCompare(257);
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
function f14(a15, a16) {
FuzzerInjectionPoint(7);
    return 3953;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
F3.toString = f14;
FuzzerInjectionPoint(10);
new F3(F3, 257, 4294967296, 257);
FuzzerInjectionPoint(11);