
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = `toString${[-14,-9,-4,-899349695,34418,-49706434,1316241092,268435439,-55739,31508]}string`;
FuzzerInjectionPoint(2);
try { v1.localeCompare(v1, v1); } catch (e) {}
FuzzerInjectionPoint(3);