
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0(a2, a3) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function f4(a5, a6) {
FuzzerInjectionPoint(5);
    return a6;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
Object.defineProperty(F0, "valueOf", { writable: true, configurable: true, enumerable: true, value: f4 });
FuzzerInjectionPoint(8);
let v8 = 0;
FuzzerInjectionPoint(9);
while (v8 < 30271) {
FuzzerInjectionPoint(10);
    v8++;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
F0 | 3;
FuzzerInjectionPoint(13);