
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = ("zxk").constructor.fromCharCode(35, 256);
FuzzerInjectionPoint(2);
class C5 {

}
FuzzerInjectionPoint(4);
const v6 = C5.constructor;
FuzzerInjectionPoint(5);
try { v6(v4); } catch (e) {}