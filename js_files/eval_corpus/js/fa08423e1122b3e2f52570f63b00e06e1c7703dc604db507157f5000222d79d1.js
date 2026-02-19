
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-596992.2717851705,1.3656356845740762e+308];
FuzzerInjectionPoint(2);
function f1(a2, a3) {
FuzzerInjectionPoint(3);
    Object.defineProperty(a2, 30, { writable: true, value: f1 });
FuzzerInjectionPoint(4);
    return a2;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
const v4 = f1(v0);
FuzzerInjectionPoint(7);
try { v4.pop(); } catch (e) {}
FuzzerInjectionPoint(8);