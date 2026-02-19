
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v2 = new F0();
FuzzerInjectionPoint(5);
const v4 = [v2,{ 2334: v2 }];
FuzzerInjectionPoint(6);
function f6() {
FuzzerInjectionPoint(7);
    return F0;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
JSON.parse(JSON.stringify(v4), f6);
FuzzerInjectionPoint(10);