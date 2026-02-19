
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    return f0;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v2 = [f0,f0,f0,f0,f0];
FuzzerInjectionPoint(5);
v2.numeric = f0;
FuzzerInjectionPoint(6);
("38657").localeCompare("HE", "HE", v2);
FuzzerInjectionPoint(7);