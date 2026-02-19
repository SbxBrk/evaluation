
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F4(a6, a7, a8, a9) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    const v10 = this.constructor;
FuzzerInjectionPoint(4);
    try { new v10(this, 129, a7, 253929.45698012318); } catch (e) {}
FuzzerInjectionPoint(5);
    ("undefined").constructor.fromCharCode(1, 4294967296, F4, a9).localeCompare();
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
function f17(a18, a19) {
FuzzerInjectionPoint(8);
    return 3953;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
F4.toString = f17;
FuzzerInjectionPoint(11);
new F4(f17, f17, 4294967296, f17);
FuzzerInjectionPoint(12);