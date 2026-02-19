
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F2(a4, a5) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    a5--;
FuzzerInjectionPoint(4);
    this.c = a5;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
const v7 = new F2(1322012189, -65536);
FuzzerInjectionPoint(7);
const v9 = ({}).constructor;
FuzzerInjectionPoint(8);
v9.seal(v7);
FuzzerInjectionPoint(9);
const v11 = v9.freeze(v7);
FuzzerInjectionPoint(10);
const t9 = v11.constructor;
FuzzerInjectionPoint(11);
new t9();
FuzzerInjectionPoint(12);
v11.e = v11;
FuzzerInjectionPoint(13);