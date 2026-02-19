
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
    const v13 = ("undefined").constructor;
FuzzerInjectionPoint(6);
    v13.fromCharCode(1, v3, F4, a9, v13).localeCompare();
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
function f16(a17, a18) {
FuzzerInjectionPoint(9);
    return 3953;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
F4.toString = f16;
FuzzerInjectionPoint(12);
v3 = 3953;
FuzzerInjectionPoint(13);
new F4(F4, 257, 3953);
FuzzerInjectionPoint(14);