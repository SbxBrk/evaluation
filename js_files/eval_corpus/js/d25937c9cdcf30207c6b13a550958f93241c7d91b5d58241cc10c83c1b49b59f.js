
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2(a3, a4, a5) {
FuzzerInjectionPoint(2);
    const v7 = `toString${-3.0}string${-1024}R5CK`;
FuzzerInjectionPoint(3);
    v7.localeCompare(v7, v7);
FuzzerInjectionPoint(4);
    try { (1835407390).includes(v7, -1024, a5, 1835407390); } catch (e) {}
FuzzerInjectionPoint(5);
    ("b").localeCompare();
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
f2();
FuzzerInjectionPoint(8);