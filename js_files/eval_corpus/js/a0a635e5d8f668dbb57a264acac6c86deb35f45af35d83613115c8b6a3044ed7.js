
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    return "55855";
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function f4(a5, a6, a7) {
FuzzerInjectionPoint(5);
    return f4;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
f4.toString = f0;
FuzzerInjectionPoint(8);
function F11(a13, a14, a15, a16) {
FuzzerInjectionPoint(9);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(10);
    a15++;
FuzzerInjectionPoint(11);
    const v18 = ++a15;
FuzzerInjectionPoint(12);
    ("pv").constructor.fromCharCode(-536870912, 4294967296, F11, a16, a15, f4, v18).normalize();
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
new F11(F11, 5, 3953);
FuzzerInjectionPoint(15);