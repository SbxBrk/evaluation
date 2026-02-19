
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f4(a5, a6, a7) {
FuzzerInjectionPoint(2);
    let v8;
FuzzerInjectionPoint(3);
    try { v8 = Uint8Array(); } catch (e) {}
FuzzerInjectionPoint(4);
    const t3 = "257";
FuzzerInjectionPoint(5);
    delete t3[v8];
FuzzerInjectionPoint(6);
    const v10 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

        0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

        0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,

        0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01, 0x00, 0x0A,

        0x01, 0x00,

    ])));
FuzzerInjectionPoint(12);
    const v11 = 1024 >>> Uint32Array;
FuzzerInjectionPoint(13);
    const v12 = [0.10281860495791983,-882934.3575712838,5.086074806086066e+307,1000000000.0,477.97019146969615,-2.2250738585072014e-308,34410.487750383676,Infinity,-1.1265646683982815e+308];
FuzzerInjectionPoint(14);
    function f13(a14, a15, a16) {
FuzzerInjectionPoint(15);
        try { a14(); } catch (e) {}
FuzzerInjectionPoint(16);
        const v18 = [-2105207577];
FuzzerInjectionPoint(17);
        const v19 = [834442577,-256,-14,-2147483649,2147483649,-9223372036854775807,-133358295,1200890206];
FuzzerInjectionPoint(18);
        function f22(a23, a24) {
FuzzerInjectionPoint(19);
            const v27 = {

                set g(a26) {
FuzzerInjectionPoint(21);
                },

                ...v18,

                [1886]: "undefined",

                ...v19,

            };
FuzzerInjectionPoint(26);
            class C29 {

                static #e;

                [2.220446049250313e-16];

                536870888 = C29;

            }
FuzzerInjectionPoint(31);
            const v30 = new C29();
FuzzerInjectionPoint(32);
            v30[536870888] = v30;
FuzzerInjectionPoint(33);
            return C29;
FuzzerInjectionPoint(34);
        }
FuzzerInjectionPoint(35);
        f22();
FuzzerInjectionPoint(36);
        f22();
FuzzerInjectionPoint(37);
        f22();
FuzzerInjectionPoint(38);
        a14.g = a16;
FuzzerInjectionPoint(39);
        a14.g = a5;
FuzzerInjectionPoint(40);
        a14.g = a14;
FuzzerInjectionPoint(41);
        try { Int32Array(Int32Array, v11); } catch (e) {}
FuzzerInjectionPoint(42);
        function f36(a37, a38, a39) {
FuzzerInjectionPoint(43);
            try { a37(f13); } catch (e) {}
FuzzerInjectionPoint(44);
            const v41 = {};
FuzzerInjectionPoint(45);
            return a7;
FuzzerInjectionPoint(46);
        }
FuzzerInjectionPoint(47);
        f36.e = f36;
FuzzerInjectionPoint(48);
        f36();
FuzzerInjectionPoint(49);
        const v43 = {};
FuzzerInjectionPoint(50);
        return "257";
FuzzerInjectionPoint(51);
    }
FuzzerInjectionPoint(52);
    return f13(v12);
FuzzerInjectionPoint(53);
}
FuzzerInjectionPoint(54);
f4(Uint8Array, "257", 1024);
FuzzerInjectionPoint(55);
f4("257", Uint8Array, Uint32Array);
FuzzerInjectionPoint(56);
%OptimizeFunctionOnNextCall(f4);
FuzzerInjectionPoint(57);
f4();