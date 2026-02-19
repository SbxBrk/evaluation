
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-14,-9,-4,-899349695,34418,-49706434,1316241092,268435439,-55739,31508];
FuzzerInjectionPoint(2);
v0[1] = v0;
FuzzerInjectionPoint(3);
const v1 = `toString${v0}string`;
FuzzerInjectionPoint(4);
try { v1.localeCompare(v1, v1); } catch (e) {}
FuzzerInjectionPoint(5);