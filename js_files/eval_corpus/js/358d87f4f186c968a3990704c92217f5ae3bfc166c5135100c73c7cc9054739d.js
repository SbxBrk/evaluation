
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-6,129,-6,-9007199254740992,-58283];
FuzzerInjectionPoint(2);
const v1 = [1073741825,-65537,-4,16,-2147483649,4,-268435456,3540,-1,2010035540];
FuzzerInjectionPoint(3);
JSON.stringify({ maxByteLength: 9, [v1]: v0 });
FuzzerInjectionPoint(4);