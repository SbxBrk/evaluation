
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
const v10 = ({}).constructor.freeze(v7);
FuzzerInjectionPoint(8);
const t7 = v10.constructor;
FuzzerInjectionPoint(9);
new t7();
FuzzerInjectionPoint(10);
v10.e = v10;
FuzzerInjectionPoint(11);