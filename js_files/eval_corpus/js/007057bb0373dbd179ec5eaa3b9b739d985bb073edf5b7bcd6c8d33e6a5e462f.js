
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
}
FuzzerInjectionPoint(3);
class C1 {

    static m() {
FuzzerInjectionPoint(5);
        let v2 = this;
FuzzerInjectionPoint(6);
        v2 >>= v2;
FuzzerInjectionPoint(7);
        function f3() {
FuzzerInjectionPoint(8);
            return v2;
FuzzerInjectionPoint(9);
        }
FuzzerInjectionPoint(10);
        for (const v7 in "toTimeString") {
FuzzerInjectionPoint(11);
            function F8(a10, a11, a12) {
FuzzerInjectionPoint(12);
                if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(13);
                this.f = v7;
FuzzerInjectionPoint(14);
            }
FuzzerInjectionPoint(15);
            new F8("toTimeString");
FuzzerInjectionPoint(16);
            new F8("undefined", 256, 256);
FuzzerInjectionPoint(17);
        }
FuzzerInjectionPoint(18);
        const v18 = f3 || ~f0;
FuzzerInjectionPoint(19);
        const v20 = +v18 * f3;
FuzzerInjectionPoint(20);
        v18 << f0;
FuzzerInjectionPoint(21);
        const v22 = [65536,65535,1500388643,16,38993,13,65537];
FuzzerInjectionPoint(22);
        const v23 = [268435456,536870889,-8,-1843,5,-9007199254740990,1750688647];
FuzzerInjectionPoint(23);
        v23.numeric = 7;
FuzzerInjectionPoint(24);
        ("R1").localeCompare(v22, "symbol", v23);
FuzzerInjectionPoint(25);
        !f0;
FuzzerInjectionPoint(26);
        return Math.sign(v20);
FuzzerInjectionPoint(27);
    }

}
FuzzerInjectionPoint(29);
const v30 = new C1();
FuzzerInjectionPoint(30);
const v31 = new C1();
FuzzerInjectionPoint(31);
const v32 = v31?.constructor;
FuzzerInjectionPoint(32);
try { new v32(); } catch (e) {}
FuzzerInjectionPoint(33);
const v34 = new C1();
FuzzerInjectionPoint(34);
try { v34.propertyIsEnumerable(v30); } catch (e) {}
FuzzerInjectionPoint(35);
let v37;
FuzzerInjectionPoint(36);
try { v37 = null.pop(null, null, null, null); } catch (e) {}
FuzzerInjectionPoint(37);
v37 ?? v37;
FuzzerInjectionPoint(38);
function f39(a40, a41) {
FuzzerInjectionPoint(39);
    return f39;
FuzzerInjectionPoint(40);
}
FuzzerInjectionPoint(41);
const v43 = new Date();
FuzzerInjectionPoint(42);
try { v43.getFullYear(); } catch (e) {}
FuzzerInjectionPoint(43);
constructor.prototype = constructor;
FuzzerInjectionPoint(44);
constructor(constructor, constructor, constructor).unescape();
FuzzerInjectionPoint(45);
function f53(a54, a55) {
FuzzerInjectionPoint(46);
    return a54;
FuzzerInjectionPoint(47);
}
FuzzerInjectionPoint(48);
function F56() {
FuzzerInjectionPoint(49);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(50);
    this.d = 65536;
FuzzerInjectionPoint(51);
}
FuzzerInjectionPoint(52);
F56.g = F56;
FuzzerInjectionPoint(53);
[/nZm\P{sc=Greek}/msgi,[F56]];
FuzzerInjectionPoint(54);
new Uint8Array(15);
FuzzerInjectionPoint(55);
try { new Array(v37); } catch (e) {}
FuzzerInjectionPoint(56);
const v65 = Array(Array);
FuzzerInjectionPoint(57);
try { v65.toString(); } catch (e) {}
FuzzerInjectionPoint(58);
function f67(a68, a69, a70) {
FuzzerInjectionPoint(59);
    a68 ?? a68;
FuzzerInjectionPoint(60);
    a70 ?? a70;
FuzzerInjectionPoint(61);
    const v74 = -4096;
FuzzerInjectionPoint(62);
    const v75 = v74 % v74;
FuzzerInjectionPoint(63);
    return v75 > v75;
FuzzerInjectionPoint(64);
}
FuzzerInjectionPoint(65);
f67();
FuzzerInjectionPoint(66);
%OptimizeFunctionOnNextCall(f67);
FuzzerInjectionPoint(67);
new Uint8ClampedArray(14);
FuzzerInjectionPoint(68);
new Int8Array(0);
FuzzerInjectionPoint(69);
function f84() {
FuzzerInjectionPoint(70);
    function f88(a89) {
FuzzerInjectionPoint(71);
        -a89;
FuzzerInjectionPoint(72);
        const v91 = [9007199254740990,-9007199254740990,256];
FuzzerInjectionPoint(73);
        v91[0];
FuzzerInjectionPoint(74);
        v91.pop();
FuzzerInjectionPoint(75);
        const v94 = {};
FuzzerInjectionPoint(76);
        Proxy.b = Proxy;
FuzzerInjectionPoint(77);
        const v96 = new Proxy(v91, v94);
FuzzerInjectionPoint(78);
        try { v96.flat(); } catch (e) {}
FuzzerInjectionPoint(79);
        return v96.slice(4294967296).push(1997678962n);
FuzzerInjectionPoint(80);
    }
FuzzerInjectionPoint(81);
    f88.d = f88;
FuzzerInjectionPoint(82);
    const v100 = f88(4294967296);
FuzzerInjectionPoint(83);
    v100 / v100;
FuzzerInjectionPoint(84);
    f88();
FuzzerInjectionPoint(85);
    const v104 = Array();
FuzzerInjectionPoint(86);
    v104[103] = -0.0;
FuzzerInjectionPoint(87);
    const v106 = v104[7];
FuzzerInjectionPoint(88);
    const v107 = {};
FuzzerInjectionPoint(89);
    v107.f = v107;
FuzzerInjectionPoint(90);
    function f108(a109, a110) {
FuzzerInjectionPoint(91);
        return v107;
FuzzerInjectionPoint(92);
    }
FuzzerInjectionPoint(93);
    const v111 = v106 ?? v106;
FuzzerInjectionPoint(94);
    v111 ?? v111;
FuzzerInjectionPoint(95);
    const v113 = v111 ?? v111;
FuzzerInjectionPoint(96);
    v113 ?? v113;
FuzzerInjectionPoint(97);
    return f84;
FuzzerInjectionPoint(98);
}
FuzzerInjectionPoint(99);
f84();
FuzzerInjectionPoint(100);
const v116 = f84();
FuzzerInjectionPoint(101);
try { v116.toString(); } catch (e) {}
FuzzerInjectionPoint(102);
%OptimizeMaglevOnNextCall(f84);
FuzzerInjectionPoint(103);
f84();