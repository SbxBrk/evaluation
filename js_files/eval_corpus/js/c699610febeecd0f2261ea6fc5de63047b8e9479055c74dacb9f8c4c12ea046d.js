
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v1 = 1.7976931348623157e+308;
FuzzerInjectionPoint(2);
const v2 = [-256];
FuzzerInjectionPoint(3);
v2.push(v1 |= 5.0);
FuzzerInjectionPoint(4);
function F4(a6, a7, a8, a9) {
FuzzerInjectionPoint(5);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(6);
    a8.shift(F4, v1);
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
new F4(v2, 5.0, v2);
FuzzerInjectionPoint(9);