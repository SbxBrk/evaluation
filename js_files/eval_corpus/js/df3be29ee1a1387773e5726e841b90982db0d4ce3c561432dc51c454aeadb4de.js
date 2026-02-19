
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v3 = 4294967296;
FuzzerInjectionPoint(2);
function F4(a6, a7, a8, a9) {
FuzzerInjectionPoint(3);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(4);
    try { new a6(4096, this, a8, a8); } catch (e) {}
FuzzerInjectionPoint(5);
    ("undefined").constructor.fromCharCode(1, v3, F4, a9, a8).localeCompare();
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
function f16(a17, a18) {
FuzzerInjectionPoint(8);
    return 3953;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
F4.toString = f16;
FuzzerInjectionPoint(11);
v3 = 3953;
FuzzerInjectionPoint(12);
new F4(F4, 268435456, 3953);
FuzzerInjectionPoint(13);