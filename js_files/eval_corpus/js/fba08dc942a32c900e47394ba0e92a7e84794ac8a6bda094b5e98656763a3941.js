
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = !(Symbol == "g");
FuzzerInjectionPoint(2);
const v4 = [2.0,0.10902179727929118,-9.453220237815431e+307,1.158932377720401e+307,4.0,839426.2335999038,-2.220446049250313e-16,0.17422560225957207,Infinity];
FuzzerInjectionPoint(3);
v4.unshift(v3);
FuzzerInjectionPoint(4);
const v6 = v4.toLocaleString();
FuzzerInjectionPoint(5);
try { JSON.rawJSON(v6); } catch (e) {}
FuzzerInjectionPoint(6);