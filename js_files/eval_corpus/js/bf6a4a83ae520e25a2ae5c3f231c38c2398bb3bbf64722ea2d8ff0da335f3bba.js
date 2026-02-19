
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = [1000000.0,128.27171097499968,1000000.0,-0.0,37.7133214126809,3.524437328103886,NaN];
FuzzerInjectionPoint(2);
function f3(a4, a5) {
FuzzerInjectionPoint(3);
    v2[a4];
FuzzerInjectionPoint(4);
    return "fY";
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
f3("-256");
FuzzerInjectionPoint(7);
f3("fY");
FuzzerInjectionPoint(8);