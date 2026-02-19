
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
for (const v1 of "execution") {
FuzzerInjectionPoint(2);
    gc({ execution: "async", type: "minor" });
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function F7(a9) {
FuzzerInjectionPoint(5);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(6);
    /(?<a>(?<b>(?<c>(?<d>.).).).)/udg.test(a9);
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
new F7(F7);
FuzzerInjectionPoint(9);