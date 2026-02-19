
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [43680,-536870912,4294967297,9332,9223372036854775807,-9223372036854775808,-9,43727,1175231882];
FuzzerInjectionPoint(2);
class C2 {

    2981 = v1;

    9 = 4294967295n;

}
FuzzerInjectionPoint(6);
const v3 = new C2();
FuzzerInjectionPoint(7);
for (const v4 in v3) {
FuzzerInjectionPoint(8);
}