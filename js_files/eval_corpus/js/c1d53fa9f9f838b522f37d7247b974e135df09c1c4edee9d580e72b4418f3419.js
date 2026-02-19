
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F1(a3, a4) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v5 = new F1("-10068", F1);
FuzzerInjectionPoint(5);
function f6(a7, a8) {
FuzzerInjectionPoint(6);
    JSON.stringify(a7, a7);
FuzzerInjectionPoint(7);
    return JSON;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
f6([f6,v5,"-10068"]);
FuzzerInjectionPoint(10);