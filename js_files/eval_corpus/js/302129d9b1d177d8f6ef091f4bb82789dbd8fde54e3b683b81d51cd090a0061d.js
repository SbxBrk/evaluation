
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = new Uint16Array(0);
FuzzerInjectionPoint(2);
new Float32Array(257);
FuzzerInjectionPoint(3);
const v9 = [127,15,1268504236];
FuzzerInjectionPoint(4);
const v10 = [41907,536870912,1];
FuzzerInjectionPoint(5);
const v11 = [255,-1024];
FuzzerInjectionPoint(6);
try { ("valueOf").split(v9, "valueOf"); } catch (e) {}
FuzzerInjectionPoint(7);
function f16(a17, a18) {
FuzzerInjectionPoint(8);
    try { a18.small(); } catch (e) {}
FuzzerInjectionPoint(9);
    const v20 = {

        f: v11,

        5: a18,

        ...a18,

        4: f16,

        g: a17,

        ...v9,

    };
FuzzerInjectionPoint(17);
    v20[0];
FuzzerInjectionPoint(18);
    return v20;
FuzzerInjectionPoint(19);
}
FuzzerInjectionPoint(20);
try { f16("valueOf", "valueOf"); } catch (e) {}
FuzzerInjectionPoint(21);
f16(v9, "boolean");
FuzzerInjectionPoint(22);
const v24 = f16(v11, "boolean");
FuzzerInjectionPoint(23);
function F25(a27, a28, a29, a30) {
FuzzerInjectionPoint(24);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(25);
    try { a27.toWellFormed(); } catch (e) {}
FuzzerInjectionPoint(26);
    this.h = v11;
FuzzerInjectionPoint(27);
}
FuzzerInjectionPoint(28);
try {
FuzzerInjectionPoint(29);
    new Array(505);
FuzzerInjectionPoint(30);
} catch(e33) {
FuzzerInjectionPoint(31);
}
FuzzerInjectionPoint(32);
const v34 = new F25("lJ", v24, v10, "valueOf");
FuzzerInjectionPoint(33);
new F25("lJ", v24, v9, "boolean");
FuzzerInjectionPoint(34);
new F25("boolean", v34, v11, "boolean", Array, v4);
FuzzerInjectionPoint(35);
const v39 = new Int8Array(229);
FuzzerInjectionPoint(36);
new BigInt64Array(533);
FuzzerInjectionPoint(37);
3 >> 3;
FuzzerInjectionPoint(38);
Math.E = Math;
FuzzerInjectionPoint(39);
function f48() {
FuzzerInjectionPoint(40);
    typeof v39;
FuzzerInjectionPoint(41);
    Uint32Array == 3;
FuzzerInjectionPoint(42);
    function f51(a52, a53) {
FuzzerInjectionPoint(43);
        -(16n >> 16n);
FuzzerInjectionPoint(44);
    }
FuzzerInjectionPoint(45);
    function f57(a58, a59, a60) {
FuzzerInjectionPoint(46);
        ([-1000000000000.0,-367.81301734010196,-476.74454452527516,-2.6076772957175923e+306,1.7976931348623157e+308,0.11176331082589741,Infinity,1000000.0]).reduceRight(f51);
FuzzerInjectionPoint(47);
    }
FuzzerInjectionPoint(48);
    f57(f57, f51, f51);
FuzzerInjectionPoint(49);
    Math.exp(-61811);
FuzzerInjectionPoint(50);
    const v69 = new Int8Array(1354);
FuzzerInjectionPoint(51);
    function f71() {
FuzzerInjectionPoint(52);
        const v72 = [];
FuzzerInjectionPoint(53);
        function f73() {
FuzzerInjectionPoint(54);
            const v77 = {

                ...v72,

                get g() {
FuzzerInjectionPoint(57);
                    [1e-15,0.1770791782523773,606.6473822861903,0.42554727372177725];
FuzzerInjectionPoint(58);
                    [4.775809563548401e+307,0.7538000515440425,1e-15,-1.0,0.10130679872043791,-4.0];
FuzzerInjectionPoint(59);
                    return f73;
FuzzerInjectionPoint(60);
                },

            };
FuzzerInjectionPoint(62);
            return v77;
FuzzerInjectionPoint(63);
        }
FuzzerInjectionPoint(64);
        const v78 = f73();
FuzzerInjectionPoint(65);
        class C79 {

            static #c;

        }
FuzzerInjectionPoint(68);
        const v80 = [-Infinity,-1.0];
FuzzerInjectionPoint(69);
        f73();
FuzzerInjectionPoint(70);
        v78 > v80;
FuzzerInjectionPoint(71);
        for (let v83 = 0; v83 < 32; v83++) {
FuzzerInjectionPoint(72);
            [4294967296,-268435456,9176,-7,-2,15547,4096,144706392,2147483647,11];
FuzzerInjectionPoint(73);
            ([63292,-65536,0,-14890,536870912,268435440,2,-855427024,256]).length;
FuzzerInjectionPoint(74);
        }
FuzzerInjectionPoint(75);
        return Set;
FuzzerInjectionPoint(76);
    }
FuzzerInjectionPoint(77);
    f71();
FuzzerInjectionPoint(78);
    try {
FuzzerInjectionPoint(79);
        f71();
FuzzerInjectionPoint(80);
    } catch(e89) {
FuzzerInjectionPoint(81);
    }
FuzzerInjectionPoint(82);
    v69[921];
FuzzerInjectionPoint(83);
}
FuzzerInjectionPoint(84);
[16,5];
FuzzerInjectionPoint(85);
([-9223372036854775808,-460222919,9007199254740992,4,-1635,-34011,-1,-65536,-13])?.find;
FuzzerInjectionPoint(86);
f48();
FuzzerInjectionPoint(87);
f48();
FuzzerInjectionPoint(88);
%OptimizeMaglevOnNextCall(f48);
FuzzerInjectionPoint(89);
f48();