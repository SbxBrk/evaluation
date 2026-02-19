
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = {

    m(a1, a2, a3) {
FuzzerInjectionPoint(3);
        return this;
FuzzerInjectionPoint(4);
    },

};
FuzzerInjectionPoint(6);
function f6() {
FuzzerInjectionPoint(7);
    function f7(a8, a9, a10) {
FuzzerInjectionPoint(8);
        return f7;
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    const v11 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

        0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

        0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,

        0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01, 0x00, 0x0A,

        0x01, 0x00,

    ])));
FuzzerInjectionPoint(16);
    function f12(a13, a14) {
FuzzerInjectionPoint(17);
        function f15() {
FuzzerInjectionPoint(18);
            const v16 = [-9223372036854775808,-4];
FuzzerInjectionPoint(19);
            function f17(a18) {
FuzzerInjectionPoint(20);
                Math.acos(Math);
FuzzerInjectionPoint(21);
                Math.tanh(v16);
FuzzerInjectionPoint(22);
            }
FuzzerInjectionPoint(23);
            f17(Int8Array);
FuzzerInjectionPoint(24);
            %OptimizeFunctionOnNextCall(f17);
FuzzerInjectionPoint(25);
            return f15;
FuzzerInjectionPoint(26);
        }
FuzzerInjectionPoint(27);
        f15();
FuzzerInjectionPoint(28);
        v4[Symbol.search] = f7;
FuzzerInjectionPoint(29);
        f15();
FuzzerInjectionPoint(30);
        return f6;
FuzzerInjectionPoint(31);
    }
FuzzerInjectionPoint(32);
    v11.valueOf = f12;
FuzzerInjectionPoint(33);
    v11.valueOf();
FuzzerInjectionPoint(34);
    return Int8Array;
FuzzerInjectionPoint(35);
}
FuzzerInjectionPoint(36);
f6.d = Int8Array;
FuzzerInjectionPoint(37);
f6();
FuzzerInjectionPoint(38);
f6();
FuzzerInjectionPoint(39);
%OptimizeFunctionOnNextCall(f6);
FuzzerInjectionPoint(40);
f6();