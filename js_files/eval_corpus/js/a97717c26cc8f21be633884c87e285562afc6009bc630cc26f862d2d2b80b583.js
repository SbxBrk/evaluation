
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = new Date();
FuzzerInjectionPoint(2);
v4.setFullYear("-4096");
FuzzerInjectionPoint(3);
const v6 = [512,-580373.6716233599,v4];
FuzzerInjectionPoint(4);
const v7 = v6[2];
FuzzerInjectionPoint(5);
v7.toJSON(v7, "-4096", v6, v7);
FuzzerInjectionPoint(6);