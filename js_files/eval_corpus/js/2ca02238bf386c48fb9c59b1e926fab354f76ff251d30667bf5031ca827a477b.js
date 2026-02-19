
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Set();
FuzzerInjectionPoint(2);
v1.add();
FuzzerInjectionPoint(3);
const v3 = [-1.7976931348623157e+308,-3.9691683430800033,-5.0,-2.2250738585072014e-308];
FuzzerInjectionPoint(4);
Object.defineProperty(v3, "e", { configurable: true, enumerable: true, value: v1 });
FuzzerInjectionPoint(5);
const v4 = [337.05924815727985,859.1644951519327,2.220446049250313e-16,3.0,918.804032388844];
FuzzerInjectionPoint(6);
class C5 {

    [v4] = v3;

}
FuzzerInjectionPoint(9);
const v6 = new C5();
FuzzerInjectionPoint(10);
d8.serializer.serialize(v6);