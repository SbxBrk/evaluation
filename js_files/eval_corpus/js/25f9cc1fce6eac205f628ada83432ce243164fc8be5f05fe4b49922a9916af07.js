
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function f2() {
FuzzerInjectionPoint(5);
    for (let v3 = 0; v3 < 5; v3++) {
FuzzerInjectionPoint(6);
        Object.defineProperty(F0, 4039264942, { value: v3 });
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    return F0;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
try { f2(); } catch (e) {}
FuzzerInjectionPoint(11);