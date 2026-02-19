
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = new Int8Array(3036);
FuzzerInjectionPoint(2);
function f6(a7, a8, a9) {
FuzzerInjectionPoint(3);
    -a9;
FuzzerInjectionPoint(4);
    const v11 = [-1000000.0,-4.0,0.8001481853982213,NaN,-1.2588228100373335,NaN,4.790138581879706,0.37294717680582157,-4.0];
FuzzerInjectionPoint(5);
    const v12 = [-2.220446049250313e-16,3.370178617236892,351.5120790226979];
FuzzerInjectionPoint(6);
    const v13 = [-Infinity,8.72776997471745e+307,3.0];
FuzzerInjectionPoint(7);
    const v14 = [v13,v12,v13];
FuzzerInjectionPoint(8);
    [v12,v12,v14,v13,v14];
FuzzerInjectionPoint(9);
    new Int8Array(65535);
FuzzerInjectionPoint(10);
    new Int8Array(257);
FuzzerInjectionPoint(11);
    const v26 = new Uint32Array(16);
FuzzerInjectionPoint(12);
    v26[2418] &&= 65535;
FuzzerInjectionPoint(13);
    let v27;
FuzzerInjectionPoint(14);
    try {
FuzzerInjectionPoint(15);
    const t0 = 257;
FuzzerInjectionPoint(16);
    v27 = t0(129, 1409203643);
FuzzerInjectionPoint(17);
    } catch (e) {}
FuzzerInjectionPoint(18);
    class C28 {

        static [65535] = v26;

        128;

        [257];

        [v11] = v27;

    }
FuzzerInjectionPoint(24);
    new C28();
FuzzerInjectionPoint(25);
    new C28();
FuzzerInjectionPoint(26);
    a7 & a7;
FuzzerInjectionPoint(27);
    const v35 = {

        ...f6,

        get f() {
FuzzerInjectionPoint(30);
            return 129;
FuzzerInjectionPoint(31);
        },

        68: Int8Array,

        f: v4,

        b: a7,

        h: a8,

        set c(a34) {
FuzzerInjectionPoint(37);
        },

        e: 10,

        a: v4,

    };
FuzzerInjectionPoint(41);
    return v35;
FuzzerInjectionPoint(42);
}
FuzzerInjectionPoint(43);
f6(BigInt64Array, BigInt64Array, 129);
FuzzerInjectionPoint(44);
f6(129, f6, f6);