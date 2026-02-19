
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    let v2 = "0";
FuzzerInjectionPoint(3);
    const v11 = {

        __proto__: v2,

        set h(a5) {
FuzzerInjectionPoint(6);
            [-4294967296,5,-1554463473,2147483648,-65535,-3,1024,34459];
FuzzerInjectionPoint(7);
            [-2,257,-2136722779,15];
FuzzerInjectionPoint(8);
            [268435440];
FuzzerInjectionPoint(9);
        },

        65537: 10,

        e: v2,

        h: 51202,

        f: 10,

        a: 10,

        type: v2,

        maxByteLength: 51202,

        ...51202,

        [-2]: v2,

        ...v2,

        [10](a10) {
FuzzerInjectionPoint(21);
            v2 &= v2;
FuzzerInjectionPoint(22);
        },

        maxByteLength: 10,

        maxByteLength: 10,

        1: v2,

        a: 51202,

    };
FuzzerInjectionPoint(28);
    return v11;
FuzzerInjectionPoint(29);
}
FuzzerInjectionPoint(30);
f0();
FuzzerInjectionPoint(31);
f0();
FuzzerInjectionPoint(32);
f0();
FuzzerInjectionPoint(33);
function* f16(a17, a18, a19) {
FuzzerInjectionPoint(34);
    for (const v20 in a19) {
FuzzerInjectionPoint(35);
        yield 3187;
FuzzerInjectionPoint(36);
    }
FuzzerInjectionPoint(37);
    return a17;
FuzzerInjectionPoint(38);
}
FuzzerInjectionPoint(39);
const v22 = f16();
FuzzerInjectionPoint(40);
v22.next(v22);
FuzzerInjectionPoint(41);
%OptimizeMaglevOnNextCall(f16);
FuzzerInjectionPoint(42);
f16();
FuzzerInjectionPoint(43);
[-9007199254740990,-471543182,33384,-1882438067,0,-268435456];
FuzzerInjectionPoint(44);
[-29248,512,-10115,5,34061,1171149572];
FuzzerInjectionPoint(45);
[-65536,-7,16,1073741823,2147483647,-4294967296,-65536,5,5,-225588765];
FuzzerInjectionPoint(46);
[0.6602162824251069,-7.671552735485989];
FuzzerInjectionPoint(47);
[2.2250738585072014e-308];
FuzzerInjectionPoint(48);
[-1e-15,-246.58314256764834,-3.0,1.805769742866968e+307];
FuzzerInjectionPoint(49);
class C36 {

    static #g;

    static toString(a38) {
FuzzerInjectionPoint(52);
        try {
FuzzerInjectionPoint(53);
            for (const v39 of "g") {
FuzzerInjectionPoint(54);
                C36.#g <<= this;
FuzzerInjectionPoint(55);
            }
FuzzerInjectionPoint(56);
            constructor(a38);
FuzzerInjectionPoint(57);
        } catch(e42) {
FuzzerInjectionPoint(58);
        }
FuzzerInjectionPoint(59);
    }

}
FuzzerInjectionPoint(61);
C36.toString();
FuzzerInjectionPoint(62);
function F44(a46, a47) {
FuzzerInjectionPoint(63);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(64);
    const v54 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

        0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x09,

        0x01, 0x60, 0x05, 0x7D, 0x7F, 0x7F, 0x7C, 0x7F, 0x00, 0x03,

        0x02, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00, 0x06,

        0x01, 0x00, 0x07, 0x06, 0x01, 0x02, 0x77, 0x30, 0x00, 0x00,

        0x09, 0x01, 0x00, 0x0A, 0x04, 0x01, 0x02, 0x00, 0x0B,

    ])));
FuzzerInjectionPoint(71);
}
FuzzerInjectionPoint(72);
function f55() {
FuzzerInjectionPoint(73);
    for (let v56 = 0; v56 < 5; v56++) {
FuzzerInjectionPoint(74);
        function F57(a59, a60, a61) {
FuzzerInjectionPoint(75);
            if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(76);
        }
FuzzerInjectionPoint(77);
    }
FuzzerInjectionPoint(78);
}
FuzzerInjectionPoint(79);
new Uint16Array(1073741824);