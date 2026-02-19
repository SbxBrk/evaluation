
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Int32Array();
FuzzerInjectionPoint(2);
function f2() {
FuzzerInjectionPoint(3);
    const t2 = Array(122);
FuzzerInjectionPoint(4);
    t2[109] = 122;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
Object.defineProperty(v1, "toString", { enumerable: true, value: f2 });
FuzzerInjectionPoint(7);
v1[3] = v1;
FuzzerInjectionPoint(8);