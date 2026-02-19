
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(2);
function f3() {
FuzzerInjectionPoint(3);
    function f4(a5, a6) {
FuzzerInjectionPoint(4);
        for (let i = 0; i < 5; i++) {
FuzzerInjectionPoint(5);
            const v8 = new Uint32Array(10);
FuzzerInjectionPoint(6);
            const v13 = new SharedArrayBuffer(125, { maxByteLength: 125 });
FuzzerInjectionPoint(7);
            const v14 = new Uint32Array(v13);
FuzzerInjectionPoint(8);
            v14.set(v8);
FuzzerInjectionPoint(9);
        }
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
    return f4;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
function f16(a17) {
FuzzerInjectionPoint(14);
    return a17;
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
Object.defineProperty(v2, Symbol.toPrimitive, { get: f3, set: f16 });
FuzzerInjectionPoint(17);
class C20 extends Set {

    [v2] = v2;

}