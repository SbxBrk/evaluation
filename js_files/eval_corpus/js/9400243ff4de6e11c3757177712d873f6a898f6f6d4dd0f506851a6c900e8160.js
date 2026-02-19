
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v10 = {

        get a() {
FuzzerInjectionPoint(4);
            let v5;
FuzzerInjectionPoint(5);
            try { v5 = this.indexOf(); } catch (e) {}
FuzzerInjectionPoint(6);
            v5(1641622019, this);
FuzzerInjectionPoint(7);
            /[a\nb\bc]/ugiy;
FuzzerInjectionPoint(8);
            const v8 = /foo|(bar|baz)|quux\xed\xb0\x80/si;
FuzzerInjectionPoint(9);
            /\P{Decimal_Number}[\d-\d]/dsgiy;
FuzzerInjectionPoint(10);
            return v8;
FuzzerInjectionPoint(11);
        },

    };
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
f0();
FuzzerInjectionPoint(15);
[f0,f0,f0];
FuzzerInjectionPoint(16);
[f0];
FuzzerInjectionPoint(17);
Date();
FuzzerInjectionPoint(18);
("m").split("m");
FuzzerInjectionPoint(19);
[666.5501130133625,1000.0,-4.0,1000000000000.0,0.8605620155876337,1.7976931348623157e+308,-2.0,0.0];
FuzzerInjectionPoint(20);
const v24 = ([584361.3252600282,0.47151927613380007,-1000.0,3.0,-1.7976931348623157e+308,1000.0]).copyWithin;
FuzzerInjectionPoint(21);
v24.length = v24;
FuzzerInjectionPoint(22);
let v25 = [-3.0,0.3502022582451323,-4.0,992175.4466351527,0.7687161343105167,-7.372569994031326];
FuzzerInjectionPoint(23);
v25--;
FuzzerInjectionPoint(24);
function f27(a28) {
FuzzerInjectionPoint(25);
}
FuzzerInjectionPoint(26);
[431779.9503099497,-1000.0,1.7976931348623157e+308,0.0,-5.825993659445466,2.0,-414904.2376400938,-475198.3239540403];
FuzzerInjectionPoint(27);
Symbol.toPrimitive;
FuzzerInjectionPoint(28);
/a(?!bbb|bb)c*/vgiy;
FuzzerInjectionPoint(29);
const v33 = {};
FuzzerInjectionPoint(30);
try { v33.m(); } catch (e) {}
FuzzerInjectionPoint(31);
function f36(a37) {
FuzzerInjectionPoint(32);
    return a37;
FuzzerInjectionPoint(33);
}
FuzzerInjectionPoint(34);
const v39 = f36.length;
FuzzerInjectionPoint(35);
try { v25.m(); } catch (e) {}
FuzzerInjectionPoint(36);
WeakSet[Symbol] = Symbol;
FuzzerInjectionPoint(37);
function f44(a45, a46) {
FuzzerInjectionPoint(38);
    function f47(a48) {
FuzzerInjectionPoint(39);
    }
FuzzerInjectionPoint(40);
    a45.toString = f47;
FuzzerInjectionPoint(41);
    const v49 = { [WeakSet]: a46 };
FuzzerInjectionPoint(42);
}
FuzzerInjectionPoint(43);
/h\ud808\udf45*/mdy;
FuzzerInjectionPoint(44);
const v51 = /ta[a-z]/dsgi;
FuzzerInjectionPoint(45);
function f52(a53, a54) {
FuzzerInjectionPoint(46);
}
FuzzerInjectionPoint(47);
f52.g = f52;
FuzzerInjectionPoint(48);
f52(v51);
FuzzerInjectionPoint(49);
1000000000000.0 * 1000000000000.0;
FuzzerInjectionPoint(50);
Float32Array ?? Float32Array;
FuzzerInjectionPoint(51);
try { new Float32Array(true); } catch (e) {}
FuzzerInjectionPoint(52);
Int32Array = Float32Array;
FuzzerInjectionPoint(53);
class C65 {

}
FuzzerInjectionPoint(55);
const v66 = [90.38772463432883,-3.0,5.968903574409827];
FuzzerInjectionPoint(56);
function f67() {
FuzzerInjectionPoint(57);
    const v68 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(58);
    v68 ?? v68;
FuzzerInjectionPoint(59);
    for (let v70 = 0; v70 < 5; v70++) {
FuzzerInjectionPoint(60);
        const v72 = new Float64Array();
FuzzerInjectionPoint(61);
        v72.__proto__ = Uint32Array;
FuzzerInjectionPoint(62);
        function F73(a75) {
FuzzerInjectionPoint(63);
            if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(64);
        }
FuzzerInjectionPoint(65);
        new F73(v66);
FuzzerInjectionPoint(66);
        const v79 = new Uint8ClampedArray();
FuzzerInjectionPoint(67);
        const v80 = new Float32Array(F73, ...v79, 4096);
FuzzerInjectionPoint(68);
        v80[0] = v80;
FuzzerInjectionPoint(69);
        function F81(a83, a84, a85) {
FuzzerInjectionPoint(70);
            if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(71);
            this.propertyIsEnumerable(C65, v80);
FuzzerInjectionPoint(72);
        }
FuzzerInjectionPoint(73);
        v70 && v70;
FuzzerInjectionPoint(74);
    }
FuzzerInjectionPoint(75);
}
FuzzerInjectionPoint(76);
f67();
FuzzerInjectionPoint(77);
f67();
FuzzerInjectionPoint(78);
const v92 = new Uint8Array(255);
FuzzerInjectionPoint(79);
v92.find(f44);
FuzzerInjectionPoint(80);
Uint8ClampedArray.constructor = v39;
FuzzerInjectionPoint(81);
try { Uint8ClampedArray.slice(v39, v39); } catch (e) {}