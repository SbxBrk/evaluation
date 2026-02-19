
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [-6,129,-6,-9007199254740992,-58283];
FuzzerInjectionPoint(2);
const v2 = [1073741825,-65537,-4,16,-2147483649,4,-268435456,3540,-1,2010035540];
FuzzerInjectionPoint(3);
v2.toString = Symbol;
FuzzerInjectionPoint(4);
JSON.stringify({ [v2]: v1 });
FuzzerInjectionPoint(5);