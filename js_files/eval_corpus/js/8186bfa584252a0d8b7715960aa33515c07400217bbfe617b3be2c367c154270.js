
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    return -929.3373325318146;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v2 = [-603623652];
FuzzerInjectionPoint(5);
v2.toString = f1;
FuzzerInjectionPoint(6);
("undefined").constructor.fromCharCode(v2).localeCompare();
FuzzerInjectionPoint(7);