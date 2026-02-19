
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = 3;
FuzzerInjectionPoint(2);
v0++;
FuzzerInjectionPoint(3);
const v3 = new Float64Array(v0);
FuzzerInjectionPoint(4);
function f4() {
FuzzerInjectionPoint(5);
    return -579155.4628523088;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
v3.valueOf = f4;
FuzzerInjectionPoint(8);
v3[1] = v3;
FuzzerInjectionPoint(9);
v3.toSorted();
FuzzerInjectionPoint(10);