
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F4(a6, a7, a8, a9) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    a8++;
FuzzerInjectionPoint(4);
    a8++;
FuzzerInjectionPoint(5);
    try { new a6(4096, this, a8); } catch (e) {}
FuzzerInjectionPoint(6);
    ("object").constructor.fromCharCode(1, 4294967296, F4, a9, a8).localeCompare();
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
new F4(F4, -2147483649, 3953);
FuzzerInjectionPoint(9);