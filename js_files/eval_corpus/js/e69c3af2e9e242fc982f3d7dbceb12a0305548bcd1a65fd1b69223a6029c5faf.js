
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [2.0];
FuzzerInjectionPoint(2);
v0.length = [1935898983];
FuzzerInjectionPoint(3);
const v2 = [-2.0,0.4687064970083057,1.7976931348623157e+308,2.0];
FuzzerInjectionPoint(4);
class C3 {

    2147483647;

    g = v0;

    2981 = v2;

}
FuzzerInjectionPoint(9);
const v4 = new C3();
FuzzerInjectionPoint(10);
d8.serializer.serialize(v4);