
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [];
FuzzerInjectionPoint(2);
const v1 = {};
FuzzerInjectionPoint(3);
function F2(a4, a5, a6, a7) {
FuzzerInjectionPoint(4);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(5);
    a4[5] = a4;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
new F2(v0);
FuzzerInjectionPoint(8);
const v10 = v1.constructor.preventExtensions(v0);
FuzzerInjectionPoint(9);
v10[5] = v10;
FuzzerInjectionPoint(10);