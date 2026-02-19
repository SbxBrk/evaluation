
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
const v2 = [,C0];
FuzzerInjectionPoint(4);
try { JSON.parse(v2, Float64Array); } catch (e) {}