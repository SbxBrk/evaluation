
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = (32).constructor;
FuzzerInjectionPoint(2);
function f2(a3, a4) {
FuzzerInjectionPoint(3);
    return "isConcatSpreadable";
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
v1.toString = f2;
FuzzerInjectionPoint(6);
v1.parseInt(v1, 32);
FuzzerInjectionPoint(7);