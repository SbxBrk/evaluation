
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v1 = 536870889n;
FuzzerInjectionPoint(2);
function f2(a3, a4, a5) {
FuzzerInjectionPoint(3);
    this.console.trace();
FuzzerInjectionPoint(4);
    return v1 -= -9223372036854775808n;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
const v9 = f2();
FuzzerInjectionPoint(7);
f2();
FuzzerInjectionPoint(8);
f2(v9, -9223372036854775808n, v1);
FuzzerInjectionPoint(9);