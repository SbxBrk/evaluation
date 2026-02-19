
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

    static e = 9007199254740990;

}
FuzzerInjectionPoint(4);
const v4 = new Float32Array(8);
FuzzerInjectionPoint(5);
function f5() {
FuzzerInjectionPoint(6);
    return C1.e;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
v4.toString = f5;
FuzzerInjectionPoint(9);
v4[4] = v4;
FuzzerInjectionPoint(10);
const v12 = new ArrayBuffer(1022, { maxByteLength: 268435456 });
FuzzerInjectionPoint(11);
const v13 = new Int16Array(v12);
FuzzerInjectionPoint(12);
v13.set(v4);