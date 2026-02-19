
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Set();
FuzzerInjectionPoint(2);
const v3 = [-1.7976931348623157e+308,-3.9691683430800033,-5.0,-2.2250738585072014e-308];
FuzzerInjectionPoint(3);
const v4 = /Qh[xyz]\p{Nd}/musgy;
FuzzerInjectionPoint(4);
Object.defineProperty(v3, "e", { configurable: true, enumerable: true, value: v2 });
FuzzerInjectionPoint(5);
const v5 = [337.05924815727985,859.1644951519327,2.220446049250313e-16,3.0,918.804032388844];
FuzzerInjectionPoint(6);
class C6 {

    [v5] = v3;

    [9007199254740991] = 9007199254740991;

    [v4] = v4;

}
FuzzerInjectionPoint(11);
const v7 = new C6();
FuzzerInjectionPoint(12);
d8.serializer.serialize(v7);