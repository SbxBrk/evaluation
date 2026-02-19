
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [-1073741824,5,-1080936354,-621378698,-1];
FuzzerInjectionPoint(2);
v1[7] <<= -1073741824;
FuzzerInjectionPoint(3);
const v2 = [-1.7976931348623157e+308,-3.9691683430800033,-5.0,-2.2250738585072014e-308];
FuzzerInjectionPoint(4);
v2[1] = v1;
FuzzerInjectionPoint(5);
const v3 = [337.05924815727985,859.1644951519327,2.220446049250313e-16,3.0,918.804032388844];
FuzzerInjectionPoint(6);
class C4 {

    [v3] = v2;

}
FuzzerInjectionPoint(9);
const v5 = new C4();
FuzzerInjectionPoint(10);
d8.serializer.serialize(v5);