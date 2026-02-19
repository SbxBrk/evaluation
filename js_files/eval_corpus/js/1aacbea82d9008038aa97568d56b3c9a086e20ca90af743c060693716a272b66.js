
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-9223372036854775807,-9007199254740992,417977762,-4294967297,-4,-63690,34479,1073741824];
FuzzerInjectionPoint(2);
const v2 = ({}).constructor;
FuzzerInjectionPoint(3);
v2.preventExtensions(v0);
FuzzerInjectionPoint(4);
v2.entries(v0);
FuzzerInjectionPoint(5);