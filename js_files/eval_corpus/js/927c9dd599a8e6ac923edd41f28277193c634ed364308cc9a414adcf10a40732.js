
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [,];
FuzzerInjectionPoint(2);
v1[16] = undefined;
FuzzerInjectionPoint(3);
function f2(a3, a4) {
FuzzerInjectionPoint(4);
    const v6 = ({}).constructor;
FuzzerInjectionPoint(5);
    v6.entries(v1);
FuzzerInjectionPoint(6);
    v6.freeze(v1);
FuzzerInjectionPoint(7);
    return v1;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
f2(f2(v1, undefined), f2);
FuzzerInjectionPoint(10);