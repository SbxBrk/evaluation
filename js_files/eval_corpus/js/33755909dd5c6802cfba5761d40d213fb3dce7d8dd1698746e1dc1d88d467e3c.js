
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(2);
function f3(a4, a5) {
FuzzerInjectionPoint(3);
    const v13 = new ArrayBuffer(1024, { maxByteLength: 268435441 });
FuzzerInjectionPoint(4);
    const v14 = new Uint32Array(v13);
FuzzerInjectionPoint(5);
    function f15() {
FuzzerInjectionPoint(6);
        return v14;
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    const v16 = new Uint16Array(Float32Array);
FuzzerInjectionPoint(9);
    function f17() {
FuzzerInjectionPoint(10);
        return Float64Array;
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    Object.defineProperty(f17, Symbol.species, { enumerable: true, value: f15 });
FuzzerInjectionPoint(13);
    Object.defineProperty(v16, "constructor", { enumerable: true, value: f17 });
FuzzerInjectionPoint(14);
    v16.slice();
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
v2.toString = f3;
FuzzerInjectionPoint(17);
Uint32Array = Float64Array;
FuzzerInjectionPoint(18);
class C22 extends Set {

    [v2] = v2;

}