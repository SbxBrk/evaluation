
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Date();
FuzzerInjectionPoint(2);
const v2 = v1.toLocaleString();
FuzzerInjectionPoint(3);
function f3(a4) {
FuzzerInjectionPoint(4);
    const t3 = Date.parse;
FuzzerInjectionPoint(5);
    t3(v2);
FuzzerInjectionPoint(6);
    return f3;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
f3.call();
FuzzerInjectionPoint(9);