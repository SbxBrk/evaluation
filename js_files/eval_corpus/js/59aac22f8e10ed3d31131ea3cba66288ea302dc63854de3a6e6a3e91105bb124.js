
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Int32Array(4.0, 4.0, Int32Array);
FuzzerInjectionPoint(2);
function f3() {
FuzzerInjectionPoint(3);
    const v6 = Array(122);
FuzzerInjectionPoint(4);
    v6[109] = 4.0;
FuzzerInjectionPoint(5);
    v6[109] = 122;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
Object.defineProperty(v2, "toString", { enumerable: true, value: f3 });
FuzzerInjectionPoint(8);
v2[3] = v2;
FuzzerInjectionPoint(9);