
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
Date.parse(/l\p{General_Category=Decimal_Number}Da[a-z]*/uds);
FuzzerInjectionPoint(2);