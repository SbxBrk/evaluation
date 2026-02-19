
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v1 = 12n;
FuzzerInjectionPoint(2);
let v2 = -58051n;
FuzzerInjectionPoint(3);
function f3(a4) {
FuzzerInjectionPoint(4);
    return v1;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
class C5 extends Array {

}
FuzzerInjectionPoint(8);
({"f":v1,"g":C5,...v2} = this);