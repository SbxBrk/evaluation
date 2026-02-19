
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-596992.2717851705,1.3656356845740762e+308];
FuzzerInjectionPoint(2);
function f2(a3, a4) {
FuzzerInjectionPoint(3);
    Object.defineProperty(a3, 30, { writable: true, value: f2 });
FuzzerInjectionPoint(4);
    Object.defineProperty(a3, 82, { writable: true, enumerable: true, value: 247 });
FuzzerInjectionPoint(5);
    return a3;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
f2(v0);
FuzzerInjectionPoint(8);