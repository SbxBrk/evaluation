
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = new ArrayBuffer(13, { maxByteLength: 512 });
FuzzerInjectionPoint(2);
const v6 = new Float32Array(v4);
FuzzerInjectionPoint(3);
class C8 {

    h = Int16Array;

}
FuzzerInjectionPoint(6);
const v9 = new C8();
FuzzerInjectionPoint(7);
const t6 = v9.h;
FuzzerInjectionPoint(8);
new t6(v6);