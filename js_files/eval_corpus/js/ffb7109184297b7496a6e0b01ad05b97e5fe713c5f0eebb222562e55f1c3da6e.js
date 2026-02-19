
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    this.f = 536870887;
FuzzerInjectionPoint(4);
    this.d = 536870887;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
const v3 = new F0();
FuzzerInjectionPoint(7);
for (const v4 in v3) {
FuzzerInjectionPoint(8);
    function f5() {
FuzzerInjectionPoint(9);
        for (let v6 = 0; v6 < 5; v6++) {
FuzzerInjectionPoint(10);
        }
FuzzerInjectionPoint(11);
        Int32Array[11] **= 256;
FuzzerInjectionPoint(12);
        return v3;
FuzzerInjectionPoint(13);
    }
FuzzerInjectionPoint(14);
    %OptimizeFunctionOnNextCall(f5);
FuzzerInjectionPoint(15);
    f5();
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);