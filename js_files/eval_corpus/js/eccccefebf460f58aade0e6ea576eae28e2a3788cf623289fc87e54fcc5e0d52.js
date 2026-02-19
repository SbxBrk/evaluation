
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F5(a7, a8, a9, a10) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    try { new a7(4096, this, a9, a9); } catch (e) {}
FuzzerInjectionPoint(4);
    ("undefined").constructor.fromCharCode(1, 2393, F5, a10, a9, 1255570057).normalize();
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
function f17(a18, a19) {
FuzzerInjectionPoint(7);
    return 3953;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
F5.toString = f17;
FuzzerInjectionPoint(10);
new F5(F5, 268435456, 3953);
FuzzerInjectionPoint(11);