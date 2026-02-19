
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
    try { a4(f3); } catch (e) {}
FuzzerInjectionPoint(7);
    F0[v2] = a5;
FuzzerInjectionPoint(8);
    return a4;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
v2[Symbol.toPrimitive] = f3;
FuzzerInjectionPoint(11);
const v9 = [v2];
FuzzerInjectionPoint(12);
try { v9.toString(); } catch (e) {}
FuzzerInjectionPoint(13);