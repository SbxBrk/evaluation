
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [0.9600507151686691,NaN,NaN,-302.82465848263416,0.0,1000000000.0,8.072358912471009e+306];
FuzzerInjectionPoint(2);
const v1 = [-1.7976931348623157e+308];
FuzzerInjectionPoint(3);
function f2(a3, a4, a5) {
FuzzerInjectionPoint(4);
    return ({}).constructor;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
const v8 = f2(f2, v0, f2);
FuzzerInjectionPoint(7);
v8.isSealed(v1);
FuzzerInjectionPoint(8);
f2(v8, v1, v8).seal(v0);
FuzzerInjectionPoint(9);