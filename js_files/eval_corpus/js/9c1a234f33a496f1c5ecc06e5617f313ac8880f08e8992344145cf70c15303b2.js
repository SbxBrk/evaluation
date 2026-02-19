
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Set();
FuzzerInjectionPoint(2);
const v2 = [-1.7976931348623157e+308,-3.9691683430800033,-5.0,-2.2250738585072014e-308];
FuzzerInjectionPoint(3);
Object.defineProperty(v2, "e", { configurable: true, enumerable: true, value: v1 });
FuzzerInjectionPoint(4);
const v3 = [337.05924815727985,859.1644951519327,2.220446049250313e-16,3.0,918.804032388844];
FuzzerInjectionPoint(5);
class C4 {

    [v3] = v2;

}
FuzzerInjectionPoint(8);
const v5 = new C4();
FuzzerInjectionPoint(9);
d8.serializer.serialize(v5);