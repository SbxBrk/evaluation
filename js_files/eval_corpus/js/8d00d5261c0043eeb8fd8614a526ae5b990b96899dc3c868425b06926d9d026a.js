
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
}
FuzzerInjectionPoint(3);
const v1 = [-1.7976931348623157e+308,-3.9691683430800033,-5.0,-2.2250738585072014e-308];
FuzzerInjectionPoint(4);
const v2 = [337.05924815727985,859.1644951519327,2.220446049250313e-16,3.0,918.804032388844];
FuzzerInjectionPoint(5);
v2[Symbol.toPrimitive] = f0;
FuzzerInjectionPoint(6);
class C7 {

    2147483647;

    [v2] = v1;

    [536870888] = -472338630;

}
FuzzerInjectionPoint(11);
const v8 = new C7();
FuzzerInjectionPoint(12);
d8.serializer.serialize(v8);