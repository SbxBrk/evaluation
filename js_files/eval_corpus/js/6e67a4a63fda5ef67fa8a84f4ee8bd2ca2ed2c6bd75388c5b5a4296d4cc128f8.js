
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = `toString${[-9007199254740990,948322049,-9223372036854775808,-1151659223,-629974699,-52816,-10444,-14]}string`;
FuzzerInjectionPoint(2);
try { v1.localeCompare(v1, v1); } catch (e) {}
FuzzerInjectionPoint(3);