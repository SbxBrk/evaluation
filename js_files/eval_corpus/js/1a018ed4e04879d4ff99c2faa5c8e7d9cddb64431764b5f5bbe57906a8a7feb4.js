
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C3 {

    set a(a5) {
FuzzerInjectionPoint(3);
        var d = a5;
FuzzerInjectionPoint(4);
    }

    valueOf(a8, a9) {
FuzzerInjectionPoint(6);
        super[a8];
FuzzerInjectionPoint(7);
        let v11 = 11;
FuzzerInjectionPoint(8);
        new BigInt64Array();
FuzzerInjectionPoint(9);
        v11++;
FuzzerInjectionPoint(10);
        BigInt64Array[127];
FuzzerInjectionPoint(11);
        !-9223372036854775808;
FuzzerInjectionPoint(12);
        return "b";
FuzzerInjectionPoint(13);
    }

    static 2147483648 = "2147483649";

}
FuzzerInjectionPoint(16);
const v19 = new C3();
FuzzerInjectionPoint(17);
const v20 = new C3();
FuzzerInjectionPoint(18);
const v21 = v20?.__defineSetter__;
FuzzerInjectionPoint(19);
try { new v21("b", v19); } catch (e) {}
FuzzerInjectionPoint(20);
new C3();
FuzzerInjectionPoint(21);
function F24(a26, a27, a28) {
FuzzerInjectionPoint(22);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(23);
    const v29 = this?.__defineGetter__;
FuzzerInjectionPoint(24);
    try { new v29(a27, this); } catch (e) {}
FuzzerInjectionPoint(25);
    this.b = "b";
FuzzerInjectionPoint(26);
}
FuzzerInjectionPoint(27);
new F24("b", C3, "m");
FuzzerInjectionPoint(28);
const v32 = new F24("b", v20, "b");
FuzzerInjectionPoint(29);
const v33 = new F24("2147483649", v19, "2147483649");
FuzzerInjectionPoint(30);
v33.length = v33;
FuzzerInjectionPoint(31);
v20.__proto__ = v32;
FuzzerInjectionPoint(32);
const v37 = new Array(512);
FuzzerInjectionPoint(33);
let v38;
FuzzerInjectionPoint(34);
try { v38 = v37.shift(); } catch (e) {}
FuzzerInjectionPoint(35);
v38 ?? v38;
FuzzerInjectionPoint(36);
function f40() {
FuzzerInjectionPoint(37);
}
FuzzerInjectionPoint(38);
let v41 = -4294967295;
FuzzerInjectionPoint(39);
v41 - v41;
FuzzerInjectionPoint(40);
const v43 = v41--;
FuzzerInjectionPoint(41);
v43 !== v43;
FuzzerInjectionPoint(42);
function f45(a46) {
FuzzerInjectionPoint(43);
    const v47 = a46 >>> a46;
FuzzerInjectionPoint(44);
    v47 / v47;
FuzzerInjectionPoint(45);
    const v51 = {

        [v41](a50) {
FuzzerInjectionPoint(47);
        },

    };
FuzzerInjectionPoint(49);
    v51.d = v51;
FuzzerInjectionPoint(50);
}
FuzzerInjectionPoint(51);
f45(f40);
FuzzerInjectionPoint(52);
const v53 = f45();
FuzzerInjectionPoint(53);
v53 ?? v53;
FuzzerInjectionPoint(54);
129 * 129;
FuzzerInjectionPoint(55);
const v58 = new Array();
FuzzerInjectionPoint(56);
try { v58.unshift(); } catch (e) {}
FuzzerInjectionPoint(57);
202 - 202;
FuzzerInjectionPoint(58);
new Uint32Array();
FuzzerInjectionPoint(59);
function F66() {
FuzzerInjectionPoint(60);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(61);
    this.g = 127;
FuzzerInjectionPoint(62);
}
FuzzerInjectionPoint(63);
try { new F66(); } catch (e) {}
FuzzerInjectionPoint(64);
F66.arguments = F66;
FuzzerInjectionPoint(65);
const v70 = new F66();
FuzzerInjectionPoint(66);
v70.g = v70;
FuzzerInjectionPoint(67);
const v71 = new F66();
FuzzerInjectionPoint(68);
v71.g = v71;
FuzzerInjectionPoint(69);
1024 ^ 1024;
FuzzerInjectionPoint(70);
function f74() {
FuzzerInjectionPoint(71);
    const v76 = ([4,-61572,9,1957989437,1073741824,128,-2]).keys();
FuzzerInjectionPoint(72);
    try { v76.reduce(v76); } catch (e) {}
FuzzerInjectionPoint(73);
    v76[0] = v76;
FuzzerInjectionPoint(74);
    for (let v78 = 0; v78 < 5; v78++) {
FuzzerInjectionPoint(75);
        const v79 = v76[0];
FuzzerInjectionPoint(76);
        v79[0] = v79;
FuzzerInjectionPoint(77);
    }
FuzzerInjectionPoint(78);
    const v82 = new Uint8ClampedArray(1);
FuzzerInjectionPoint(79);
    v82.h = v82;
FuzzerInjectionPoint(80);
    v82[0] = 1024;
FuzzerInjectionPoint(81);
}
FuzzerInjectionPoint(82);
f74();
FuzzerInjectionPoint(83);
f74();
FuzzerInjectionPoint(84);
%OptimizeMaglevOnNextCall(f74);
FuzzerInjectionPoint(85);
f74();