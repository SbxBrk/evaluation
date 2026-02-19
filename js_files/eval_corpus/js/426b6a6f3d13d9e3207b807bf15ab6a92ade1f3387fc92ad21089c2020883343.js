
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v1 = -8630n;
FuzzerInjectionPoint(2);
v1 **= 255n;
FuzzerInjectionPoint(3);
class C2 {

    [v1];

}