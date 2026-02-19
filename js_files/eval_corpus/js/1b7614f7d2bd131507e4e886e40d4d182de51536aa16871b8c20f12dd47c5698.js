
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = 5;
FuzzerInjectionPoint(2);
function f1() {
FuzzerInjectionPoint(3);
    eval(-163530867);
FuzzerInjectionPoint(4);
    return v0 = -163530867 % -163530867;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
f1();
FuzzerInjectionPoint(7);