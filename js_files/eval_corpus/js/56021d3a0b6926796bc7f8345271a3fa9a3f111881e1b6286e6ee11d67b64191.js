
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = (3).constructor;
FuzzerInjectionPoint(2);
function f2(a3, a4) {
FuzzerInjectionPoint(3);
    return v1;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
const v5 = new v1();
FuzzerInjectionPoint(6);
v5.valueOf = f2;
FuzzerInjectionPoint(7);
const v6 = {};
FuzzerInjectionPoint(8);
v6.c = v5;
FuzzerInjectionPoint(9);
JSON.stringify(v6);
FuzzerInjectionPoint(10);