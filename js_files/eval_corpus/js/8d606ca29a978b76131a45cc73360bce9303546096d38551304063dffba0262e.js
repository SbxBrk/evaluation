
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Int16Array(4034);
FuzzerInjectionPoint(2);
v2[1607] = v2;
FuzzerInjectionPoint(3);
class C3 {

}
FuzzerInjectionPoint(5);
C3.bind(C3, C3, Int16Array, 4034, C3).length;
FuzzerInjectionPoint(6);
const v6 = {};
FuzzerInjectionPoint(7);
v6.propertyIsEnumerable(v6);