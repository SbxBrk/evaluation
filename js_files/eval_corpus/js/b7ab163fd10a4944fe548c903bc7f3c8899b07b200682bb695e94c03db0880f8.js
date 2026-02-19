
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [0.9600507151686691,NaN,NaN,-302.82465848263416,0.0,1000000000.0,8.072358912471009e+306];
FuzzerInjectionPoint(2);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(3);
    try { a2(v0, a3, v0); } catch (e) {}
FuzzerInjectionPoint(4);
    const v7 = ({}).constructor;
FuzzerInjectionPoint(5);
    v7.preventExtensions(a4);
FuzzerInjectionPoint(6);
    return v7;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
f1(f1).seal(v0);
FuzzerInjectionPoint(9);