
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = Array(1285);
FuzzerInjectionPoint(2);
function f3() {
FuzzerInjectionPoint(3);
    return Array;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
function f4(a5) {
FuzzerInjectionPoint(6);
    gc();
FuzzerInjectionPoint(7);
    return a5;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
Object.defineProperty(v2, 605, { enumerable: true, get: f3, set: f4 });
FuzzerInjectionPoint(10);
v2.fill();
FuzzerInjectionPoint(11);