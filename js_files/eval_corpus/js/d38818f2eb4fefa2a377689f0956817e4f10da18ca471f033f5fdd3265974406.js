
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    return a1;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v3 = ([-1.7976931348623157e+308,-3.9691683430800033,-5.0,-2.2250738585072014e-308]).slice(f0, f0);
FuzzerInjectionPoint(5);
class C5 {

    [536870888] = v3;

}
FuzzerInjectionPoint(8);
const v6 = new C5();
FuzzerInjectionPoint(9);
d8.serializer.serialize(v6);