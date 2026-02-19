
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = ("zxk").constructor.fromCharCode(35, 35);
FuzzerInjectionPoint(2);
class C4 {

}
FuzzerInjectionPoint(4);
const v5 = C4.constructor;
FuzzerInjectionPoint(5);
try { v5(v3); } catch (e) {}