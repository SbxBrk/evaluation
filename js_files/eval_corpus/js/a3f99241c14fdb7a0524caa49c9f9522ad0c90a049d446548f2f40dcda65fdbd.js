
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F3(a5, a6, a7, a8) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    this.c = a8;
FuzzerInjectionPoint(4);
    try {
FuzzerInjectionPoint(5);
        const v9 = /K(x)(x)(x)\3/msg;
FuzzerInjectionPoint(6);
        new F3(v9, a8, v9, a7);
FuzzerInjectionPoint(7);
    } catch(e11) {
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    this.a = a5;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
new F3(-799.6885588042572, -8.017748701115145e+307, -799.6885588042572, 127);
FuzzerInjectionPoint(12);