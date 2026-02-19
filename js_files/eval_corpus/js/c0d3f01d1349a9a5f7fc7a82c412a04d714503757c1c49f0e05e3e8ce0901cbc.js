
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
Date.__proto__ = [-1.4118657200652667,0.11069126330634727];
FuzzerInjectionPoint(2);
Date.__proto__ = Uint16Array;
FuzzerInjectionPoint(3);
gc();
FuzzerInjectionPoint(4);
Date.UTC = 619755000;
FuzzerInjectionPoint(5);