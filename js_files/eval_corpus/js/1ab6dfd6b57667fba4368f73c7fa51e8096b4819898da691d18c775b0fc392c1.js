
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F5(a7, a8, a9, a10) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    a9++;
FuzzerInjectionPoint(4);
    try { new a7(4096, this, a9, a9); } catch (e) {}
FuzzerInjectionPoint(5);
    ("undefined").constructor.fromCharCode(1, 4294967296, F5, a10, a9).normalize();
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
function f18(a19) {
FuzzerInjectionPoint(8);
    return 362;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
F5[Symbol.toPrimitive] = f18;
FuzzerInjectionPoint(11);
new F5(F5, 268435456, 3953);
FuzzerInjectionPoint(12);