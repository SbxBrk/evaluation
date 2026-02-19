
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    this.c = 39522;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
class C3 {

    constructor(a5) {
FuzzerInjectionPoint(7);
        function f6() {
FuzzerInjectionPoint(8);
            return a5;
FuzzerInjectionPoint(9);
        }
FuzzerInjectionPoint(10);
    }

    #o(a8, a9) {
FuzzerInjectionPoint(12);
        [1000000000000.0,-1000000000.0,1000.0];
FuzzerInjectionPoint(13);
        [1.0,-5.0,0.2595086363245167,432940.9003088444,-1000000000.0,-1.0,4.159960846439459,-4.0];
FuzzerInjectionPoint(14);
        [-0.0,-1e-15,-Infinity,82174.57181491354,-0.0,6.780439047760542,-0.0,-Infinity];
FuzzerInjectionPoint(15);
        return a9;
FuzzerInjectionPoint(16);
    }

    static n(a14, a15) {
FuzzerInjectionPoint(18);
        const v19 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

            0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x0B,

            0x01, 0x60, 0x07, 0x7C, 0x7C, 0x7F, 0x7D, 0x7F, 0x7E, 0x7E,

            0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x03, 0x01,

            0x00, 0x08, 0x0D, 0x03, 0x01, 0x00, 0x00, 0x06, 0x06, 0x01,

            0x7E, 0x00, 0x42, 0x0C, 0x0B, 0x07, 0x07, 0x01, 0x03, 0x77,

            0x67, 0x30, 0x03, 0x00, 0x09, 0x01, 0x00, 0x0A, 0x01, 0x00,

        ])));
FuzzerInjectionPoint(26);
        v19.exports;
FuzzerInjectionPoint(27);
        [];
FuzzerInjectionPoint(28);
        return F0;
FuzzerInjectionPoint(29);
    }

}
FuzzerInjectionPoint(31);
[];
FuzzerInjectionPoint(32);
[];
FuzzerInjectionPoint(33);
F0[2091] = C3;
FuzzerInjectionPoint(34);
try { C3.pow(); } catch (e) {}
FuzzerInjectionPoint(35);
C3.d = C3;
FuzzerInjectionPoint(36);
F0 === "symbol";
FuzzerInjectionPoint(37);
const v31 = [];
FuzzerInjectionPoint(38);
try { v31.findLastIndex(); } catch (e) {}
FuzzerInjectionPoint(39);
[4294967297,9007199254740991,1308773362,1073741825,3,-1073741824,9,-2113493042];
FuzzerInjectionPoint(40);
function f34() {
FuzzerInjectionPoint(41);
    for (let v35 = 0; v35 < 5; v35++) {
FuzzerInjectionPoint(42);
        v35 - v35;
FuzzerInjectionPoint(43);
        let v37 = 2;
FuzzerInjectionPoint(44);
        v37++;
FuzzerInjectionPoint(45);
        v37++;
FuzzerInjectionPoint(46);
        const v41 = new Float32Array(v37);
FuzzerInjectionPoint(47);
        v41[1] = v41;
FuzzerInjectionPoint(48);
        v41.toSorted();
FuzzerInjectionPoint(49);
        v35 - v35;
FuzzerInjectionPoint(50);
        const v44 = /1foo(?<=bar)baz/mdviy;
FuzzerInjectionPoint(51);
        v44.ignoreCase;
FuzzerInjectionPoint(52);
        const v46 = /(\xed\xb0\x80)\x01/ms;
FuzzerInjectionPoint(53);
        const v47 = [1073741824,-536870912];
FuzzerInjectionPoint(54);
        function f48(a49) {
FuzzerInjectionPoint(55);
            const v50 = { a: v44, arguments: v47, a: v46 };
FuzzerInjectionPoint(56);
            return v35;
FuzzerInjectionPoint(57);
        }
FuzzerInjectionPoint(58);
    }
FuzzerInjectionPoint(59);
    return f34;
FuzzerInjectionPoint(60);
}
FuzzerInjectionPoint(61);
f34();
FuzzerInjectionPoint(62);
f34();
FuzzerInjectionPoint(63);
%OptimizeMaglevOnNextCall(f34);
FuzzerInjectionPoint(64);
f34();