
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0(a2, a3, a4, a5) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v6 = new F0();
FuzzerInjectionPoint(5);
const v7 = v6.constructor;
FuzzerInjectionPoint(6);
v7.prototype = v7;
FuzzerInjectionPoint(7);
const v8 = { ...v6 };
FuzzerInjectionPoint(8);