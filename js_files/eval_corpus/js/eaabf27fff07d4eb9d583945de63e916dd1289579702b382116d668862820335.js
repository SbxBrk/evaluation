
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = Array();
FuzzerInjectionPoint(2);
function f2() {
FuzzerInjectionPoint(3);
    return Array;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
function f3(a4) {
FuzzerInjectionPoint(6);
    return f3;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
Object.defineProperty(v1, 1913, { configurable: true, get: f2, set: f3 });
FuzzerInjectionPoint(9);
v1.reverse();
FuzzerInjectionPoint(10);
Object.seal(v1);
FuzzerInjectionPoint(11);