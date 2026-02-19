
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
    return a7;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
function f8() {
FuzzerInjectionPoint(8);
    return f8;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
f8.toString = f0;
FuzzerInjectionPoint(11);
function F12(a14, a15, a16, a17) {
FuzzerInjectionPoint(12);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(13);
    a16++;
FuzzerInjectionPoint(14);
    let v19 = ++a16;
FuzzerInjectionPoint(15);
    v19++;
FuzzerInjectionPoint(16);
    ("pv").constructor.fromCharCode(-536870912, 4294967296, F12, a17, a16, f4, v19, f8).normalize();
FuzzerInjectionPoint(17);
}
FuzzerInjectionPoint(18);
new F12(F12, 5, 3953);
FuzzerInjectionPoint(19);