
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = (3).constructor;
FuzzerInjectionPoint(2);
function f2(a3, a4) {
FuzzerInjectionPoint(3);
    return 1073741824;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
v1.valueOf = f2;
FuzzerInjectionPoint(6);
const v6 = new v1(v1);
FuzzerInjectionPoint(7);
const v7 = {};
FuzzerInjectionPoint(8);
v7.c = v6;
FuzzerInjectionPoint(9);
JSON.stringify(v7);
FuzzerInjectionPoint(10);