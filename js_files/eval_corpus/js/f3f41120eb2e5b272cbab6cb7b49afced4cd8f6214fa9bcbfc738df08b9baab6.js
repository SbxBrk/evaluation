
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Int32Array(10);
FuzzerInjectionPoint(2);
let v5 = 0;
FuzzerInjectionPoint(3);
do {
FuzzerInjectionPoint(4);
    v2[10] = 133;
FuzzerInjectionPoint(5);
    class C6 {

    }
FuzzerInjectionPoint(7);
    class C7 {

        static {
FuzzerInjectionPoint(9);
            let v9;
FuzzerInjectionPoint(10);
            try { v9 = new this(); } catch (e) {}
FuzzerInjectionPoint(11);
            try { v9(); } catch (e) {}
FuzzerInjectionPoint(12);
        }

    }
FuzzerInjectionPoint(14);
    v5++;
FuzzerInjectionPoint(15);
} while (v5 < 9)
FuzzerInjectionPoint(16);
let v14 = new Uint32Array(133);
FuzzerInjectionPoint(17);
new Float32Array(4);
FuzzerInjectionPoint(18);
function f18() {
FuzzerInjectionPoint(19);
    return Int32Array;
FuzzerInjectionPoint(20);
}
FuzzerInjectionPoint(21);
const v22 = new BigUint64Array(128);
FuzzerInjectionPoint(22);
function F23() {
FuzzerInjectionPoint(23);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(24);
}
FuzzerInjectionPoint(25);
F23[[1935898983]] = f18;
FuzzerInjectionPoint(26);
new Float64Array();
FuzzerInjectionPoint(27);
new Float32Array();
FuzzerInjectionPoint(28);
function f32(a33, a34) {
FuzzerInjectionPoint(29);
    return a33;
FuzzerInjectionPoint(30);
}
FuzzerInjectionPoint(31);
class C35 {

}
FuzzerInjectionPoint(33);
function F37(a39) {
FuzzerInjectionPoint(34);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(35);
    let v40 = this?.constructor;
FuzzerInjectionPoint(36);
    let v41;
FuzzerInjectionPoint(37);
    try { v41 = new v40(); } catch (e) {}
FuzzerInjectionPoint(38);
    a39 = Float32Array;
FuzzerInjectionPoint(39);
    v14 >>>= v41;
FuzzerInjectionPoint(40);
    v40 = Float64Array;
FuzzerInjectionPoint(41);
    this.d *= 133;
FuzzerInjectionPoint(42);
    v22["copyWithin"](133, 10000, 128);
FuzzerInjectionPoint(43);
    this.b = a39;

}

const v44 = new F37(F37);
FuzzerInjectionPoint(46);
new F37();
FuzzerInjectionPoint(47);
function f46(a47, a48, a49, a50) {

    const v51 = a48?.b;
FuzzerInjectionPoint(49);
    try { v51(); } catch (e) {}
FuzzerInjectionPoint(50);
    const v53 = [a50];

    [[10,128,v53,v53]];
FuzzerInjectionPoint(52);
    const v60 = ~2;

    Math.cbrt(v60);
FuzzerInjectionPoint(54);
    Math.trunc(v60);
FuzzerInjectionPoint(55);
    -464.9222285098065 + 2;
FuzzerInjectionPoint(56);
    v60 & v60;
FuzzerInjectionPoint(57);
    const v91 = {

        [v44](a66, a67, a68) {
FuzzerInjectionPoint(59);
            let v69;
FuzzerInjectionPoint(60);
            try { v69 = a68(); } catch (e) {}
FuzzerInjectionPoint(61);
            super.h;

            try {
FuzzerInjectionPoint(63);
                try {
FuzzerInjectionPoint(64);
                    v14.fill(v69);
FuzzerInjectionPoint(65);
                } catch(e72) {
FuzzerInjectionPoint(66);
                }
FuzzerInjectionPoint(67);
                [-2.0,-4.942904766190318e+307,1.1289043289492485e+308,-4.0,-0.0,565241.4214080067];

                const v74 = [0.006817945978316309,-6.851676283618744e+307,-455336.00805372454,0.9850128326867859,802.0902230715469,1.0,2.0,5.315057277059779,-2.220446049250313e-16,-1.0];
FuzzerInjectionPoint(69);
                const v75 = [1e-15,Infinity,-0.0,-303621.70858657337,1000000000000.0,5.0,500050.40443096077,306.37482963570915,-370693.81452324695,1e-15];

                ("setMonth").normalize();
FuzzerInjectionPoint(71);
                v75 / -31824;
FuzzerInjectionPoint(72);
                class C80 {

                    static n(a82, a83) {
FuzzerInjectionPoint(74);
                        Date.parse(-74080498);
FuzzerInjectionPoint(75);
                        const v87 = new a83(v74);

                        v87.fill(1.0);
FuzzerInjectionPoint(77);
                    }

                }
FuzzerInjectionPoint(79);
            } catch(e89) {

                const v90 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

                    0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

                    0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,

                    0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01, 0x00, 0x0A,

                    0x01, 0x00,

                ])));

            }
FuzzerInjectionPoint(87);
        },

    };
FuzzerInjectionPoint(89);
    return v91;
FuzzerInjectionPoint(90);
}

f46();

f46(7n, v44);
FuzzerInjectionPoint(93);
3975 >>> 3975;