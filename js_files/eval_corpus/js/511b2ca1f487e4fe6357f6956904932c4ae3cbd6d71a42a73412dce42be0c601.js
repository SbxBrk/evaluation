
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f3(a4, a5, a6) {
FuzzerInjectionPoint(2);
    return 85;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function F9(a11, a12, a13, a14) {
FuzzerInjectionPoint(5);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(6);
    a11[Symbol.toPrimitive] = f3;
FuzzerInjectionPoint(7);
    a13++;
FuzzerInjectionPoint(8);
    try { new a11(4096, this, a13, a13); } catch (e) {}
FuzzerInjectionPoint(9);
    ("undefined").constructor.fromCharCode(1, 4294967296, F9, a14, a13).normalize();
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
new F9(F9, 268435456, 3953);
FuzzerInjectionPoint(12);