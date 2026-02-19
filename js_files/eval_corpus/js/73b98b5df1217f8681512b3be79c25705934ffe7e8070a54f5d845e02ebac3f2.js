
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-2.2250738585072014e-308,144320.6427119365,3.0,4.01098636801544e+307,1.3004753743170475e+308,1.7976931348623157e+308];
FuzzerInjectionPoint(2);
for (const v3 in [1.7822629079210675e+308]) {
FuzzerInjectionPoint(3);
    Reflect.getOwnPropertyDescriptor(v0, v3);
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);