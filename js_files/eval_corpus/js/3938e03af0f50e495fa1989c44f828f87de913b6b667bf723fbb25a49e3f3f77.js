
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3) {
FuzzerInjectionPoint(2);
    a3();
FuzzerInjectionPoint(3);
    return Date;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
const v6 = new Promise(f1);
FuzzerInjectionPoint(6);
v6.then(Date, Date);
FuzzerInjectionPoint(7);