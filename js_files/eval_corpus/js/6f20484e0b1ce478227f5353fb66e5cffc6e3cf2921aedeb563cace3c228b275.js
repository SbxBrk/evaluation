
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

    512;

}
FuzzerInjectionPoint(4);
const v1 = new C0();
FuzzerInjectionPoint(5);
const v4 = ({}).constructor;
FuzzerInjectionPoint(6);
try { v4.setPrototypeOf(v4, v4); } catch (e) {}
FuzzerInjectionPoint(7);
v4.assign(1644, v1);