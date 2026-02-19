
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F4(a6, a7, a8, a9) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    a8++;
FuzzerInjectionPoint(4);
    try { new a6(4096, this, a8, a8); } catch (e) {}
FuzzerInjectionPoint(5);
    ("undefined").constructor.fromCharCode(1, 4294967296, F4, a9, a8).localeCompare();
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
function f17(a18, a19) {
FuzzerInjectionPoint(8);
    return 3953;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
F4.toString = f17;
FuzzerInjectionPoint(11);
new F4(F4, 268435456, 3953);
FuzzerInjectionPoint(12);