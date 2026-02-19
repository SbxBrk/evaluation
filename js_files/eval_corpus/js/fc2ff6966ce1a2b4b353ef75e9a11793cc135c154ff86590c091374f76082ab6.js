
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = new Date(512);
FuzzerInjectionPoint(2);
v4.setDate(-580373.6716233599);
FuzzerInjectionPoint(3);
v4.setFullYear("-4096");
FuzzerInjectionPoint(4);
([512,-580373.6716233599,v4]).toLocaleString();
FuzzerInjectionPoint(5);