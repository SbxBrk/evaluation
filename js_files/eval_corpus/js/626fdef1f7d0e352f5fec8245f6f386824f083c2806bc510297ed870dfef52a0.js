
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
const v1 = new C0();
FuzzerInjectionPoint(4);
function f4() {
FuzzerInjectionPoint(5);
    return "Y2";
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
const v5 = ["object",f4,v1,f4,f4];
FuzzerInjectionPoint(8);
const v7 = new Date();
FuzzerInjectionPoint(9);
v7.getUTCMonth();
FuzzerInjectionPoint(10);
const v10 = Date.constructor;
FuzzerInjectionPoint(11);
try { v10(v5); } catch (e) {}