
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = new WeakMap();
FuzzerInjectionPoint(2);
class C4 {

}
FuzzerInjectionPoint(4);
try { C4.apply(Map, v3); } catch (e) {}
FuzzerInjectionPoint(5);
("bigint").link();
FuzzerInjectionPoint(6);
("bigint").trimEnd.name.localeCompare(undefined);