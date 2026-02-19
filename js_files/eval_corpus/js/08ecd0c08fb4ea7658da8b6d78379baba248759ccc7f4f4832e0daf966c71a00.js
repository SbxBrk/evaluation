
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [];
FuzzerInjectionPoint(2);
const v3 = new Uint32Array(250);
FuzzerInjectionPoint(3);
v3[54] = v3;
FuzzerInjectionPoint(4);
Int8Array.f = Int8Array;
FuzzerInjectionPoint(5);
new Int8Array(Int8Array);
FuzzerInjectionPoint(6);
const v9 = new Uint32Array(0);
FuzzerInjectionPoint(7);
const v11 = Map?.constructor;
FuzzerInjectionPoint(8);
try { new v11(v9); } catch (e) {}
FuzzerInjectionPoint(9);
new Map();
FuzzerInjectionPoint(10);
class C14 {

    static h = 2;

    static a = v9;

    static 536870888;

    h = 250;

    constructor(a16, a17, a18, a19) {
FuzzerInjectionPoint(16);
        a17 << a17;
FuzzerInjectionPoint(17);
        a18 ^ a18;
FuzzerInjectionPoint(18);
        a18.h;
FuzzerInjectionPoint(19);
        typeof this === "object";
FuzzerInjectionPoint(20);
        const v26 = %WasmArray();
FuzzerInjectionPoint(21);
        a19.length;
FuzzerInjectionPoint(22);
    }

    e;

    [v0];

    [250];

}
FuzzerInjectionPoint(27);
C14[536870888] = C14;
FuzzerInjectionPoint(28);
const v28 = new C14(250, 250, 0, 0);
FuzzerInjectionPoint(29);
v28[250] = v28;
FuzzerInjectionPoint(30);
const v29 = new C14(0, 250, 2, 250);
FuzzerInjectionPoint(31);
v29[250] = v29;
FuzzerInjectionPoint(32);
new C14(0, 2, 2, 2);
FuzzerInjectionPoint(33);
function F31() {
FuzzerInjectionPoint(34);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(35);
    function f33(a34) {
FuzzerInjectionPoint(36);
        return f33;
FuzzerInjectionPoint(37);
    }
FuzzerInjectionPoint(38);
    Object.defineProperty(this, "f", { configurable: true, enumerable: true, set: f33 });
FuzzerInjectionPoint(39);
}
FuzzerInjectionPoint(40);
const v35 = new BigInt64Array();
FuzzerInjectionPoint(41);
Uint8ClampedArray.length = Uint8ClampedArray;
FuzzerInjectionPoint(42);
Object.defineProperty(Uint8ClampedArray, "d", { configurable: true, enumerable: true, value: v35 });
FuzzerInjectionPoint(43);
const v38 = [-596992.2717851705,1.3656356845740762e+308];
FuzzerInjectionPoint(44);
v38[102] = 122;
FuzzerInjectionPoint(45);
const t44 = 0;
FuzzerInjectionPoint(46);
t44[79] = Uint8ClampedArray;
FuzzerInjectionPoint(47);
Object.defineProperty(v38, 82, { writable: true, enumerable: true, value: 247 });
FuzzerInjectionPoint(48);
const v41 = ({ ...Int8Array })?.toLocaleString;
FuzzerInjectionPoint(49);
try { new v41(); } catch (e) {}