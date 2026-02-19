
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
new Int16Array(13);
FuzzerInjectionPoint(2);
new Float64Array(10);
FuzzerInjectionPoint(3);
new Float64Array(256);
FuzzerInjectionPoint(4);
function f10() {
FuzzerInjectionPoint(5);
    const v38 = {

        a: -65536,

        get f() {
FuzzerInjectionPoint(8);
        },

        ["flags"](a16, a17, a18, a19) {
FuzzerInjectionPoint(10);
            function f20(a21, a22, a23) {
FuzzerInjectionPoint(11);
            }
FuzzerInjectionPoint(12);
        },

        __proto__: "flags",

        n(a25, a26) {
FuzzerInjectionPoint(15);
            const v27 = a26 * a26;
FuzzerInjectionPoint(16);
            let v28;
FuzzerInjectionPoint(17);
            try { v28 = a25("flags"); } catch (e) {}
FuzzerInjectionPoint(18);
            v28["match"](v27, v28, -2.1371930157711298e+307, -2.1371930157711298e+307, v27);
FuzzerInjectionPoint(19);
            super[v28] = this;
FuzzerInjectionPoint(20);
            const v35 = new SharedArrayBuffer(9, { maxByteLength: 268435441 });
FuzzerInjectionPoint(21);
            new BigUint64Array();
FuzzerInjectionPoint(22);
            return v35;
FuzzerInjectionPoint(23);
        },

    };
FuzzerInjectionPoint(25);
    return v38;
FuzzerInjectionPoint(26);
}
FuzzerInjectionPoint(27);
const v39 = f10();
FuzzerInjectionPoint(28);
const v40 = f10();
FuzzerInjectionPoint(29);
const v41 = f10();
FuzzerInjectionPoint(30);
v41[3];
FuzzerInjectionPoint(31);
v39[1] = v39;
FuzzerInjectionPoint(32);
const v44 = [-865879.4747004735];
FuzzerInjectionPoint(33);
v44.toString = f10;
FuzzerInjectionPoint(34);
const v45 = v44.fill;
FuzzerInjectionPoint(35);
try { v45.bind(); } catch (e) {}
FuzzerInjectionPoint(36);
const v47 = v45.call(4294967296);
FuzzerInjectionPoint(37);
function f48(a49) {
FuzzerInjectionPoint(38);
    const v52 = new Int8Array(7);
FuzzerInjectionPoint(39);
    Uint8ClampedArray(v52);
FuzzerInjectionPoint(40);
    return 7;
FuzzerInjectionPoint(41);
}
FuzzerInjectionPoint(42);
v47[Symbol.toPrimitive] = f48;
FuzzerInjectionPoint(43);
try { v47.toExponential(v44); } catch (e) {}
FuzzerInjectionPoint(44);
try { v47.toFixed(v47); } catch (e) {}
FuzzerInjectionPoint(45);
try { Uint16Array(v47, 4294967296, 4294967296); } catch (e) {}
FuzzerInjectionPoint(46);
new Uint16Array(2991);
FuzzerInjectionPoint(47);
try { new BigUint64Array(v40, 5, Uint16Array); } catch (e) {}
FuzzerInjectionPoint(48);
new BigUint64Array(5);
FuzzerInjectionPoint(49);
const v68 = new BigUint64Array();
FuzzerInjectionPoint(50);
let v69 = 256;
FuzzerInjectionPoint(51);
const v72 = new Uint32Array(3127);
FuzzerInjectionPoint(52);
function f74() {
FuzzerInjectionPoint(53);
    const v76 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(54);
    try { v76.at(BigUint64Array); } catch (e) {}
FuzzerInjectionPoint(55);
    for (let v78 = 0; v78 < 5; v78++) {
FuzzerInjectionPoint(56);
        let v79 = v76[v78];
FuzzerInjectionPoint(57);
        v79--;
FuzzerInjectionPoint(58);
        ([v79])[0];
FuzzerInjectionPoint(59);
    }
FuzzerInjectionPoint(60);
    -4294967295 + -4294967295;
FuzzerInjectionPoint(61);
    const v92 = {

        a: -4294967295,

        a: -163530867,

        ...v44,

        set b(a88) {
FuzzerInjectionPoint(66);
            super[a88] = this;
FuzzerInjectionPoint(67);
            for (let v89 = 0; v89 < 32; v89++) {
FuzzerInjectionPoint(68);
                a88["p" + v89] = v89;
FuzzerInjectionPoint(69);
            }
FuzzerInjectionPoint(70);
        },

    };
FuzzerInjectionPoint(72);
    v92[0] = v92;
FuzzerInjectionPoint(73);
    return v72;
FuzzerInjectionPoint(74);
}
FuzzerInjectionPoint(75);
function f93(a94, a95, a96, a97) {
FuzzerInjectionPoint(76);
}
FuzzerInjectionPoint(77);
try { f93(v41, v41, v68, v41); } catch (e) {}
FuzzerInjectionPoint(78);
class C99 {

}
FuzzerInjectionPoint(80);
class C100 {

}
FuzzerInjectionPoint(82);
const v101 = f74();
FuzzerInjectionPoint(83);
f74();
FuzzerInjectionPoint(84);
%OptimizeMaglevOnNextCall(f74);
FuzzerInjectionPoint(85);
let v103 = f74();
FuzzerInjectionPoint(86);
v103[1682];
FuzzerInjectionPoint(87);
[v69,v103,...BigInt64Array] = v101;