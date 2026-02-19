
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v19 = {

        ..."flags",

        3: 64525,

        set d(a5) {
FuzzerInjectionPoint(6);
            delete this[a5];
FuzzerInjectionPoint(7);
            let v9 = -5.0;
FuzzerInjectionPoint(8);
            +"flags";
FuzzerInjectionPoint(9);
            const v11 = v9++;
FuzzerInjectionPoint(10);
            v11 >>> v11;
FuzzerInjectionPoint(11);
            this - v11;
FuzzerInjectionPoint(12);
            ~a5;
FuzzerInjectionPoint(13);
            v11 & "flags";
FuzzerInjectionPoint(14);
            this.f *= a5;
FuzzerInjectionPoint(15);
        },

        g: "flags",

        __proto__: "flags",

    };
FuzzerInjectionPoint(19);
    return v19;
FuzzerInjectionPoint(20);
}
FuzzerInjectionPoint(21);
const v20 = f0();
FuzzerInjectionPoint(22);
const v21 = f0();
FuzzerInjectionPoint(23);
const v22 = f0();
FuzzerInjectionPoint(24);
function f23(a24, a25) {
FuzzerInjectionPoint(25);
    a24[4] = a24;
FuzzerInjectionPoint(26);
    a25[4];
FuzzerInjectionPoint(27);
    const v34 = {

        a: a24,

        __proto__: v22,

        1073741824: v21,

        m(a28, a29, a30) {
FuzzerInjectionPoint(32);
            for (let v31 = 0; v31 < 32; v31++) {
FuzzerInjectionPoint(33);
                const v33 = "p" + v31;
FuzzerInjectionPoint(34);
                v33[v33] = v31;
FuzzerInjectionPoint(35);
            }
FuzzerInjectionPoint(36);
            return a30;
FuzzerInjectionPoint(37);
        },

    };
FuzzerInjectionPoint(39);
    return v34;
FuzzerInjectionPoint(40);
}
FuzzerInjectionPoint(41);
const v35 = f23(v21, v22);
FuzzerInjectionPoint(42);
f23(v21, v21);
FuzzerInjectionPoint(43);
f23(v21, v22);
FuzzerInjectionPoint(44);
const v40 = new Int16Array(3853);
FuzzerInjectionPoint(45);
try { v40.slice(f23, v35); } catch (e) {}
FuzzerInjectionPoint(46);
try { new Int8Array(v20, Int8Array, Int8Array); } catch (e) {}
FuzzerInjectionPoint(47);
const v47 = new Int8Array(0);
FuzzerInjectionPoint(48);
try { v47.entries(); } catch (e) {}
FuzzerInjectionPoint(49);
const v49 = `
FuzzerInjectionPoint(50);
    const v54 = gc({ execution: "sync", type: "minor" });
FuzzerInjectionPoint(51);
    v54 ?? v54;
FuzzerInjectionPoint(52);
`;
FuzzerInjectionPoint(53);
v49[63] = v49;
FuzzerInjectionPoint(54);
v49.b = v49;
FuzzerInjectionPoint(55);
try { eval.call(0); } catch (e) {}
FuzzerInjectionPoint(56);
let v59;
FuzzerInjectionPoint(57);
try { v59 = eval.apply(eval, 0); } catch (e) {}
FuzzerInjectionPoint(58);
const v60 = eval(v49);
FuzzerInjectionPoint(59);
v60 ?? v60;
FuzzerInjectionPoint(60);
try {
FuzzerInjectionPoint(61);
    v47.sort(eval);
FuzzerInjectionPoint(62);
} catch(e64) {
FuzzerInjectionPoint(63);
}
FuzzerInjectionPoint(64);
v59 *= v60;
FuzzerInjectionPoint(65);
-115;
FuzzerInjectionPoint(66);
const v67 = new BigUint64Array();
FuzzerInjectionPoint(67);
257 + 257;
FuzzerInjectionPoint(68);
try { new Int8Array(257, v47, v67); } catch (e) {}
FuzzerInjectionPoint(69);
const v72 = new Int8Array(257);
FuzzerInjectionPoint(70);
v72[41] = v72;
FuzzerInjectionPoint(71);
new Uint16Array(3);
FuzzerInjectionPoint(72);
let v76;
FuzzerInjectionPoint(73);
try { v76 = v67.reverse(); } catch (e) {}
FuzzerInjectionPoint(74);
try { new v76(v49, 115); } catch (e) {}
FuzzerInjectionPoint(75);
const v78 = v76[78];
FuzzerInjectionPoint(76);
v78 ?? v78;
FuzzerInjectionPoint(77);
const v80 = %WasmArray();
FuzzerInjectionPoint(78);
v47[268435439] **= 3;
FuzzerInjectionPoint(79);
const t78 = "NFKD";
FuzzerInjectionPoint(80);
t78[1] = "NFKD";
FuzzerInjectionPoint(81);
("toGMTString").normalize();
FuzzerInjectionPoint(82);
try { new Int16Array(Int16Array, Int16Array, Int16Array); } catch (e) {}
FuzzerInjectionPoint(83);
-256;
FuzzerInjectionPoint(84);
const v90 = new Float32Array();
FuzzerInjectionPoint(85);
try { v90.findLast("NFKD"); } catch (e) {}
FuzzerInjectionPoint(86);
v90.toSorted();
FuzzerInjectionPoint(87);
const v95 = new BigInt64Array(3452);
FuzzerInjectionPoint(88);
v95.BYTES_PER_ELEMENT;
FuzzerInjectionPoint(89);
const v99 = Symbol.toPrimitive;
FuzzerInjectionPoint(90);
const v103 = {

    [v99]() {
FuzzerInjectionPoint(92);
        let v101;
FuzzerInjectionPoint(93);
        try { v101 = new f0(this, this, ...this, ...Symbol, this, this); } catch (e) {}
FuzzerInjectionPoint(94);
        const t2 = Symbol(v101);
FuzzerInjectionPoint(95);
        t2[v22] = v40;
FuzzerInjectionPoint(96);
        return 11;
FuzzerInjectionPoint(97);
    },

};
FuzzerInjectionPoint(99);
v103.b = v103;
FuzzerInjectionPoint(100);
const v105 = new Float32Array(11);
FuzzerInjectionPoint(101);
try { v105.slice("toGMTString", v78); } catch (e) {}
FuzzerInjectionPoint(102);
let v107 = undefined;
FuzzerInjectionPoint(103);
v107 ?? v107;
FuzzerInjectionPoint(104);
function f109() {
FuzzerInjectionPoint(105);
    const v110 = [511777241];
FuzzerInjectionPoint(106);
    v110[4] = v110;
FuzzerInjectionPoint(107);
    for (let v111 = 0; v111 < 5; v111++) {
FuzzerInjectionPoint(108);
        const v112 = v110[3853];
FuzzerInjectionPoint(109);
        const v113 = v107--;
FuzzerInjectionPoint(110);
        v113 - v113;
FuzzerInjectionPoint(111);
        v113 - v113;
FuzzerInjectionPoint(112);
        -v112;
FuzzerInjectionPoint(113);
    }
FuzzerInjectionPoint(114);
}
FuzzerInjectionPoint(115);
try { f109(); } catch (e) {}
FuzzerInjectionPoint(116);
f109();
FuzzerInjectionPoint(117);
f109();
FuzzerInjectionPoint(118);
%OptimizeMaglevOnNextCall(f109);
FuzzerInjectionPoint(119);
f109();