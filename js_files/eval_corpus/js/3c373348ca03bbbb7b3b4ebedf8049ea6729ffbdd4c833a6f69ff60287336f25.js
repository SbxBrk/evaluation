
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    return f0;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
with (Date) {
FuzzerInjectionPoint(5);
    function f4(a5, a6, a7) {
FuzzerInjectionPoint(6);
        function f8(a9) {
FuzzerInjectionPoint(7);
            function f10(a11) {
FuzzerInjectionPoint(8);
                return a11;
FuzzerInjectionPoint(9);
            }
FuzzerInjectionPoint(10);
            Symbol.description;
FuzzerInjectionPoint(11);
            Symbol.for();
FuzzerInjectionPoint(12);
            const v15 = Symbol.toPrimitive;
FuzzerInjectionPoint(13);
            v15.description;
FuzzerInjectionPoint(14);
            Symbol.for(a5);
FuzzerInjectionPoint(15);
            Symbol[v15] = f10;
FuzzerInjectionPoint(16);
            const v18 = Symbol.toPrimitive;
FuzzerInjectionPoint(17);
            Symbol.for(v18.description);
FuzzerInjectionPoint(18);
            const v21 = v18.description;
FuzzerInjectionPoint(19);
            v21.length = v21;
FuzzerInjectionPoint(20);
            const v22 = Symbol.for();
FuzzerInjectionPoint(21);
            Symbol.for(v22.description);
FuzzerInjectionPoint(22);
            v22.description;
FuzzerInjectionPoint(23);
            const v26 = Symbol.for(a6);
FuzzerInjectionPoint(24);
            Symbol[v18] = Symbol;
FuzzerInjectionPoint(25);
            const v27 = Symbol.toPrimitive;
FuzzerInjectionPoint(26);
            const v28 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

                0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

                0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,

                0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01, 0x00, 0x0A,

                0x01, 0x00,

            ])));
FuzzerInjectionPoint(32);
            Symbol.for();
FuzzerInjectionPoint(33);
            Symbol[v27] = Symbol;
FuzzerInjectionPoint(34);
            const v31 = {

                [Symbol]() {
FuzzerInjectionPoint(36);
                },

            };
FuzzerInjectionPoint(38);
            v31.f = v31;
FuzzerInjectionPoint(39);
            v31.b = v31;
FuzzerInjectionPoint(40);
            return v26;
FuzzerInjectionPoint(41);
        }
FuzzerInjectionPoint(42);
        f8(f8(f0));
FuzzerInjectionPoint(43);
        f8();
FuzzerInjectionPoint(44);
        try { prototype(prototype); } catch (e) {}
FuzzerInjectionPoint(45);
        f0[92] = a6;
FuzzerInjectionPoint(46);
        SharedArrayBuffer.b = SharedArrayBuffer;
FuzzerInjectionPoint(47);
        SharedArrayBuffer.growable;
FuzzerInjectionPoint(48);
        DataView.bind();
FuzzerInjectionPoint(49);
        return [0.10281860495791983,-882934.3575712838,5.086074806086066e+307,1000000000.0,477.97019146969615,-2.2250738585072014e-308,34410.487750383676,Infinity,-1.1265646683982815e+308];
FuzzerInjectionPoint(50);
    }
FuzzerInjectionPoint(51);
    const v42 = f4(f4(), f4, Date);
FuzzerInjectionPoint(52);
    %OptimizeFunctionOnNextCall(f4);
FuzzerInjectionPoint(53);
    f4(Date, Date, v42);
FuzzerInjectionPoint(54);
}