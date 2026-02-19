
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    this.e = 50287;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
const v3 = new F0();
FuzzerInjectionPoint(6);
delete v3.e;
FuzzerInjectionPoint(7);
for (let v5 = 0; v5 < 5; v5++) {
FuzzerInjectionPoint(8);
    v3["p" + v5] = v5;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);