
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = 10n;
FuzzerInjectionPoint(2);
/[^(?:a?)+]/usi;
FuzzerInjectionPoint(3);
let v4 = /(sa\sc)/v;
FuzzerInjectionPoint(4);
v4[2] = -256n;
FuzzerInjectionPoint(5);
/E[\111]*/g;
FuzzerInjectionPoint(6);
[-903579474n,2,-903579474n];
FuzzerInjectionPoint(7);
[[-903579474n,-4294967296]];
FuzzerInjectionPoint(8);
async function f12(a13, a14) {
FuzzerInjectionPoint(9);
    const v15 = a14[2];
FuzzerInjectionPoint(10);
    let v16;
FuzzerInjectionPoint(11);
    try { v16 = v15.p(); } catch (e) {}
FuzzerInjectionPoint(12);
    const v18 = Symbol.iterator;
FuzzerInjectionPoint(13);
    const v27 = {

        [v18]() {
FuzzerInjectionPoint(15);
            let v20 = 10;
FuzzerInjectionPoint(16);
            const v26 = {

                next() {
FuzzerInjectionPoint(18);
                    v20--;
FuzzerInjectionPoint(19);
                    const v24 = v20 == 0;
FuzzerInjectionPoint(20);
                    return { done: v24, value: v20 };
FuzzerInjectionPoint(21);
                },

            };
FuzzerInjectionPoint(23);
            return v26;
FuzzerInjectionPoint(24);
        },

    };
FuzzerInjectionPoint(26);
    function f28() {
FuzzerInjectionPoint(27);
        v4.sticky = v16;
FuzzerInjectionPoint(28);
        return 4 && v27;
FuzzerInjectionPoint(29);
    }
FuzzerInjectionPoint(30);
    v27.then = f28;
FuzzerInjectionPoint(31);
    await v27;
FuzzerInjectionPoint(32);
    return v16;
FuzzerInjectionPoint(33);
}
FuzzerInjectionPoint(34);
f12(v0, v4);
FuzzerInjectionPoint(35);
const v32 = [];
FuzzerInjectionPoint(36);
let v34 = Infinity;
FuzzerInjectionPoint(37);
function f36(a37) {
FuzzerInjectionPoint(38);
    const v46 = {

        valueOf(a39) {
FuzzerInjectionPoint(40);
            %VerifyType(v32);
FuzzerInjectionPoint(41);
            let v40;
FuzzerInjectionPoint(42);
            try { v40 = a39(a37, a37, v34, a39, -520.4720784109506); } catch (e) {}
FuzzerInjectionPoint(43);
            v32[this] = a37;
FuzzerInjectionPoint(44);
            v40?.[8];
FuzzerInjectionPoint(45);
            return -353980.3709317227;
FuzzerInjectionPoint(46);
        },

        get a() {
FuzzerInjectionPoint(48);
            const v43 = [a37];
FuzzerInjectionPoint(49);
            return [[-353980.3709317227,v32,v34,v43,-353980.3709317227],v43];
FuzzerInjectionPoint(50);
        },

        ...v32,

        4147777986: a37,

    };
FuzzerInjectionPoint(54);
    return v46;
FuzzerInjectionPoint(55);
}
FuzzerInjectionPoint(56);
const v47 = f36(-520.4720784109506);
FuzzerInjectionPoint(57);
const v48 = f36(-353980.3709317227);
FuzzerInjectionPoint(58);
const v49 = f36(v34);
FuzzerInjectionPoint(59);
function f50() {
FuzzerInjectionPoint(60);
    return v34;
FuzzerInjectionPoint(61);
}
FuzzerInjectionPoint(62);
class C51 {

    valueOf(a53, a54) {
FuzzerInjectionPoint(64);
        [this,this,a53];
FuzzerInjectionPoint(65);
        const v56 = [v49,v32,v34];
FuzzerInjectionPoint(66);
        [v4,v0,a53] = C51;
FuzzerInjectionPoint(67);
        let v58;
FuzzerInjectionPoint(68);
        try { v58 = this["o"](v34, -903579474n, 4, v49, "o"); } catch (e) {}
FuzzerInjectionPoint(69);
        v48.a;
FuzzerInjectionPoint(70);
        try { new v58(-4294967296, -903579474n, f12, v58); } catch (e) {}
FuzzerInjectionPoint(71);
        [v56,a54];
FuzzerInjectionPoint(72);
        -(4 / 4);
FuzzerInjectionPoint(73);
        v34--;
FuzzerInjectionPoint(74);
        return v56;
FuzzerInjectionPoint(75);
    }

    g;

    static [v49] = v47;

    c;

}
FuzzerInjectionPoint(80);
new C51();
FuzzerInjectionPoint(81);
new C51();
FuzzerInjectionPoint(82);
new C51();
FuzzerInjectionPoint(83);
try {
FuzzerInjectionPoint(84);
    f50();
FuzzerInjectionPoint(85);
} catch(e72) {
FuzzerInjectionPoint(86);
}
FuzzerInjectionPoint(87);
gc();
FuzzerInjectionPoint(88);
[-9223372036854775808,19011];
FuzzerInjectionPoint(89);
[-1,-9223372036854775808,-64993];
FuzzerInjectionPoint(90);
[22786,47082,628668877,-4096,-1626751508,8,65536,64,1];
FuzzerInjectionPoint(91);
const v80 = new BigInt64Array(128);
FuzzerInjectionPoint(92);
v80[7];