
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    return -348.51396434898186;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v3 = new Set();
FuzzerInjectionPoint(5);
const v4 = [-1.7976931348623157e+308,-3.9691683430800033,-5.0,-2.2250738585072014e-308];
FuzzerInjectionPoint(6);
Object.defineProperty(v4, "e", { configurable: true, enumerable: true, value: v3 });
FuzzerInjectionPoint(7);
const v5 = [337.05924815727985,859.1644951519327,2.220446049250313e-16,3.0,918.804032388844];
FuzzerInjectionPoint(8);
v5.toString = f1;
FuzzerInjectionPoint(9);
class C6 {

    [v5] = v4;

}
FuzzerInjectionPoint(12);
const v7 = new C6();
FuzzerInjectionPoint(13);
d8.serializer.serialize(v7);