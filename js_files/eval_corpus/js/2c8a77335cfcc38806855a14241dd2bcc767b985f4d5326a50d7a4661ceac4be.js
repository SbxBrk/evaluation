
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v2 = [1935898983];
FuzzerInjectionPoint(5);
function f3(a4, a5) {
FuzzerInjectionPoint(6);
    F0[v2] = a5;
FuzzerInjectionPoint(7);
    return F0;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
v2[Symbol.toPrimitive] = f3;
FuzzerInjectionPoint(10);
const v8 = [v2];
FuzzerInjectionPoint(11);
try { v8.toString(); } catch (e) {}
FuzzerInjectionPoint(12);