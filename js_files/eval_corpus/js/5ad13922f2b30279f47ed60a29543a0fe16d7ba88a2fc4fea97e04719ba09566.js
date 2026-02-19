
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [10,1844274638,4,-61964,-256,10000,64,28622,7,37067];
FuzzerInjectionPoint(2);
const v1 = [10,1000,64,373680851,256,-128,-488766045,-2,256,-14];
FuzzerInjectionPoint(3);
v1.__proto__ = v0;
FuzzerInjectionPoint(4);
v1["indexOf"](v1, ...v0);
FuzzerInjectionPoint(5);