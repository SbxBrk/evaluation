
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [0.2577902317551829,1000000000000.0,-0.0];
FuzzerInjectionPoint(2);
function F1(a3, a4, a5) {
FuzzerInjectionPoint(3);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(4);
    const v6 = a3.toString();
FuzzerInjectionPoint(5);
    v6.split(v6);
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
const v8 = new F1(v0);
FuzzerInjectionPoint(8);
const t7 = v8.constructor;
FuzzerInjectionPoint(9);
new t7(F1);
FuzzerInjectionPoint(10);