
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = [-256];
FuzzerInjectionPoint(2);
v2.push(1.7976931348623157e+308);
FuzzerInjectionPoint(3);
function F4(a6, a7, a8, a9) {
FuzzerInjectionPoint(4);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(5);
    a8.shift(a6);
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
new F4(v2, 5.0, v2);
FuzzerInjectionPoint(8);