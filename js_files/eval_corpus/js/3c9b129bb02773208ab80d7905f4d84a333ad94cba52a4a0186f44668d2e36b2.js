
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    return -2.2250738585072014e-308;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function F2() {
FuzzerInjectionPoint(5);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
F2.toString = f1;
FuzzerInjectionPoint(8);
const v4 = [2.0,0.10902179727929118,-9.453220237815431e+307,1.158932377720401e+307,4.0,839426.2335999038,-2.220446049250313e-16,0.17422560225957207,Infinity];
FuzzerInjectionPoint(9);
v4.unshift(F2);
FuzzerInjectionPoint(10);
const v6 = v4.toLocaleString();
FuzzerInjectionPoint(11);
try { JSON.parse(v6); } catch (e) {}
FuzzerInjectionPoint(12);