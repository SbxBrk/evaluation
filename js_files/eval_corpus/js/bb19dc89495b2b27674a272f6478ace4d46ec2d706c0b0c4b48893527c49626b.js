
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
new BigInt64Array(1994);
FuzzerInjectionPoint(2);
const v5 = new Int16Array(6);
FuzzerInjectionPoint(3);
const v8 = [2.2250738585072014e-308,0.39263242420380107,700.9901703170863,-8.010208843780207e+307,1e-15];
FuzzerInjectionPoint(4);
const v9 = %WasmStruct();
FuzzerInjectionPoint(5);
v8.__proto__ = v9;
FuzzerInjectionPoint(6);
Date();
FuzzerInjectionPoint(7);
new Uint8Array(6);
FuzzerInjectionPoint(8);
class C13 extends Int16Array {

    static [BigInt64Array];

    #a;

    static [1994];

    e = Uint8Array;

    d = BigInt64Array;

    static 268435441 = v8;

    #m(a15) {
FuzzerInjectionPoint(16);
    }

    static #f;

    static [6] = 6;

    constructor(a17, a18, a19, a20) {
FuzzerInjectionPoint(20);
        super(v5, a19);
FuzzerInjectionPoint(21);
        BigInt64Array instanceof Int16Array;
FuzzerInjectionPoint(22);
        const v26 = new SharedArrayBuffer(353, { maxByteLength: 353 });
FuzzerInjectionPoint(23);
        new Float32Array(v26);
FuzzerInjectionPoint(24);
    }

}
FuzzerInjectionPoint(26);
new C13(6, 6, 6, Int16Array);
FuzzerInjectionPoint(27);
new C13(6, 1994, 6, Int16Array);
FuzzerInjectionPoint(28);
new C13(1994, 6, 1994, 6);
FuzzerInjectionPoint(29);
class C35 {

    d = 16;

    constructor(a37) {
FuzzerInjectionPoint(32);
        typeof a37 === "symbol";
FuzzerInjectionPoint(33);
        function f41(a42, a43, a44) {
FuzzerInjectionPoint(34);
            const v49 = {

                m(a46, a47) {
FuzzerInjectionPoint(36);
                    try { a46.m(a43, a47, a46, a47, a42); } catch (e) {}
FuzzerInjectionPoint(37);
                    return a42;
FuzzerInjectionPoint(38);
                },

            };
FuzzerInjectionPoint(40);
            v49.m(v49);
FuzzerInjectionPoint(41);
            return f41;
FuzzerInjectionPoint(42);
        }
FuzzerInjectionPoint(43);
        const v51 = f41(f41, f41, f41);
FuzzerInjectionPoint(44);
        f41(v51, v51, v51);
FuzzerInjectionPoint(45);
        const v56 = 9007199254740992n + (9007199254740992n * ~9007199254740992n);
FuzzerInjectionPoint(46);
        v56 & v56;
FuzzerInjectionPoint(47);
        super.g **= a37;
FuzzerInjectionPoint(48);
    }

    #n(a59, a60) {
FuzzerInjectionPoint(50);
        a60 = a59;
FuzzerInjectionPoint(51);
        const v61 = {};
FuzzerInjectionPoint(52);
        class C62 {

        }
FuzzerInjectionPoint(54);
        class C63 extends C62 {

        }
FuzzerInjectionPoint(56);
        function f64(a65, a66) {
FuzzerInjectionPoint(57);
            const v67 = { c: C63 };
FuzzerInjectionPoint(58);
            return f64;
FuzzerInjectionPoint(59);
        }
FuzzerInjectionPoint(60);
        [this];
FuzzerInjectionPoint(61);
        [a60,129000330];
FuzzerInjectionPoint(62);
        function f70(a71, a72, a73, a74) {
FuzzerInjectionPoint(63);
            a73--;
FuzzerInjectionPoint(64);
            a71 / a71;
FuzzerInjectionPoint(65);
            a74 >>> a74;
FuzzerInjectionPoint(66);
            return a72;
FuzzerInjectionPoint(67);
        }
FuzzerInjectionPoint(68);
        super[[a60]];
FuzzerInjectionPoint(69);
        return 129000330;
FuzzerInjectionPoint(70);
    }

}
FuzzerInjectionPoint(72);
new C35(13);
FuzzerInjectionPoint(73);
new C35(16);
FuzzerInjectionPoint(74);
new C35(13);
FuzzerInjectionPoint(75);
const v86 = %WasmArray();
FuzzerInjectionPoint(76);
const v91 = new SharedArrayBuffer(129, { maxByteLength: 129 });
FuzzerInjectionPoint(77);
new Uint16Array(v91);
FuzzerInjectionPoint(78);
function f97() {
FuzzerInjectionPoint(79);
    for (let v98 = 0; v98 < 5; v98++) {
FuzzerInjectionPoint(80);
        v98 / v98;
FuzzerInjectionPoint(81);
        v98 || v98;
FuzzerInjectionPoint(82);
    }
FuzzerInjectionPoint(83);
    return f97;
FuzzerInjectionPoint(84);
}
FuzzerInjectionPoint(85);
function f101(a102) {
FuzzerInjectionPoint(86);
    return a102;
FuzzerInjectionPoint(87);
}
FuzzerInjectionPoint(88);
Reflect.construct(Uint16Array, [16,v86,-2], Uint16Array);
FuzzerInjectionPoint(89);
gc();
FuzzerInjectionPoint(90);
new BigInt64Array(129);
FuzzerInjectionPoint(91);
f97();
FuzzerInjectionPoint(92);
f97();
FuzzerInjectionPoint(93);
%OptimizeMaglevOnNextCall(f97);
FuzzerInjectionPoint(94);
f97();