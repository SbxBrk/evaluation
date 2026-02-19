
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [-1.7976931348623157e+308,-3.9691683430800033,-5.0,-2.2250738585072014e-308];
FuzzerInjectionPoint(2);
const v2 = [337.05924815727985,859.1644951519327,2.220446049250313e-16,3.0,918.804032388844];
FuzzerInjectionPoint(3);
class C4 {

    2147483647;

    [v2] = v1;

    g = v2;

    [189] = -472338630;

}
FuzzerInjectionPoint(9);
const v5 = new C4();
FuzzerInjectionPoint(10);
d8.serializer.serialize(v5);