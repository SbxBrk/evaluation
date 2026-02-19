
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-1e-15,858002.2275841516,-987.715084960396];
FuzzerInjectionPoint(2);
const v1 = [2.0,0.10902179727929118,-9.453220237815431e+307,1.158932377720401e+307,4.0,839426.2335999038,-2.220446049250313e-16,0.17422560225957207,Infinity];
FuzzerInjectionPoint(3);
v1.unshift(v0);
FuzzerInjectionPoint(4);
const v3 = v1.toLocaleString();
FuzzerInjectionPoint(5);
try { JSON.rawJSON(v3); } catch (e) {}
FuzzerInjectionPoint(6);