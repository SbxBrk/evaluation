
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = new Map();
FuzzerInjectionPoint(2);
class C5 extends Map {

    #p(a7) {
FuzzerInjectionPoint(4);
        for (const v8 of a7) {
FuzzerInjectionPoint(5);
            const v13 = {

                set d(a12) {
FuzzerInjectionPoint(7);
                },

            };
FuzzerInjectionPoint(9);
            class C21 {

                static [65535] = 16;

                128;

            }
FuzzerInjectionPoint(13);
        }
FuzzerInjectionPoint(14);
    }

    static {
FuzzerInjectionPoint(16);
        let v23;
FuzzerInjectionPoint(17);
        try { v23 = v4(); } catch (e) {}
FuzzerInjectionPoint(18);
        v23 ?? v23;
FuzzerInjectionPoint(19);
        const v28 = { execution: "async", type: "major" };
FuzzerInjectionPoint(20);
        v28.f = v28;
FuzzerInjectionPoint(21);
        const v29 = gc(v28);
FuzzerInjectionPoint(22);
        try { v29.then("async", this); } catch (e) {}
FuzzerInjectionPoint(23);
    }

    [Map];

}
FuzzerInjectionPoint(26);
try { new C5(); } catch (e) {}
FuzzerInjectionPoint(27);
new C5();
FuzzerInjectionPoint(28);
new C5();
FuzzerInjectionPoint(29);
const v34 = new C5();
FuzzerInjectionPoint(30);
class C38 {

    #e;

    get c() {
FuzzerInjectionPoint(33);
        Uint16Array(-4294967295, 9007199254740992, C38);
FuzzerInjectionPoint(34);
        Uint32Array("e", 9007199254740992, 9007199254740992);
FuzzerInjectionPoint(35);
    }

}
FuzzerInjectionPoint(37);
try { v34.get(v34); } catch (e) {}
FuzzerInjectionPoint(38);
try { new Float64Array(Float64Array, Map, Float64Array); } catch (e) {}
FuzzerInjectionPoint(39);
new Float64Array(1223);
FuzzerInjectionPoint(40);
new Uint32Array(6);
FuzzerInjectionPoint(41);
16 % 16;
FuzzerInjectionPoint(42);
new Uint8ClampedArray(16);
FuzzerInjectionPoint(43);
function f56(a57) {
FuzzerInjectionPoint(44);
    return a57;
FuzzerInjectionPoint(45);
}
FuzzerInjectionPoint(46);
Symbol.match;
FuzzerInjectionPoint(47);
const v62 = Symbol.iterator;
FuzzerInjectionPoint(48);
const v66 = {

    [v62]() {
FuzzerInjectionPoint(50);
        const v65 = {

            next() {
FuzzerInjectionPoint(52);
                return this;
FuzzerInjectionPoint(53);
            },

        };
FuzzerInjectionPoint(55);
        return v65;
FuzzerInjectionPoint(56);
    },

};
FuzzerInjectionPoint(58);
class C67 {

    static {
FuzzerInjectionPoint(60);
        const v70 = { __proto__: Array };
FuzzerInjectionPoint(61);
        const v73 = new BigUint64Array(10);
FuzzerInjectionPoint(62);
        new BigInt64Array(v73);
FuzzerInjectionPoint(63);
        this.a = this;
FuzzerInjectionPoint(64);
        function f76(a77, a78, a79, a80) {
FuzzerInjectionPoint(65);
            a77--;
FuzzerInjectionPoint(66);
            a79.b = a79;
FuzzerInjectionPoint(67);
            a80 ?? a80;
FuzzerInjectionPoint(68);
            try {
FuzzerInjectionPoint(69);
                [] = a79;
FuzzerInjectionPoint(70);
                const v83 = new f76(C67, f76, a78, a77);
FuzzerInjectionPoint(71);
                v83 ? v83 : Symbol;
FuzzerInjectionPoint(72);
                a77[9] /= f56;
FuzzerInjectionPoint(73);
            } catch(e85) {
FuzzerInjectionPoint(74);
            }
FuzzerInjectionPoint(75);
            const v86 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(76);
            for (let v87 = 0; v87 < 10; v87++) {
FuzzerInjectionPoint(77);
                [v86[v87]];
FuzzerInjectionPoint(78);
            }
FuzzerInjectionPoint(79);
            return this;
FuzzerInjectionPoint(80);
        }
FuzzerInjectionPoint(81);
        f76(13n, 256n, v66);
FuzzerInjectionPoint(82);
    }

}
FuzzerInjectionPoint(84);
const v91 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(85);
for (let v92 = 0; v92 < 10; v92++) {
FuzzerInjectionPoint(86);
    v92 >>> v92;
FuzzerInjectionPoint(87);
    const v94 = v91[v92];
FuzzerInjectionPoint(88);
    v94 !== v94;
FuzzerInjectionPoint(89);
    const v96 = [v94];
FuzzerInjectionPoint(90);
    v96[0] = v96;
FuzzerInjectionPoint(91);
}