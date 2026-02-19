
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

    0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

    0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,

    0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01, 0x00, 0x0A,

    0x01, 0x00,

])));
FuzzerInjectionPoint(7);
let v1 = /XG+/my;
FuzzerInjectionPoint(8);
function f2(a3, a4, a5) {
FuzzerInjectionPoint(9);
    function f6(a7, a8, a9) {
FuzzerInjectionPoint(10);
        function f10() {
FuzzerInjectionPoint(11);
            for (let v11 = 0; v11 < 5; v11++) {
FuzzerInjectionPoint(12);
                new Int16Array();
FuzzerInjectionPoint(13);
                Int16Array <<= Int16Array;
FuzzerInjectionPoint(14);
                v1 = v11;
FuzzerInjectionPoint(15);
                function F14(a16, a17) {
FuzzerInjectionPoint(16);
                    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(17);
                    function f18() {
FuzzerInjectionPoint(18);
                        a17(v0, v11);
FuzzerInjectionPoint(19);
                        return v11;
FuzzerInjectionPoint(20);
                    }
FuzzerInjectionPoint(21);
                    this.constructor = f18;
FuzzerInjectionPoint(22);
                    const t25 = this.constructor;
FuzzerInjectionPoint(23);
                    t25();
FuzzerInjectionPoint(24);
                }
FuzzerInjectionPoint(25);
                new F14(Int16Array, f2);
FuzzerInjectionPoint(26);
                f10();
FuzzerInjectionPoint(27);
            }
FuzzerInjectionPoint(28);
            return f10;
FuzzerInjectionPoint(29);
        }
FuzzerInjectionPoint(30);
        Object.defineProperty(f10, "toString", { writable: true, enumerable: true, value: f10 });
FuzzerInjectionPoint(31);
        f10.toString(f2, f6, a7);
FuzzerInjectionPoint(32);
        return f10;
FuzzerInjectionPoint(33);
    }
FuzzerInjectionPoint(34);
    try { f6(v1, v0, a4); } catch (e) {}
FuzzerInjectionPoint(35);
    return v1;
FuzzerInjectionPoint(36);
}
FuzzerInjectionPoint(37);
f2();
FuzzerInjectionPoint(38);
%OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(39);
f2(f2, v0, v0);