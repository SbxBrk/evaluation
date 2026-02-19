
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Int16Array();
FuzzerInjectionPoint(2);
function f2() {
FuzzerInjectionPoint(3);
    return f2;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
v1[Symbol] = f2;
FuzzerInjectionPoint(6);
new Uint8ClampedArray(536870889);
FuzzerInjectionPoint(7);
v1.length;
FuzzerInjectionPoint(8);