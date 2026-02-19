
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [-1.709460859471398e+308,1.211206428429349e+308,885.3255718642954,-1.0,-1.2186508493840346e+308,2.0,102.08622134760503,-884.2710109762181,-1000.0,4.0];
FuzzerInjectionPoint(2);
v1.minimumFractionDigits = 8;
FuzzerInjectionPoint(3);
const v5 = constructor().Intl.PluralRules;
FuzzerInjectionPoint(4);
const v6 = new v5(v5, v1);
FuzzerInjectionPoint(5);
v6.resolvedOptions();
FuzzerInjectionPoint(6);