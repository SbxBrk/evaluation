
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = Array();
FuzzerInjectionPoint(2);
function f2() {
FuzzerInjectionPoint(3);
    Worker(Worker, Array);
FuzzerInjectionPoint(4);
    return v1;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
function f5(a6) {
FuzzerInjectionPoint(7);
    try { a6.indexOf(a6, f5, f5, a6, f2); } catch (e) {}
FuzzerInjectionPoint(8);
    return a6;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
Object.defineProperty(v1, 1, { enumerable: true, get: f2, set: f5 });
FuzzerInjectionPoint(11);
v1[1] = v1;
FuzzerInjectionPoint(12);