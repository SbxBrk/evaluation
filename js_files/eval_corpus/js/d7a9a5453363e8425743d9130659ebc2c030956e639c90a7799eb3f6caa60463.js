
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = Array();
FuzzerInjectionPoint(2);
function f2() {
FuzzerInjectionPoint(3);
    return Worker();
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
function f5(a6) {
FuzzerInjectionPoint(6);
    try { a6.pop(a6, a6, a6); } catch (e) {}
FuzzerInjectionPoint(7);
    return a6;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
Object.defineProperty(v1, 1, { enumerable: true, get: f2, set: f5 });
FuzzerInjectionPoint(10);
v1[1] = v1;
FuzzerInjectionPoint(11);