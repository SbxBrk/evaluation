
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [337.05924815727985,859.1644951519327,2.220446049250313e-16,3.0,918.804032388844];
FuzzerInjectionPoint(2);
class C1 {

    g = v0;

}
FuzzerInjectionPoint(5);
Reflect.set(v0, 57212);
FuzzerInjectionPoint(6);
const v5 = new C1();
FuzzerInjectionPoint(7);
d8.serializer.serialize(v5);