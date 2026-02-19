
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [];
FuzzerInjectionPoint(2);
const v1 = [337.05924815727985,859.1644951519327,2.220446049250313e-16,3.0,918.804032388844];
FuzzerInjectionPoint(3);
v0.__proto__ = v1;
FuzzerInjectionPoint(4);
class C2 {

    g = v1;

}
FuzzerInjectionPoint(7);
const v3 = new C2();
FuzzerInjectionPoint(8);
d8.serializer.serialize(v3);