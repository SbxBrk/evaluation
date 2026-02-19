
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-1.7976931348623157e+308,0.0,-4.0];
FuzzerInjectionPoint(2);
const v1 = [];
FuzzerInjectionPoint(3);
function f2(a3, a4) {
FuzzerInjectionPoint(4);
    a4.concat(v0);
FuzzerInjectionPoint(5);
    ({}).constructor.freeze(v1);
FuzzerInjectionPoint(6);
    return a4;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
f2(v1, v1);
FuzzerInjectionPoint(9);
f2(v1, v1);
FuzzerInjectionPoint(10);