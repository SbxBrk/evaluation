
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    return f0;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
let v2 = 12n;
FuzzerInjectionPoint(5);
let v3 = -58051n;
FuzzerInjectionPoint(6);
class C4 extends Array {

}
FuzzerInjectionPoint(8);
({"f":v2,"g":C4,...v3} = this);