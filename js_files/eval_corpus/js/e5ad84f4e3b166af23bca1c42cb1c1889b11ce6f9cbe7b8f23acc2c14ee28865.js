
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
const v1 = [65536,65535,1500388643,16,38993,13,65537];
FuzzerInjectionPoint(4);
const v2 = [268435456,536870889,-8,-1843,5,-9007199254740990,1750688647];
FuzzerInjectionPoint(5);
v2.numeric = 7;
FuzzerInjectionPoint(6);
("8").substring(C0, C0).localeCompare(v1, "symbol", v2);