
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = new Set([-1073741824,1073741824]);
FuzzerInjectionPoint(2);
const v5 = [-1.7976931348623157e+308,-3.9691683430800033,-5.0,-2.2250738585072014e-308];
FuzzerInjectionPoint(3);
Object.defineProperty(v5, "e", { configurable: true, enumerable: true, value: v4 });
FuzzerInjectionPoint(4);
const v6 = [337.05924815727985,859.1644951519327,2.220446049250313e-16,3.0,918.804032388844];
FuzzerInjectionPoint(5);
class C7 {

    [v6] = v5;

}
FuzzerInjectionPoint(8);
const v8 = new C7();
FuzzerInjectionPoint(9);
d8.serializer.serialize(v8);