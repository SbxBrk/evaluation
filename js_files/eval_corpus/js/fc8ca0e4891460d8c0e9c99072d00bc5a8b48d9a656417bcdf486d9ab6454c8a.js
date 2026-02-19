
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-1.7976931348623157e+308,Infinity,4.0,-Infinity];
FuzzerInjectionPoint(2);
const v1 = [9.425489623044433e+307,-1000000000.0,-1000000.0,-962.9529360886091,-1000.0,-1000000000000.0];
FuzzerInjectionPoint(3);
class C2 {

}
FuzzerInjectionPoint(5);
C2[4281790844] = C2;
FuzzerInjectionPoint(6);
const v3 = new C2();
FuzzerInjectionPoint(7);
v3[4281790844] = v3;
FuzzerInjectionPoint(8);
new C2();
FuzzerInjectionPoint(9);
[0.4238210890853583,-1.3589733912169065e+308];
FuzzerInjectionPoint(10);
function f6() {
FuzzerInjectionPoint(11);
    return f6;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
const v7 = f6.toString();
FuzzerInjectionPoint(14);
v7.toLowerCase(v7, v3, v0, v1);