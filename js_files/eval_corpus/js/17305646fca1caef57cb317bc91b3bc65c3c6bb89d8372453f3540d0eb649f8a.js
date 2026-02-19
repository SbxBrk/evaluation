
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v3 = 4294967296;
FuzzerInjectionPoint(2);
function F4(a6, a7, a8, a9) {
FuzzerInjectionPoint(3);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(4);
    a8--;
FuzzerInjectionPoint(5);
    F4++;
FuzzerInjectionPoint(6);
    try { new a6(4096, this, a8, a8); } catch (e) {}
FuzzerInjectionPoint(7);
    ("undefined").constructor.fromCharCode(1, v3, F4, a9).localeCompare();
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
function f18(a19, a20) {
FuzzerInjectionPoint(10);
    return 3953;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
F4.toString = f18;
FuzzerInjectionPoint(13);
v3 = 3953;
FuzzerInjectionPoint(14);
new F4(F4, 268435456, 3953);
FuzzerInjectionPoint(15);