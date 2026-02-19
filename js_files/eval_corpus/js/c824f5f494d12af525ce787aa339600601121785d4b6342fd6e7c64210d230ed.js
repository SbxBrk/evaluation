
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = Array(30321);
FuzzerInjectionPoint(2);
class C4 {

}
FuzzerInjectionPoint(4);
Reflect.preventExtensions(v2);
FuzzerInjectionPoint(5);
const v7 = [2334,C4];
FuzzerInjectionPoint(6);
Reflect.apply(v7.indexOf, v2, v7);