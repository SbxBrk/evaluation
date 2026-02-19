
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Float32Array(3354);
FuzzerInjectionPoint(2);
function f3() {
FuzzerInjectionPoint(3);
    return v2.sort();
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
const v5 = f3();
FuzzerInjectionPoint(6);
v5[2845] = v5;
FuzzerInjectionPoint(7);
f3();
FuzzerInjectionPoint(8);