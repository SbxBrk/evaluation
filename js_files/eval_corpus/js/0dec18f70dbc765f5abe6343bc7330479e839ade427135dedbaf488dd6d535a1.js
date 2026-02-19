
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [0.5364193743906813,-1e-15,-0.27077255566348946,-2.2250738585072014e-308,-681.7654975782339,-1000000.0,2.0,-555423.436360135,0.8453515919485826];
FuzzerInjectionPoint(2);
const v1 = [565.0303228565115,-7.89494110440315,-9.893839817918122,604639.3241710963];
FuzzerInjectionPoint(3);
v1[3] = v0;
FuzzerInjectionPoint(4);
({ __proto__: v1 }).toLocaleString();
FuzzerInjectionPoint(5);