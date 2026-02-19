
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [2,1363170569,-4294967296,-849219871,10,10,13,-550222314];
FuzzerInjectionPoint(2);
class C1 {

}
FuzzerInjectionPoint(4);
const v2 = C1.bind();
FuzzerInjectionPoint(5);
C1.__proto__ = v0;
FuzzerInjectionPoint(6);
C1 instanceof v2;