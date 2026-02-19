
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = ([2017440784,-4294967297,1812174587,7,65535,-57259,0,65537,268435456]).constructor;
FuzzerInjectionPoint(2);
let v2;
FuzzerInjectionPoint(3);
try { v2 = v1(); } catch (e) {}
FuzzerInjectionPoint(4);
with (/\11/msgiy) {
FuzzerInjectionPoint(5);
    v2++;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);