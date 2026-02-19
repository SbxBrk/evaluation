
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-542169.4367091643,0.40192464720737264,-4.0,Infinity,-8.290443875319019e+307,-5.0,-3.429626570552921];
FuzzerInjectionPoint(2);
function F1(a3, a4, a5, a6) {
FuzzerInjectionPoint(3);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(4);
    a3[0] = a3;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
new F1(v0);
FuzzerInjectionPoint(7);
try { new BigInt64Array(v0); } catch (e) {}
FuzzerInjectionPoint(8);