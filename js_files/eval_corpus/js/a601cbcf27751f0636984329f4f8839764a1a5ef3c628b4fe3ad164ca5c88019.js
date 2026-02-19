
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    return 102;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v3 = ([-1000000.0,1.0,-683984.3733051163,-1000000000000.0,-4.0,-1000000000000.0]).flat(102);
FuzzerInjectionPoint(5);
v3.length >>>= 102;
FuzzerInjectionPoint(6);
v3[1455971202] = f1;
FuzzerInjectionPoint(7);