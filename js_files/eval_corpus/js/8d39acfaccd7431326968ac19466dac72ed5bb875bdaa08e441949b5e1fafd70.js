
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new BigInt64Array();
FuzzerInjectionPoint(2);
const v2 = [337.05924815727985,859.1644951519327,2.220446049250313e-16,3.0,918.804032388844];
FuzzerInjectionPoint(3);
class C3 {

    [v2] = v1;

}
FuzzerInjectionPoint(6);
const v4 = new C3();
FuzzerInjectionPoint(7);
d8.serializer.serialize(v4);