
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function f2(a3, a4, a5) {
FuzzerInjectionPoint(5);
    for (let v6 = 0; v6 < 5; v6++) {
FuzzerInjectionPoint(6);
        delete arguments[v6];
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    return a4;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
f2(F0, F0, F0, f2);
FuzzerInjectionPoint(11);