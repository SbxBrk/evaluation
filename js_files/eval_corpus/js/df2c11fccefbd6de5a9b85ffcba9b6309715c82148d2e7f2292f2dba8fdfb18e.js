
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = constructor().Error;
FuzzerInjectionPoint(2);
v2.stackTraceLimit = v2;
FuzzerInjectionPoint(3);
function f4(a5, a6) {
FuzzerInjectionPoint(4);
    a6();
FuzzerInjectionPoint(5);
    return a6;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
const v9 = new Promise(f4);
FuzzerInjectionPoint(8);
v9.then(Date, Date);
FuzzerInjectionPoint(9);