
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v2 = 4294967296;
FuzzerInjectionPoint(2);
function F3(a5, a6, a7, a8) {
FuzzerInjectionPoint(3);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(4);
    a7++;
FuzzerInjectionPoint(5);
    a7++;
FuzzerInjectionPoint(6);
    try { new a5(4096, this, a7, a7); } catch (e) {}
FuzzerInjectionPoint(7);
    ("undefined").constructor.fromCharCode(3953, v2, F3, a8, a7).localeCompare();
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
function f16(a17, a18) {
FuzzerInjectionPoint(10);
    return 3953;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
F3.toString = f16;
FuzzerInjectionPoint(13);
v2 = 3953;
FuzzerInjectionPoint(14);
new F3(F3, f16, 3953);
FuzzerInjectionPoint(15);