
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = ([-44927,6,128,-1630906104,268435456,4294967297,-1,791729096,-44260,-11]).keys().__proto__;
FuzzerInjectionPoint(2);
const v3 = { e: v2 };
FuzzerInjectionPoint(3);
d8.serializer.serialize(v3);
FuzzerInjectionPoint(4);