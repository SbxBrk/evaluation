
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = 35;
FuzzerInjectionPoint(2);
v0--;
FuzzerInjectionPoint(3);
const v3 = ("-47767").constructor;
FuzzerInjectionPoint(4);
const v4 = v3.fromCharCode(v0, v0, v3);
FuzzerInjectionPoint(5);
class C5 {

}
FuzzerInjectionPoint(7);
const v6 = C5.constructor;
FuzzerInjectionPoint(8);
try { v6(v4); } catch (e) {}