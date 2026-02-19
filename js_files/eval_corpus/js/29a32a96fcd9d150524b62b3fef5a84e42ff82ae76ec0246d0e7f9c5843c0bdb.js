
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C3 extends Array {

}
FuzzerInjectionPoint(3);
const v4 = new C3();
FuzzerInjectionPoint(4);
v4.constructor = Uint16Array;
FuzzerInjectionPoint(5);
try { v4.concat(536870889); } catch (e) {}