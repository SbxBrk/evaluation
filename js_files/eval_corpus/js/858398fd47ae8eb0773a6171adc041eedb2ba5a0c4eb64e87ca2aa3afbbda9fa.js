
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v1 = 5;
FuzzerInjectionPoint(2);
v1--;
FuzzerInjectionPoint(3);
const v4 = new Float64Array(v1);
FuzzerInjectionPoint(4);
function f5(a6) {
FuzzerInjectionPoint(5);
    return -7.957952771024477;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
v4.toString = f5;
FuzzerInjectionPoint(8);
v4[3] = v4;
FuzzerInjectionPoint(9);
v4["toSorted"]();
FuzzerInjectionPoint(10);