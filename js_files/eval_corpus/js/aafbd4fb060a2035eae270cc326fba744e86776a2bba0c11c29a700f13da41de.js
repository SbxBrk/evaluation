
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
const v1 = [-3.0,-7.793610712447207e+307,1e-15,0.5547249556505579,100664.54247679701,-0.0,-Infinity,-8.693792723277374,2.2250738585072014e-308];
FuzzerInjectionPoint(4);
function f2() {
FuzzerInjectionPoint(5);
    return v1;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
try { JSON.stringify(f2, f2, C0); } catch (e) {}