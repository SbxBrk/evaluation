
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function f2(a3, a4) {
FuzzerInjectionPoint(5);
    try { a4(F0, a4); } catch (e) {}
FuzzerInjectionPoint(6);
    for (let v6 = 0; v6 < 5; v6++) {
FuzzerInjectionPoint(7);
        const v8 = v6 ? v6 : 901183.0124282748;
FuzzerInjectionPoint(8);
        v8 >> v8;
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    return a3;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
f2(f2, f2);
FuzzerInjectionPoint(13);