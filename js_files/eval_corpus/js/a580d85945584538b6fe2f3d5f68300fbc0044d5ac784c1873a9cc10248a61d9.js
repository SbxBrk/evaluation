
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-1.709460859471398e+308,1.211206428429349e+308,885.3255718642954,-1.0,-1.2186508493840346e+308,2.0,102.08622134760503,-884.2710109762181,-1000.0,4.0];
FuzzerInjectionPoint(2);
const v3 = constructor().Intl;
FuzzerInjectionPoint(3);
const v4 = v3.PluralRules;
FuzzerInjectionPoint(4);
let v5;
FuzzerInjectionPoint(5);
try { v5 = v4.supportedLocalesOf(v0); } catch (e) {}
FuzzerInjectionPoint(6);
const v6 = new v4(v5, v0, constructor, v0, v0);
FuzzerInjectionPoint(7);
v6.resolvedOptions(v3);
FuzzerInjectionPoint(8);