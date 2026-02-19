
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

}
FuzzerInjectionPoint(3);
function f4() {
FuzzerInjectionPoint(4);
    return -5.0;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
const v5 = [-603623652];
FuzzerInjectionPoint(7);
v5.toString = f4;
FuzzerInjectionPoint(8);
("undefined").constructor.fromCharCode(v5, null, 255, C1).localeCompare();