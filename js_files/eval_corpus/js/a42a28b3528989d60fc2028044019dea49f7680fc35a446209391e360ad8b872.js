
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    return "-9007199254740990";
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v5 = { maxByteLength: 38721.29611928039 };
FuzzerInjectionPoint(5);
const v7 = new ArrayBuffer(10, v5);
FuzzerInjectionPoint(6);
const v9 = new Float32Array(v7);
FuzzerInjectionPoint(7);
v9.toString = f1;
FuzzerInjectionPoint(8);
v9[1] = v9;
FuzzerInjectionPoint(9);
const v11 = new ArrayBuffer(129, v5);
FuzzerInjectionPoint(10);
const v12 = new Uint32Array(v11);
FuzzerInjectionPoint(11);
v12.set(v9);
FuzzerInjectionPoint(12);