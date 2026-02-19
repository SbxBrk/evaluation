
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [1000000000.0,2.7987378467684003];
FuzzerInjectionPoint(2);
v1.currencySign = Array;
FuzzerInjectionPoint(3);
try {
FuzzerInjectionPoint(4);
    (75).toLocaleString("function", v1);
FuzzerInjectionPoint(5);
} catch(e5) {
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);