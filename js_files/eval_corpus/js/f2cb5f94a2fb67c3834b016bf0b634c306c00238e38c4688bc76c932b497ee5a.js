
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C2 extends Array {

}
FuzzerInjectionPoint(3);
const v3 = new C2();
FuzzerInjectionPoint(4);
v3.constructor = 536870889;
FuzzerInjectionPoint(5);
try { v3.concat(536870889, C2, Array, C2); } catch (e) {}