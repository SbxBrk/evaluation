
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
Math.atan(2);
FuzzerInjectionPoint(2);
new Int8Array();
FuzzerInjectionPoint(3);
new BigUint64Array();
FuzzerInjectionPoint(4);
new BigUint64Array(1);
FuzzerInjectionPoint(5);
function f19(a20) {
FuzzerInjectionPoint(6);
    const t5 = { __proto__: -4294967295, a: -4294967295 };
FuzzerInjectionPoint(7);
    t5[[4294967297,-15,39470]] >>>= 255;
FuzzerInjectionPoint(8);
    BigUint64Array ??= BigUint64Array;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
Uint8Array.BYTES_PER_ELEMENT = Uint8Array;
FuzzerInjectionPoint(11);
new Uint8Array();
FuzzerInjectionPoint(12);
[-9,-928568933,127,57042,512,-16,4294967296,-4294967297,-535265714,-13];
FuzzerInjectionPoint(13);
[[1073741823,4294967297,-1837239968,30512,-2009818497,-15,268435441,16853,1935601407]];
FuzzerInjectionPoint(14);
([693]).slice(693, 127);
FuzzerInjectionPoint(15);
function f38(a39) {
FuzzerInjectionPoint(16);
    a39 + a39;
FuzzerInjectionPoint(17);
    return f38;
FuzzerInjectionPoint(18);
}
FuzzerInjectionPoint(19);
const v42 = [25981,4294967295,6,-7711,-2147483649,4];
FuzzerInjectionPoint(20);
try { v42.reduceRight(); } catch (e) {}
FuzzerInjectionPoint(21);
[16,-15,268435441,-10,0];
FuzzerInjectionPoint(22);
function F45(a47, a48) {
FuzzerInjectionPoint(23);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(24);
    const v49 = this.constructor;
FuzzerInjectionPoint(25);
    try { new v49(a48); } catch (e) {}
FuzzerInjectionPoint(26);
}
FuzzerInjectionPoint(27);
class C51 extends F45 {

    7;

}
FuzzerInjectionPoint(30);
const v52 = new C51();
FuzzerInjectionPoint(31);
v52[7];
FuzzerInjectionPoint(32);
new C51();