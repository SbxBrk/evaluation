
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F1(a3, a4, a5) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const t3 = ("268435439").constructor;
FuzzerInjectionPoint(5);
const v8 = new t3(F1);
FuzzerInjectionPoint(6);
const v9 = {};
FuzzerInjectionPoint(7);
v9.c = v8;
FuzzerInjectionPoint(8);
(129)[v8];
FuzzerInjectionPoint(9);
JSON.stringify(v9);
FuzzerInjectionPoint(10);