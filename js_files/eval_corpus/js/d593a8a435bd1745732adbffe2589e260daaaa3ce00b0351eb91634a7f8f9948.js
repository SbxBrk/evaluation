
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

}
FuzzerInjectionPoint(3);
const v2 = [1,-2147483649,5,-10,23818,0,2147483649];
FuzzerInjectionPoint(4);
Reflect.preventExtensions(v2);
FuzzerInjectionPoint(5);
const v5 = [2334,C1];
FuzzerInjectionPoint(6);
Reflect.apply(v5.indexOf, v2, v5);