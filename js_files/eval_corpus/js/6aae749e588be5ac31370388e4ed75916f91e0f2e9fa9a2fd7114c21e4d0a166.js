
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
[6.182060365100018e+307,-7.469439756911411,-1000.0];
FuzzerInjectionPoint(2);
[-1.0,0.2337507382820223,1000000000000.0,1.6738215695706143e+308];
FuzzerInjectionPoint(3);
const v2 = [-2147483647,255];
FuzzerInjectionPoint(4);
[-2099546332,-65536,536870912,9007199254740991,-9007199254740992,56568];
FuzzerInjectionPoint(5);
[37757,-62767,2147483649,4294967295,1];
FuzzerInjectionPoint(6);
new WeakMap();
FuzzerInjectionPoint(7);
v2[Symbol.search] = -1;
FuzzerInjectionPoint(8);
const v16 = [4,129,4294967295,127,536870888,65537,-34973,-2147483648,-58606,-2147483647];
FuzzerInjectionPoint(9);
const v17 = [-16787,-1098236850];
FuzzerInjectionPoint(10);
const v18 = [1073741824,36407,-29042,-10,-39735];
FuzzerInjectionPoint(11);
function F19(a21, a22) {
FuzzerInjectionPoint(12);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(13);
    this.f = a21;
FuzzerInjectionPoint(14);
    this.g = a21;
FuzzerInjectionPoint(15);
    let v25;
FuzzerInjectionPoint(16);
    try { v25 = a21(-65535n, -903579474n, arguments, arguments, a21); } catch (e) {}
FuzzerInjectionPoint(17);
    a22 ** v25;
FuzzerInjectionPoint(18);
    try { v25["setUint16"](-65535n, -9007199254740992, a21); } catch (e) {}
FuzzerInjectionPoint(19);
}
FuzzerInjectionPoint(20);
const v29 = new F19(v16, v16);
FuzzerInjectionPoint(21);
const v33 = [v16,1e-15,0.7445986454425726,v17,-207.33561035990272];
FuzzerInjectionPoint(22);
[v29,v17,v33,-207.33561035990272,v18];
FuzzerInjectionPoint(23);
/[^(?:a?)+]/usi;
FuzzerInjectionPoint(24);
const v37 = /(sa\sc)/v;
FuzzerInjectionPoint(25);
v37[2] = -256n;
FuzzerInjectionPoint(26);
/E[\111]*/g;
FuzzerInjectionPoint(27);
[-903579474n,2,-903579474n];
FuzzerInjectionPoint(28);
async function f42(a43, a44) {
FuzzerInjectionPoint(29);
    const v45 = a44[2];
FuzzerInjectionPoint(30);
    let v46;
FuzzerInjectionPoint(31);
    try { v46 = v45.p(); } catch (e) {}
FuzzerInjectionPoint(32);
    const v48 = Symbol.iterator;
FuzzerInjectionPoint(33);
    const v62 = {

        [v48]() {
FuzzerInjectionPoint(35);
            let v50 = 10;
FuzzerInjectionPoint(36);
            const v56 = {

                next() {
FuzzerInjectionPoint(38);
                    v50--;
FuzzerInjectionPoint(39);
                    const v54 = v50 == 0;
FuzzerInjectionPoint(40);
                    return { done: v54, value: v50 };
FuzzerInjectionPoint(41);
                },

            };
FuzzerInjectionPoint(43);
            class C57 {

            }
FuzzerInjectionPoint(45);
            C57.__proto__;
FuzzerInjectionPoint(46);
            const v59 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

                0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

                0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,

                0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01, 0x00, 0x0A,

                0x01, 0x00,

            ])));
FuzzerInjectionPoint(52);
            v59.exports[2042];
FuzzerInjectionPoint(53);
            return v56;
FuzzerInjectionPoint(54);
        },

    };
FuzzerInjectionPoint(56);
    function f63() {
FuzzerInjectionPoint(57);
        function f66(a67, a68, a69) {
FuzzerInjectionPoint(58);
            const v74 = {

                c: -1,

                __proto__: a67,

                b: a68,

                [a67]: -6,

                [a69](a71, a72, a73) {
FuzzerInjectionPoint(64);
                },

            };
FuzzerInjectionPoint(66);
            return v74;
FuzzerInjectionPoint(67);
        }
FuzzerInjectionPoint(68);
        v37.sticky = v46;
FuzzerInjectionPoint(69);
        4 && v62;
FuzzerInjectionPoint(70);
    }
FuzzerInjectionPoint(71);
    v62.then = f63;
FuzzerInjectionPoint(72);
    await v62;
FuzzerInjectionPoint(73);
}
FuzzerInjectionPoint(74);
f42(10n, v37);
FuzzerInjectionPoint(75);
v33.h = [-9,64694,1,64243,9223372036854775807,-9223372036854775808,-536870912,10,-34285,-757774000];
FuzzerInjectionPoint(76);
function f79() {
FuzzerInjectionPoint(77);
    return { 8: -2147483649, ..."5vs9K", ..."5vs9K" };
FuzzerInjectionPoint(78);
}
FuzzerInjectionPoint(79);
const v83 = {};
FuzzerInjectionPoint(80);
const v84 = [];
FuzzerInjectionPoint(81);
function f88(a89) {
FuzzerInjectionPoint(82);
    const v98 = {

        valueOf(a91) {
FuzzerInjectionPoint(84);
            %VerifyType(v84);
FuzzerInjectionPoint(85);
            const v92 = a91(a89, a89, Infinity, a91, -520.4720784109506);
FuzzerInjectionPoint(86);
            v84[this] = a89;
FuzzerInjectionPoint(87);
            v92?.[8];
FuzzerInjectionPoint(88);
            return -353980.3709317227;
FuzzerInjectionPoint(89);
        },

        get a() {
FuzzerInjectionPoint(91);
            const v95 = [a89];
FuzzerInjectionPoint(92);
            return [[-353980.3709317227,v84,Infinity,v95],v95];
FuzzerInjectionPoint(93);
        },

        ...v84,

        4147777986: a89,

    };
FuzzerInjectionPoint(97);
    return v98;
FuzzerInjectionPoint(98);
}
FuzzerInjectionPoint(99);
const v99 = f88(-520.4720784109506);
FuzzerInjectionPoint(100);
f88(-353980.3709317227);
FuzzerInjectionPoint(101);
const v101 = f88(Infinity);
FuzzerInjectionPoint(102);
function F102(a104, a105) {
FuzzerInjectionPoint(103);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(104);
}
FuzzerInjectionPoint(105);
class C106 extends F102 {

}
FuzzerInjectionPoint(107);
for (let v107 = 0; v107 < 5; v107++) {
FuzzerInjectionPoint(108);
    C106["p" + v107] = v107;
FuzzerInjectionPoint(109);
}
FuzzerInjectionPoint(110);
function f110() {
FuzzerInjectionPoint(111);
    return Infinity;
FuzzerInjectionPoint(112);
}
FuzzerInjectionPoint(113);
class C111 {

    g;

    static [v101] = v99;

    c;

}
FuzzerInjectionPoint(118);
new C111();
FuzzerInjectionPoint(119);
new C111();
FuzzerInjectionPoint(120);
new C111();
FuzzerInjectionPoint(121);
gc();
FuzzerInjectionPoint(122);
[-9223372036854775808,19011];
FuzzerInjectionPoint(123);
[-1,-9223372036854775808,-64993];
FuzzerInjectionPoint(124);
[22786,47082,628668877,-4096,-1626751508,8,65536,64,1];
FuzzerInjectionPoint(125);
try { flags.apply(); } catch (e) {}
FuzzerInjectionPoint(126);
Symbol(10);
FuzzerInjectionPoint(127);
const v127 = new BigInt64Array(128);
FuzzerInjectionPoint(128);
v127[7];