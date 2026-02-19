
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = [9007199254740990,-65537,65536];
FuzzerInjectionPoint(2);
function F5(a7, a8, a9, a10) {
FuzzerInjectionPoint(3);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(4);
    ("undefined").constructor.fromCharCode(1, 4294967296, F5, a10).localeCompare();
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
function f16(a17, a18) {
FuzzerInjectionPoint(7);
    return 3953;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
F5.toString = f16;
FuzzerInjectionPoint(10);
new F5(v4, v4, 64, -1);
FuzzerInjectionPoint(11);
new F5();
FuzzerInjectionPoint(12);