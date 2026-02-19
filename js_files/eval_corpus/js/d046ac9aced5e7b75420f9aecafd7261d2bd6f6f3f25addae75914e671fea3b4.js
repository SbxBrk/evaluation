
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = [-1.709460859471398e+308,1.211206428429349e+308,885.3255718642954,-1.0,-1.2186508493840346e+308,2.0,102.08622134760503,-884.2710109762181,-1000.0,4.0];
FuzzerInjectionPoint(2);
v2.roundingIncrement = 1000;
FuzzerInjectionPoint(3);
v2.minimumFractionDigits = 8;
FuzzerInjectionPoint(4);
const v6 = constructor(8, 8, constructor, constructor).Intl.PluralRules;
FuzzerInjectionPoint(5);
const v7 = new v6(v6, v2);
FuzzerInjectionPoint(6);
v7.resolvedOptions();
FuzzerInjectionPoint(7);