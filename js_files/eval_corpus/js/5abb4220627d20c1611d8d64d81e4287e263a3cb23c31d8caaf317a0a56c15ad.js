
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v1 = 3953;
FuzzerInjectionPoint(2);
function F2(a4, a5, a6, a7) {
FuzzerInjectionPoint(3);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(4);
    try { new a4(); } catch (e) {}
FuzzerInjectionPoint(5);
    ("undefined").constructor.fromCharCode(1, 2393, F2).normalize(a6, a4, a4);
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
function f14(a15, a16) {
FuzzerInjectionPoint(8);
    v1++;
FuzzerInjectionPoint(9);
    return v1;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
F2.toString = f14;
FuzzerInjectionPoint(12);
new F2(F2);
FuzzerInjectionPoint(13);