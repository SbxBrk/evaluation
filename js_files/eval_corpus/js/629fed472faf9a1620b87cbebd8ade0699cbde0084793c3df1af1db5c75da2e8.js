
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = Array(30321);
FuzzerInjectionPoint(2);
class C3 {

}
FuzzerInjectionPoint(4);
const v6 = [Reflect.preventExtensions(v2),C3];
FuzzerInjectionPoint(5);
Reflect.apply(v6.indexOf, v2, v6);