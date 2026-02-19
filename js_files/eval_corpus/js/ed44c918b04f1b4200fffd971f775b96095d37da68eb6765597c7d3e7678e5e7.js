
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v2 = [2.0,0.10902179727929118,-9.453220237815431e+307,1.158932377720401e+307,4.0,839426.2335999038,-2.220446049250313e-16,0.17422560225957207,Infinity];
FuzzerInjectionPoint(5);
v2.unshift(F0);
FuzzerInjectionPoint(6);
const v4 = v2.toLocaleString();
FuzzerInjectionPoint(7);
try { JSON.rawJSON(v4); } catch (e) {}
FuzzerInjectionPoint(8);