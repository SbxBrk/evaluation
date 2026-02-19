
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = Array(Array);
FuzzerInjectionPoint(2);
function f2() {
FuzzerInjectionPoint(3);
    Worker();
FuzzerInjectionPoint(4);
    return Array;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
function f5(a6) {
FuzzerInjectionPoint(7);
    try { a6.includes(f5); } catch (e) {}
FuzzerInjectionPoint(8);
    return f5;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
Object.defineProperty(v1, 1, { enumerable: true, get: f2, set: f5 });
FuzzerInjectionPoint(11);
v1[1] = v1;
FuzzerInjectionPoint(12);