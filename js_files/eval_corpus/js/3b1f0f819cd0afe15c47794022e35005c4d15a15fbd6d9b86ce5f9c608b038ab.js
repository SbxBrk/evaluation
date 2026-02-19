
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
[];
FuzzerInjectionPoint(2);
new Uint16Array(3);
FuzzerInjectionPoint(3);
new BigInt64Array(255);
FuzzerInjectionPoint(4);
new BigInt64Array(255);
FuzzerInjectionPoint(5);
function f10() {
FuzzerInjectionPoint(6);
    return 3;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
const v11 = [];
FuzzerInjectionPoint(9);
const v14 = new Uint32Array(250);
FuzzerInjectionPoint(10);
const v17 = Symbol.iterator;
FuzzerInjectionPoint(11);
const v26 = {

    [v17]() {
FuzzerInjectionPoint(13);
        let v19 = 10;
FuzzerInjectionPoint(14);
        const v25 = {

            next() {
FuzzerInjectionPoint(16);
                v19--;
FuzzerInjectionPoint(17);
                const v23 = v19 == 0;
FuzzerInjectionPoint(18);
                return { done: v23, value: v19 };
FuzzerInjectionPoint(19);
            },

        };
FuzzerInjectionPoint(21);
        return v25;
FuzzerInjectionPoint(22);
    },

};
FuzzerInjectionPoint(24);
v14[221];
FuzzerInjectionPoint(25);
v14[54] = v14;
FuzzerInjectionPoint(26);
2 - 2;
FuzzerInjectionPoint(27);
Int8Array.f = Int8Array;
FuzzerInjectionPoint(28);
new Int8Array(Int8Array);
FuzzerInjectionPoint(29);
try { new BigInt64Array(Uint32Array, Uint32Array, 250); } catch (e) {}
FuzzerInjectionPoint(30);
const v35 = new Uint32Array(0);
FuzzerInjectionPoint(31);
const v37 = Map?.constructor;
FuzzerInjectionPoint(32);
try { v37.bind(v37); } catch (e) {}
FuzzerInjectionPoint(33);
try { new v37(v35); } catch (e) {}
FuzzerInjectionPoint(34);
new Map();
FuzzerInjectionPoint(35);
class C41 {

    static h = 2;

    static a = v35;

    static 536870888;

    h = 250;

    constructor(a43, a44, a45, a46) {
FuzzerInjectionPoint(41);
        this[250] = this;
FuzzerInjectionPoint(42);
        a43--;
FuzzerInjectionPoint(43);
        a44 >> a44;
FuzzerInjectionPoint(44);
        let v49 = a46--;
FuzzerInjectionPoint(45);
        -(a44 << a44);
FuzzerInjectionPoint(46);
        const v52 = a45 ^ a45;
FuzzerInjectionPoint(47);
        v52 >>> v52;
FuzzerInjectionPoint(48);
        a45.h;
FuzzerInjectionPoint(49);
        const v55 = typeof this;
FuzzerInjectionPoint(50);
        try { ("object").codePointAt(BigInt64Array); } catch (e) {}
FuzzerInjectionPoint(51);
        -(v49 = v55 === "object");
FuzzerInjectionPoint(52);
        Math.asin(858618971 & v49);

        const v65 = %WasmArray();
FuzzerInjectionPoint(54);
        a46.length;
FuzzerInjectionPoint(55);
    }

    e;

    [v11];

    [250];

}
FuzzerInjectionPoint(60);
C41[536870888] = C41;
FuzzerInjectionPoint(61);
const v67 = new C41(250, 250, 0, 0);
FuzzerInjectionPoint(62);
v67[250] = v67;
FuzzerInjectionPoint(63);
const v68 = new C41(0, 250, 2, 250);
FuzzerInjectionPoint(64);
v68[250] = v68;
FuzzerInjectionPoint(65);
new C41(0, 2, 2, 2);
FuzzerInjectionPoint(66);
function F70() {
FuzzerInjectionPoint(67);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(68);
}