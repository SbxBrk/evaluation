
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [-1000000000000.0,-742880.0906089403,-7.037299383893101,2.220446049250313e-16,NaN,5.0,1.7976931348623157e+308];
FuzzerInjectionPoint(2);
const v3 = new Date(Date);
FuzzerInjectionPoint(3);
function f4() {
FuzzerInjectionPoint(4);
    const v5 = new Set(v1);
FuzzerInjectionPoint(5);
    return v5;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
v3.valueOf = f4;
FuzzerInjectionPoint(8);
v3.setUTCSeconds(v3);
FuzzerInjectionPoint(9);