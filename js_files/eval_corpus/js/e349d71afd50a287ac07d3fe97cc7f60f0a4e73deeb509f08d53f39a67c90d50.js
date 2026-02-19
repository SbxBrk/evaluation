
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = new WeakMap();
FuzzerInjectionPoint(2);
v3.length = 726.2481595262816;
FuzzerInjectionPoint(3);
class C4 {

}
FuzzerInjectionPoint(5);
try { C4.apply(Map, v3); } catch (e) {}
FuzzerInjectionPoint(6);
("bigint").trimEnd.name.localeCompare();