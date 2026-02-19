
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0(a2) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function f3(a4, a5) {
FuzzerInjectionPoint(5);
    return a5;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
const v6 = -Infinity;
FuzzerInjectionPoint(8);
function f8() {
FuzzerInjectionPoint(9);
    Object.defineProperty(F0, v6, { writable: true, configurable: true, enumerable: true, get: f3, set: Number });
FuzzerInjectionPoint(10);
    return F0;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
Number.valueOf = f8;
FuzzerInjectionPoint(13);
try { Number(Number); } catch (e) {}
FuzzerInjectionPoint(14);