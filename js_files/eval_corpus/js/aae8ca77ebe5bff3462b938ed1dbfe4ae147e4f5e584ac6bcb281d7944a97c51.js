
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0(a2) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    const v3 = [-39424,4294967297,-9007199254740991,-11,-21481];
FuzzerInjectionPoint(4);
    new Uint32Array(v3);
FuzzerInjectionPoint(5);
    v3[102] = 103;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
new F0(F0);
FuzzerInjectionPoint(8);
new F0();
FuzzerInjectionPoint(9);