
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    return 1628;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
let v5 = 4294967296;
FuzzerInjectionPoint(5);
function F6(a8, a9, a10, a11) {
FuzzerInjectionPoint(6);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(7);
    try { new a8(4096, this, a10, a10); } catch (e) {}
FuzzerInjectionPoint(8);
    ("undefined").constructor.fromCharCode(a11, v5, F6, a11).normalize();
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
F6.toString = f1;
FuzzerInjectionPoint(11);
v5 = 3953;
FuzzerInjectionPoint(12);
new F6(F6, -65535, 3953);
FuzzerInjectionPoint(13);