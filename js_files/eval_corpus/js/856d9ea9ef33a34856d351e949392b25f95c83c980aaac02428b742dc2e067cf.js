
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [-9007199254740992,1073741825,536870888,-1280056466,-1,-4,9007199254740990,-9];
FuzzerInjectionPoint(2);
const v3 = new BigUint64Array();
FuzzerInjectionPoint(3);
v3.__proto__ = Uint32Array;
FuzzerInjectionPoint(4);
const v6 = ([1073741824]).includes;
FuzzerInjectionPoint(5);
v6[0] = v1;
FuzzerInjectionPoint(6);
Reflect.apply(v6, v3, v6);
FuzzerInjectionPoint(7);