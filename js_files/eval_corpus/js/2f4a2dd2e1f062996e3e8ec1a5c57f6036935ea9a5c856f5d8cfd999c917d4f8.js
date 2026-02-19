
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [-596992.2717851705,1.3656356845740762e+308];
FuzzerInjectionPoint(2);
function f2(a3, a4) {
FuzzerInjectionPoint(3);
    Object.defineProperty(a3, 30, { writable: true, value: f2 });
FuzzerInjectionPoint(4);
    return a3;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
const v5 = f2(v1);
FuzzerInjectionPoint(7);
try { v5.copyWithin(true); } catch (e) {}
FuzzerInjectionPoint(8);