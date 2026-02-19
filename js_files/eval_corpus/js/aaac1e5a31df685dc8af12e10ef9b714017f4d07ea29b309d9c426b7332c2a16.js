
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
}
FuzzerInjectionPoint(3);
function f1() {
FuzzerInjectionPoint(4);
    const v9 = {

        __proto__: f0,

        f: f0,

        o() {
FuzzerInjectionPoint(8);
            this[this];
FuzzerInjectionPoint(9);
            new Date();
FuzzerInjectionPoint(10);
            return -16;
FuzzerInjectionPoint(11);
        },

    };
FuzzerInjectionPoint(13);
    return v9;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
f1();
FuzzerInjectionPoint(16);
f1();
FuzzerInjectionPoint(17);
f1();
FuzzerInjectionPoint(18);
const v15 = new Int32Array(4096);
FuzzerInjectionPoint(19);
%VerifyType(f0);
FuzzerInjectionPoint(20);
v15["keys"]();
FuzzerInjectionPoint(21);
~2147483649;
FuzzerInjectionPoint(22);
(4096 >> 4096) & 2147483649;
FuzzerInjectionPoint(23);
~(2147483649 * 4096);
FuzzerInjectionPoint(24);
new Uint32Array(161);
FuzzerInjectionPoint(25);
new Float64Array(1007);
FuzzerInjectionPoint(26);
function f32() {
FuzzerInjectionPoint(27);
    new Float64Array();
FuzzerInjectionPoint(28);
    function F36() {
FuzzerInjectionPoint(29);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(30);
    }
FuzzerInjectionPoint(31);
    try {
FuzzerInjectionPoint(32);
        const v38 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

            0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

            0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,

            0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01, 0x00, 0x0A,

            0x01, 0x00,

        ])));
FuzzerInjectionPoint(38);
        const v39 = v38.exports;
FuzzerInjectionPoint(39);
        v39.f = v39;
FuzzerInjectionPoint(40);
    } catch(e40) {
FuzzerInjectionPoint(41);
        e40.stack;
FuzzerInjectionPoint(42);
    }
FuzzerInjectionPoint(43);
    257 !== 257;
FuzzerInjectionPoint(44);
    new Uint32Array();
FuzzerInjectionPoint(45);
    ([3.304732527738121,0.4877264063496559,1000000.0,4.823372383858803,606234.7872324677,-2.0,0.7859162287329075,NaN]).toSpliced();
FuzzerInjectionPoint(46);
    [-5.247871027381583,0.5122999688958234,0.0,0.263746856067291];
FuzzerInjectionPoint(47);
    const v50 = [1000000.0,-1000.0,7.704017034740125e+307,-0.0,-678398.9744410997,619617.7044031247];
FuzzerInjectionPoint(48);
    v50[3] = v50;
FuzzerInjectionPoint(49);
    const v51 = [-2147483649,341926594,5];
FuzzerInjectionPoint(50);
    try { v51.flat(); } catch (e) {}
FuzzerInjectionPoint(51);
    [2.220446049250313e-16];
FuzzerInjectionPoint(52);
    const v54 = [-1.0,109.35404669625177,-2.9043638026684603e+307,-236.9721742228013,0.0,-640030.1277139975,1000000000.0,1000.0,2.6310807008046204,1.0];
FuzzerInjectionPoint(53);
    function f55() {
FuzzerInjectionPoint(54);
        return v54;
FuzzerInjectionPoint(55);
    }
FuzzerInjectionPoint(56);
    v54.toString = f55;
FuzzerInjectionPoint(57);
    function f57(a58) {
FuzzerInjectionPoint(58);
        a58[Symbol.toPrimitive] = f57;
FuzzerInjectionPoint(59);
        2.2250738585072014e-308 > a58;
FuzzerInjectionPoint(60);
        return 2.2250738585072014e-308;
FuzzerInjectionPoint(61);
    }
FuzzerInjectionPoint(62);
    function f65(a66) {
FuzzerInjectionPoint(63);
        const v75 = {

            valueOf(a68, a69) {
FuzzerInjectionPoint(65);
            },

            o(a71, a72) {
FuzzerInjectionPoint(67);
            },

            [255](a74) {
FuzzerInjectionPoint(69);
            },

        };
FuzzerInjectionPoint(71);
    }
FuzzerInjectionPoint(72);
    const v76 = %WasmStruct();
FuzzerInjectionPoint(73);
    class C77 {

    }
FuzzerInjectionPoint(75);
    let v78 = 0;
FuzzerInjectionPoint(76);
    for (let i = 0; i < 25; i++) {
FuzzerInjectionPoint(77);
        function f79(a80) {
FuzzerInjectionPoint(78);
        }
FuzzerInjectionPoint(79);
        function f81(a82, a83, a84) {
FuzzerInjectionPoint(80);
            function f85(a86, a87) {
FuzzerInjectionPoint(81);
            }
FuzzerInjectionPoint(82);
            function F88(a90, a91, a92, a93) {
FuzzerInjectionPoint(83);
                if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(84);
            }
FuzzerInjectionPoint(85);
        }
FuzzerInjectionPoint(86);
        function F94(a96, a97, a98) {
FuzzerInjectionPoint(87);
            if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(88);
        }
FuzzerInjectionPoint(89);
        v78++;
FuzzerInjectionPoint(90);
    }
FuzzerInjectionPoint(91);
    function f100(a101) {
FuzzerInjectionPoint(92);
        const v102 = { a: f100 };
FuzzerInjectionPoint(93);
        return f100;
FuzzerInjectionPoint(94);
    }
FuzzerInjectionPoint(95);
    const v103 = [-5.0];
FuzzerInjectionPoint(96);
    const v104 = [-1000.0,-655552.0132400757];
FuzzerInjectionPoint(97);
    class C105 {

        [v104];

        p(a107, a108) {
FuzzerInjectionPoint(100);
            v103[4] ^= v104;
FuzzerInjectionPoint(101);
        }

    }
FuzzerInjectionPoint(103);
    new Int16Array(257);
FuzzerInjectionPoint(104);
    new Uint8Array(257);
FuzzerInjectionPoint(105);
    new Int32Array(5);
FuzzerInjectionPoint(106);
    return v104;
FuzzerInjectionPoint(107);
}
FuzzerInjectionPoint(108);
f32();
FuzzerInjectionPoint(109);
f32();
FuzzerInjectionPoint(110);
%OptimizeMaglevOnNextCall(f32);
FuzzerInjectionPoint(111);
f32();