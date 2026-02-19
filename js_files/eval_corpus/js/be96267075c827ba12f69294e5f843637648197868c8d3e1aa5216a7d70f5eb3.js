
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
new Int8Array(16);
FuzzerInjectionPoint(2);
const v5 = Int16Array.prototype;
FuzzerInjectionPoint(3);
const v6 = new Int16Array(2293);
FuzzerInjectionPoint(4);
try { v6.join(Int8Array); } catch (e) {}
FuzzerInjectionPoint(5);
const v10 = new Float32Array(2169);
FuzzerInjectionPoint(6);
v10[1887] = v10;
FuzzerInjectionPoint(7);
v10["reverse"]();
FuzzerInjectionPoint(8);
try { new Int8Array(v5, Int8Array, v5); } catch (e) {}
FuzzerInjectionPoint(9);
new Int8Array(12);
FuzzerInjectionPoint(10);
[268435439,646429057,-63815,14,2036921272,-2147483647,-13,655737469,5];
FuzzerInjectionPoint(11);
[-751107470,7,1073741824];
FuzzerInjectionPoint(12);
const v19 = [-50824];
FuzzerInjectionPoint(13);
const v20 = v19?.fill;
FuzzerInjectionPoint(14);
try { new v20(v10); } catch (e) {}
FuzzerInjectionPoint(15);
const v22 = /(\xed\xa0\x80[n\x01a*?a\Wa||bc*])/usgy;
FuzzerInjectionPoint(16);
v22.hasIndices;
FuzzerInjectionPoint(17);
try { new Float64Array(Float64Array, v22, v5); } catch (e) {}
FuzzerInjectionPoint(18);
let v27;
FuzzerInjectionPoint(19);
try { v27 = Float64Array.from(2293); } catch (e) {}
FuzzerInjectionPoint(20);
128 * 128;
FuzzerInjectionPoint(21);
try { new Uint16Array(128, v19, v19); } catch (e) {}
FuzzerInjectionPoint(22);
Uint16Array.prototype = Uint16Array;
FuzzerInjectionPoint(23);
function f32(a33, a34) {
FuzzerInjectionPoint(24);
    try { Math.expm1(a34); } catch (e) {}
FuzzerInjectionPoint(25);
    const v37 = Math.trunc(a33);
FuzzerInjectionPoint(26);
    const v38 = [-865879.4747004735];
FuzzerInjectionPoint(27);
    for (let v39 = 0; v39 < 5; v39++) {
FuzzerInjectionPoint(28);
        [v39];
FuzzerInjectionPoint(29);
    }
FuzzerInjectionPoint(30);
    v38[9] ^= v37;
FuzzerInjectionPoint(31);
    return f32;
FuzzerInjectionPoint(32);
}
FuzzerInjectionPoint(33);
class C41 {

    constructor(a43, a44) {
FuzzerInjectionPoint(35);
        const v45 = this?.__defineSetter__;
FuzzerInjectionPoint(36);
        try { new v45(a43, v27); } catch (e) {}
FuzzerInjectionPoint(37);
        a43 ?? a43;
FuzzerInjectionPoint(38);
        const t36 = this.e;
FuzzerInjectionPoint(39);
        const v49 = t36(f32, a43);
FuzzerInjectionPoint(40);
        const v50 = v49?.constructor;
FuzzerInjectionPoint(41);
        try { new v50(Float32Array); } catch (e) {}
FuzzerInjectionPoint(42);
        f32(v49, this);
FuzzerInjectionPoint(43);
        %OptimizeFunctionOnNextCall(f32);
FuzzerInjectionPoint(44);
        f32(a43, v49);
FuzzerInjectionPoint(45);
    }

    e = f32;

}
FuzzerInjectionPoint(48);
C41.prototype;
FuzzerInjectionPoint(49);
new C41();
FuzzerInjectionPoint(50);
let v62 = 4;
FuzzerInjectionPoint(51);
v62--;
FuzzerInjectionPoint(52);
Int32Array.a = Int32Array;
FuzzerInjectionPoint(53);
const v65 = new Int32Array();
FuzzerInjectionPoint(54);
function f66(a67, a68, a69) {
FuzzerInjectionPoint(55);
    -a67;
FuzzerInjectionPoint(56);
    const v74 = {

        [a67](a72, a73) {
FuzzerInjectionPoint(58);
        },

        f: a68,

        [v62]: "ubgg",

        d: a69,

        ...v65,

    };
FuzzerInjectionPoint(64);
}
FuzzerInjectionPoint(65);
try { f66(v6, v6, f66); } catch (e) {}
FuzzerInjectionPoint(66);
const v78 = this?.URIError;
FuzzerInjectionPoint(67);
try { new v78(2169); } catch (e) {}
FuzzerInjectionPoint(68);
this.console;
FuzzerInjectionPoint(69);
v19[3] = v19;
FuzzerInjectionPoint(70);
function f81() {
FuzzerInjectionPoint(71);
    function f83(a84, a85, a86) {
FuzzerInjectionPoint(72);
        a86.caller = a86;
FuzzerInjectionPoint(73);
        const v89 = Array();
FuzzerInjectionPoint(74);
        v89[103] = -1000.0;
FuzzerInjectionPoint(75);
        try { v89.forEach(a86); } catch (e) {}
FuzzerInjectionPoint(76);
    }
FuzzerInjectionPoint(77);
    function f92(a93, a94, a95, a96) {
FuzzerInjectionPoint(78);
        const v101 = {

            m(a98, a99, a100) {
FuzzerInjectionPoint(80);
            },

        };
FuzzerInjectionPoint(82);
    }
FuzzerInjectionPoint(83);
    class C103 extends WeakMap {

    }
FuzzerInjectionPoint(85);
    with (C103) {
FuzzerInjectionPoint(86);
    }
FuzzerInjectionPoint(87);
    function f104() {
FuzzerInjectionPoint(88);
    }
FuzzerInjectionPoint(89);
}
FuzzerInjectionPoint(90);
const v107 = 4294967295n / 4294967295n;
FuzzerInjectionPoint(91);
v107 % v107;