
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const t0 = constructor().Error;
FuzzerInjectionPoint(2);
t0.stackTraceLimit = -1752314551;
FuzzerInjectionPoint(3);
function f5(a6, a7) {
FuzzerInjectionPoint(4);
    a7();
FuzzerInjectionPoint(5);
    return Date;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
const v10 = new Promise(f5);
FuzzerInjectionPoint(8);
v10.then(Date, Date);
FuzzerInjectionPoint(9);