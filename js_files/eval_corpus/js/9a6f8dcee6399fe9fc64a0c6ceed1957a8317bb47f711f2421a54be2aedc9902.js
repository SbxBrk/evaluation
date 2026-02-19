
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [129];
FuzzerInjectionPoint(2);
const v1 = [3,-12,-7,536870912,-389609692,-1,9,4096,54647,9007199254740992];
FuzzerInjectionPoint(3);
const v5 = [979914837,49867,536870889,-9007199254740991,-9223372036854775808];
FuzzerInjectionPoint(4);
[536870912,-9007199254740990,10000,-8024,2];
FuzzerInjectionPoint(5);
const v7 = [2147483647,13,16,64,65536];
FuzzerInjectionPoint(6);
class C8 {

    p(a10, a11, a12, a13) {
FuzzerInjectionPoint(8);
        function f14(a15, a16, a17, a18) {
FuzzerInjectionPoint(9);
            return { c: "bigint" };
FuzzerInjectionPoint(10);
        }
FuzzerInjectionPoint(11);
        f14("bigint", "object", a10, a12);
FuzzerInjectionPoint(12);
        f14("object", "bigint", v5, v1);
FuzzerInjectionPoint(13);
        return a12;
FuzzerInjectionPoint(14);
    }

}
FuzzerInjectionPoint(16);
new C8();
FuzzerInjectionPoint(17);
new C8();
FuzzerInjectionPoint(18);
function f24(a25, a26) {
FuzzerInjectionPoint(19);
    const v34 = {

        __proto__: a25,

        o(a28, a29) {
FuzzerInjectionPoint(22);
            a25.__proto__ = v7;
FuzzerInjectionPoint(23);
            return 1;
FuzzerInjectionPoint(24);
        },

        ...a26,

    };
FuzzerInjectionPoint(27);
}
FuzzerInjectionPoint(28);
f24();
FuzzerInjectionPoint(29);
f24("object", C8);
FuzzerInjectionPoint(30);
function F37() {
FuzzerInjectionPoint(31);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(32);
}
FuzzerInjectionPoint(33);
const v39 = new F37();
FuzzerInjectionPoint(34);
const v40 = new F37();
FuzzerInjectionPoint(35);
128 ^ 128;
FuzzerInjectionPoint(36);
const v44 = new Int8Array(128);
FuzzerInjectionPoint(37);
new Float32Array(4, v44);
FuzzerInjectionPoint(38);
function f48(a49, a50, a51) {
FuzzerInjectionPoint(39);
    a50.c;
FuzzerInjectionPoint(40);
    return {};
FuzzerInjectionPoint(41);
}
FuzzerInjectionPoint(42);
f48(v40, v39, F37);
FuzzerInjectionPoint(43);
new Uint16Array();
FuzzerInjectionPoint(44);
new Float64Array();
FuzzerInjectionPoint(45);
for (const v61 of v0) {
FuzzerInjectionPoint(46);
    v44.reduceRight(f24);
FuzzerInjectionPoint(47);
}
FuzzerInjectionPoint(48);
257 !== 257;
FuzzerInjectionPoint(49);
([3.304732527738121,0.4877264063496559,1000000.0,4.823372383858803,606234.7872324677,-2.0,0.7859162287329075,NaN]).sort;
FuzzerInjectionPoint(50);
[1000000.0,-1000.0,7.704017034740125e+307,-0.0,-678398.9744410997,619617.7044031247];
FuzzerInjectionPoint(51);
([-2147483649,341926594,5]).flat().forEach;
FuzzerInjectionPoint(52);
[43680,-536870912,4294967297,9332,9223372036854775807,-9223372036854775808,-9,43727,1175231882];
FuzzerInjectionPoint(53);
const v74 = [-58284,14,-1073741824,7947,-1,255];
FuzzerInjectionPoint(54);
const v76 = { 3735770665: -663532.7850352083 };
FuzzerInjectionPoint(55);
class C77 {

}
FuzzerInjectionPoint(57);
C77.prototype;
FuzzerInjectionPoint(58);
for (let i = 0; i < 25; i++) {
FuzzerInjectionPoint(59);
    let v80;
FuzzerInjectionPoint(60);
    try { v80 = v74.toSpliced(); } catch (e) {}
FuzzerInjectionPoint(61);
    function F82(a84, a85, a86) {
FuzzerInjectionPoint(62);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(63);
        a85++;
FuzzerInjectionPoint(64);
        try { new a86(Uint32Array, 536870889n); } catch (e) {}
FuzzerInjectionPoint(65);
        this.a = 1137335585n;
FuzzerInjectionPoint(66);
    }
FuzzerInjectionPoint(67);
    new F82();
FuzzerInjectionPoint(68);
    const v90 = new F82(C77, v80, v74);
FuzzerInjectionPoint(69);
    Array();
FuzzerInjectionPoint(70);
    v90.a = v90;
FuzzerInjectionPoint(71);
}