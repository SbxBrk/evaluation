
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    const v5 = new Uint16Array(a3, a1, a1);
FuzzerInjectionPoint(3);
    function F6(a8, a9) {
FuzzerInjectionPoint(4);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(5);
        this.f = a8;
FuzzerInjectionPoint(6);
        class C10 {

        }
FuzzerInjectionPoint(8);
        function f11(a12) {
FuzzerInjectionPoint(9);
            return f11;
FuzzerInjectionPoint(10);
        }
FuzzerInjectionPoint(11);
        f11.parameters = C10;
FuzzerInjectionPoint(12);
        const v13 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

            0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

            0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,

            0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01, 0x00, 0x0A,

            0x01, 0x00,

        ])));
FuzzerInjectionPoint(18);
        for (let i15 = 0; i15 < 10; i15++) {
FuzzerInjectionPoint(19);
            const v21 = {};
FuzzerInjectionPoint(20);
            const v22 = {};
FuzzerInjectionPoint(21);
            const v23 = {};
FuzzerInjectionPoint(22);
        }
FuzzerInjectionPoint(23);
    }
FuzzerInjectionPoint(24);
    const v24 = new F6(f0, a1);
FuzzerInjectionPoint(25);
    new F6(f0, v24);
FuzzerInjectionPoint(26);
    new F6();
FuzzerInjectionPoint(27);
    return v5;
FuzzerInjectionPoint(28);
}
FuzzerInjectionPoint(29);
f0();
FuzzerInjectionPoint(30);
f0();
FuzzerInjectionPoint(31);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(32);
f0();