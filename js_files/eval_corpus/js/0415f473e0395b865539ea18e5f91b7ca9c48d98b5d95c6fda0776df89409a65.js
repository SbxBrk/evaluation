
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    return f0;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function f4() {
FuzzerInjectionPoint(5);
    return f0;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
function F8(a10, a11, a12, a13) {
FuzzerInjectionPoint(8);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(9);
    a12++;
FuzzerInjectionPoint(10);
    const v15 = a12++;
FuzzerInjectionPoint(11);
    ("pv").constructor.fromCharCode(-536870912, 4294967296, F8, a13, a12, f0, v15, f4).normalize();
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
new F8(F8, 268435456, 3953);
FuzzerInjectionPoint(14);