
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C3 {

    #m(a5) {
FuzzerInjectionPoint(3);
        let v4 = this;
FuzzerInjectionPoint(4);
        const v6 = ++v4;
FuzzerInjectionPoint(5);
        let v7;
FuzzerInjectionPoint(6);
        try { v7 = new v6(v6, -967242.5659649124, v4); } catch (e) {}
FuzzerInjectionPoint(7);
        [-4096,-4294967297,3,1000,9,-9007199254740990,43440,-939186439,16124];
FuzzerInjectionPoint(8);
        [536870888,536870887,-4294967295,129,3];
FuzzerInjectionPoint(9);
        [11545,-9007199254740992,65536,1406828908,-1027037405,-9007199254740991,16,9,-4294967295];
FuzzerInjectionPoint(10);
        return v7;
FuzzerInjectionPoint(11);
    }

    constructor(a12) {
FuzzerInjectionPoint(13);
        super[a12] = -967242.5659649124;
FuzzerInjectionPoint(14);
        a12 in this;
FuzzerInjectionPoint(15);
        [-1386823050,1,9223372036854775807,65536,1996727731,268435456,-1200679928,-119];
FuzzerInjectionPoint(16);
        [-482828683,16,-1073741824,4,127,-2147483649];
FuzzerInjectionPoint(17);
        [9,1000,-2,-13,-1,-2,257];
FuzzerInjectionPoint(18);
        delete this?.g;
FuzzerInjectionPoint(19);
    }

}
FuzzerInjectionPoint(21);
function f18(a19, a20) {
FuzzerInjectionPoint(22);
    function F21(a23) {
FuzzerInjectionPoint(23);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(24);
    }
FuzzerInjectionPoint(25);
    class C24 extends F21 {

    }
FuzzerInjectionPoint(27);
    const v26 = new Float32Array();
FuzzerInjectionPoint(28);
    const v29 = new Uint8ClampedArray(4096);
FuzzerInjectionPoint(29);
    new Float32Array(F21, ...v29, 4096, C24, ...v26);
FuzzerInjectionPoint(30);
    return 268435441;
FuzzerInjectionPoint(31);
}
FuzzerInjectionPoint(32);
C3[Symbol.toPrimitive] = f18;
FuzzerInjectionPoint(33);
const v33 = new C3(268435441);
FuzzerInjectionPoint(34);
const v34 = new C3(C3);
FuzzerInjectionPoint(35);
const v35 = new C3(268435441);
FuzzerInjectionPoint(36);
function f36(a37, a38, a39, a40) {
FuzzerInjectionPoint(37);
    const v58 = {

        set c(a42) {
FuzzerInjectionPoint(39);
            try { new a39(a42); } catch (e) {}
FuzzerInjectionPoint(40);
            let v46 = 1e-15;
FuzzerInjectionPoint(41);
            let v48 = -7;
FuzzerInjectionPoint(42);
            let v50 = 549.5846786212301;
FuzzerInjectionPoint(43);
            const v52 = a40 << --v48;
FuzzerInjectionPoint(44);
            !a40;
FuzzerInjectionPoint(45);
            Math.hypot(v48);
FuzzerInjectionPoint(46);
            ++v46;
FuzzerInjectionPoint(47);
            ++v50;
FuzzerInjectionPoint(48);
            !v52;
FuzzerInjectionPoint(49);
        },

    };
FuzzerInjectionPoint(51);
    return v58;
FuzzerInjectionPoint(52);
}
FuzzerInjectionPoint(53);
const v59 = f36(v33, v34, 0.0, v35);
FuzzerInjectionPoint(54);
const v60 = f36(v35, v35, v59, v59);
FuzzerInjectionPoint(55);
const v61 = f36(v60, v60, 268435441, v35);
FuzzerInjectionPoint(56);
Date().constructor;
FuzzerInjectionPoint(57);
function f65() {
FuzzerInjectionPoint(58);
    const v67 = Uint8Array.bind();
FuzzerInjectionPoint(59);
    const v69 = v67?.apply.length;
FuzzerInjectionPoint(60);
    try { v69(); } catch (e) {}
FuzzerInjectionPoint(61);
    v67.name.replace();
FuzzerInjectionPoint(62);
    return v69;
FuzzerInjectionPoint(63);
}
FuzzerInjectionPoint(64);
f65();
FuzzerInjectionPoint(65);
function F74(a76, a77, a78, a79) {
FuzzerInjectionPoint(66);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(67);
    this.c = this;
FuzzerInjectionPoint(68);
    this.c = a78;
FuzzerInjectionPoint(69);
}
FuzzerInjectionPoint(70);
const v80 = new F74(v35, -967242.5659649124, v60, v60);
FuzzerInjectionPoint(71);
const v81 = new F74(268435441, v61, v33, v80);
FuzzerInjectionPoint(72);
new F74(v81, v35, v81, v80);
FuzzerInjectionPoint(73);
Math.constructor = Date;
FuzzerInjectionPoint(74);
function f85(a86, a87, a88) {
FuzzerInjectionPoint(75);
    class C90 {

        static get f() {
FuzzerInjectionPoint(77);
        }

    }
FuzzerInjectionPoint(79);
    ("h").lastIndexOf(C90);
FuzzerInjectionPoint(80);
    try { constructor.bind(constructor, Math); } catch (e) {}
FuzzerInjectionPoint(81);
    const t80 = Math.constructor;
FuzzerInjectionPoint(82);
    const v96 = new t80("flags");
FuzzerInjectionPoint(83);
    return v96;
FuzzerInjectionPoint(84);
}
FuzzerInjectionPoint(85);
f85();
FuzzerInjectionPoint(86);
f85();
FuzzerInjectionPoint(87);
%OptimizeMaglevOnNextCall(f85);
FuzzerInjectionPoint(88);
f85();