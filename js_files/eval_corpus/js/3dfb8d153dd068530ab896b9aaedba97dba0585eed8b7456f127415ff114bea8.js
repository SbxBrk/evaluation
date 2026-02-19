
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-935.2619961907131,-5.0,-1000000000.0,0.646936997419665,0.741409771347224];
FuzzerInjectionPoint(2);
const v5 = constructor().Intl.Collator;
FuzzerInjectionPoint(3);
v5.ignorePunctuation = -1000000000000.0;
FuzzerInjectionPoint(4);
v5.numeric = v0;
FuzzerInjectionPoint(5);
v5(v5, v5).compare(-1000000000000.0);
FuzzerInjectionPoint(6);