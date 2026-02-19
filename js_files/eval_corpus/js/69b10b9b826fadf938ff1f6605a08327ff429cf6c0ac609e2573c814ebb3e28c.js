
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [9,-3,268435456];
FuzzerInjectionPoint(2);
const v1 = [8,255,19435,-2147483648,10,-9,14,1697060125,-9007199254740992];
FuzzerInjectionPoint(3);
const v2 = [-279187595];
FuzzerInjectionPoint(4);
function f4(a5, a6) {
FuzzerInjectionPoint(5);
    a5[2] = a5;
FuzzerInjectionPoint(6);
    const v16 = {

        set e(a8) {
FuzzerInjectionPoint(8);
            let v9;
FuzzerInjectionPoint(9);
            try { v9 = a8(a8, a8); } catch (e) {}
FuzzerInjectionPoint(10);
            v0.c = v9;
FuzzerInjectionPoint(11);
            v9[9] = a5;
FuzzerInjectionPoint(12);
            function f10() {
FuzzerInjectionPoint(13);
                return a5;
FuzzerInjectionPoint(14);
            }
FuzzerInjectionPoint(15);
            function f11() {
FuzzerInjectionPoint(16);
                ("0A").link().match();
FuzzerInjectionPoint(17);
                return f11;
FuzzerInjectionPoint(18);
            }
FuzzerInjectionPoint(19);
            f11();
FuzzerInjectionPoint(20);
        },

        a: true,

        [v2]: a5,

        [true]: true,

        g: v0,

    };
FuzzerInjectionPoint(26);
    v16.d = v16;
FuzzerInjectionPoint(27);
    return v16;
FuzzerInjectionPoint(28);
}
FuzzerInjectionPoint(29);
f4(v0, v2);
FuzzerInjectionPoint(30);
const v18 = f4(v1, v1);
FuzzerInjectionPoint(31);
f4(v2, v1);
FuzzerInjectionPoint(32);
new Uint8Array(10);
FuzzerInjectionPoint(33);
const t32 = 65537;
FuzzerInjectionPoint(34);
t32[1] = 65537;
FuzzerInjectionPoint(35);
try { ("1073741825").fixed(); } catch (e) {}
FuzzerInjectionPoint(36);
const v28 = new SharedArrayBuffer("1073741825");
FuzzerInjectionPoint(37);
v28.byteLength;
FuzzerInjectionPoint(38);
let v30 = -1;
FuzzerInjectionPoint(39);
v30--;
FuzzerInjectionPoint(40);
const v34 = Date?.UTC;
FuzzerInjectionPoint(41);
try { new v34(Date, Uint8Array, v18, v18, Uint8Array, 14, 14); } catch (e) {}
FuzzerInjectionPoint(42);
new Date();
FuzzerInjectionPoint(43);
function F37(a39, a40, a41, a42) {
FuzzerInjectionPoint(44);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(45);
    a40[3] = a40;
FuzzerInjectionPoint(46);
    a40[7] = a41;
FuzzerInjectionPoint(47);
}
FuzzerInjectionPoint(48);
class C43 {

    e = F37;

}
FuzzerInjectionPoint(51);
new C43();
FuzzerInjectionPoint(52);
const v46 = new Int32Array(920);
FuzzerInjectionPoint(53);
v46[226] = v46;
FuzzerInjectionPoint(54);
new Int8Array(1292);
FuzzerInjectionPoint(55);
129 + 129;
FuzzerInjectionPoint(56);
new Float32Array(129);
FuzzerInjectionPoint(57);
function f54() {
FuzzerInjectionPoint(58);
    const v56 = ([536870912,4])[1];
FuzzerInjectionPoint(59);
    v56 | v56;
FuzzerInjectionPoint(60);
    return v56 >>> v56;
FuzzerInjectionPoint(61);
}
FuzzerInjectionPoint(62);
try { f54(); } catch (e) {}
FuzzerInjectionPoint(63);
f54();
FuzzerInjectionPoint(64);
f54();
FuzzerInjectionPoint(65);
%OptimizeMaglevOnNextCall(f54);
FuzzerInjectionPoint(66);
const v62 = f54();
FuzzerInjectionPoint(67);
v62 + v62;