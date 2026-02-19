
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F3(a5, a6, a7, a8) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    const v9 = F3++;
FuzzerInjectionPoint(4);
    try { new a5(a5, this, a7, a7); } catch (e) {}
FuzzerInjectionPoint(5);
    ("1urPa").constructor.fromCharCode(1, -5, v9, a8, a7).localeCompare();
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
function f16(a17, a18) {
FuzzerInjectionPoint(8);
    return 3953;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
F3.toString = f16;
FuzzerInjectionPoint(11);
new F3(F3, 268435456, 3953);
FuzzerInjectionPoint(12);