
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v18 = new Uint16Array();
FuzzerInjectionPoint(2);
v18["-4096"];
FuzzerInjectionPoint(3);
function f22() {
FuzzerInjectionPoint(4);
    return arguments;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);