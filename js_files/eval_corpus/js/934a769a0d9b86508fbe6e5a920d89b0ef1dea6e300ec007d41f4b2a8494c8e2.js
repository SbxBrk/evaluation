
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
/SnLa.Aa(?!bbb|bb)c*/dvgiy;
FuzzerInjectionPoint(2);
function f16(a17) {
FuzzerInjectionPoint(3);
    const v23 = {

        ["4"](a19) {
FuzzerInjectionPoint(5);
        },

        set a(a21) {
FuzzerInjectionPoint(7);
            "symbol" / a21;
FuzzerInjectionPoint(8);
            Object.defineProperty("4", a17, { configurable: true, enumerable: true, set: f16 });
FuzzerInjectionPoint(9);
        },

        [Float32Array]: Uint8Array,

    };
FuzzerInjectionPoint(12);
    const v24 = v23.__lookupSetter__;
FuzzerInjectionPoint(13);
    try { v24(); } catch (e) {}
FuzzerInjectionPoint(14);
    const v26 = [1000.0,-1000.0];
FuzzerInjectionPoint(15);
    class C27 {

        98;

        static 10 = 512;

    }
FuzzerInjectionPoint(19);
    const v28 = new C27();
FuzzerInjectionPoint(20);
    new C27();
FuzzerInjectionPoint(21);
    new C27();
FuzzerInjectionPoint(22);
    v26[1] = v26;
FuzzerInjectionPoint(23);
    for (let v31 = 0; v31 < 94; v31++) {
FuzzerInjectionPoint(24);
        [5];
FuzzerInjectionPoint(25);
        const v33 = [Int16Array];
FuzzerInjectionPoint(26);
        ["message",v33,v33,v31,v28];
FuzzerInjectionPoint(27);
    }
FuzzerInjectionPoint(28);
    %OptimizeFunctionOnNextCall(f16);
FuzzerInjectionPoint(29);
    class C35 {

        #n(a37, a38) {
FuzzerInjectionPoint(31);
        }

    }
FuzzerInjectionPoint(33);
    try { new C35(); } catch (e) {}
FuzzerInjectionPoint(34);
    const t33 = -4294967295;
FuzzerInjectionPoint(35);
    t33[65536] = BigUint64Array;
FuzzerInjectionPoint(36);
}
FuzzerInjectionPoint(37);
f16();
FuzzerInjectionPoint(38);
f16();
FuzzerInjectionPoint(39);
f16();