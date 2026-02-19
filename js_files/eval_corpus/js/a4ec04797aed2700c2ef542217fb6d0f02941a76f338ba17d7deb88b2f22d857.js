
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    const v2 = /(?<a>(?<b>(?<c>(?<d>.).).).)/udg;
FuzzerInjectionPoint(4);
    v2.e = v2;
FuzzerInjectionPoint(5);
    v2.test(F0);
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
new F0();
FuzzerInjectionPoint(8);