
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = WeakMap.toString(WeakMap, WeakMap, WeakMap, WeakMap, WeakMap);
FuzzerInjectionPoint(2);
v1.trim();
FuzzerInjectionPoint(3);
class C4 extends Map {

}
FuzzerInjectionPoint(5);
const v5 = new C4();
FuzzerInjectionPoint(6);
v5.delete(v1);