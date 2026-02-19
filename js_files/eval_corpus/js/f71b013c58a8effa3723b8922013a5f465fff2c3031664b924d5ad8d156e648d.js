
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v15 = new Int32Array(1);
FuzzerInjectionPoint(2);
v15.reverse();
FuzzerInjectionPoint(3);
function f17() {
FuzzerInjectionPoint(4);
    return f17;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
with (Int32Array) {
FuzzerInjectionPoint(7);
    f17();
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);