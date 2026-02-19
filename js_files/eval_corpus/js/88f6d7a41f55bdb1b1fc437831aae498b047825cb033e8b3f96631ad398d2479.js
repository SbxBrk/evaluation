
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0(a2) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    /(?<a>(?<b>(?<c>(?<d>.).).).)/udg.test(a2);
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
new F0();
FuzzerInjectionPoint(6);
const v7 = /9[\cA]/msg.constructor;
FuzzerInjectionPoint(7);
v7.input = v7;
FuzzerInjectionPoint(8);