
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F5(a7, a8, a9, a10) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    a9++;
FuzzerInjectionPoint(4);
    a9++;
FuzzerInjectionPoint(5);
    try { new a7(4096, this, a9, a9); } catch (e) {}
FuzzerInjectionPoint(6);
    ("1urPa").constructor.fromCharCode(1, -5, F5, a10, a9, 1255570057).localeCompare();
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
function f19(a20, a21) {
FuzzerInjectionPoint(9);
    return 3953;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
F5.toString = f19;
FuzzerInjectionPoint(12);
new F5(F5, 268435456, 3953);
FuzzerInjectionPoint(13);