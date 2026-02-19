
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

    #o(a2, a3) {
FuzzerInjectionPoint(3);
    }

}
FuzzerInjectionPoint(5);
const v4 = new C0();
FuzzerInjectionPoint(6);
const v5 = [337.05924815727985,859.1644951519327,2.220446049250313e-16,3.0,918.804032388844];
FuzzerInjectionPoint(7);
class C6 {

    [v5] = v4;

}
FuzzerInjectionPoint(10);
const v7 = new C6();
FuzzerInjectionPoint(11);
d8.serializer.serialize(v7);