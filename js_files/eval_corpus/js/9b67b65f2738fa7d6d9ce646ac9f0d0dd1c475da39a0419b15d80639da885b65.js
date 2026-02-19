
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(2);
function f4(a5, a6) {
FuzzerInjectionPoint(3);
    const v8 = new Int8Array(Int8Array);
FuzzerInjectionPoint(4);
    const v13 = new ArrayBuffer(845, { maxByteLength: 268435456 });
FuzzerInjectionPoint(5);
    const v14 = new Uint32Array(v13);
FuzzerInjectionPoint(6);
    return v14.set(v8);
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
v3.toString = f4;
FuzzerInjectionPoint(9);
Uint32Array = Float64Array;
FuzzerInjectionPoint(10);
class C17 extends Set {

    [v3] = v3;

}