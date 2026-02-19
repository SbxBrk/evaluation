
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Uint16Array(15);
FuzzerInjectionPoint(2);
const v9 = new Uint8ClampedArray(1);
FuzzerInjectionPoint(3);
const v10 = v9[0];
FuzzerInjectionPoint(4);
v10 % v10;
FuzzerInjectionPoint(5);
function f12() {
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
function f13(a14) {
FuzzerInjectionPoint(8);
    return f13;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
Object.defineProperty(v9, "valueOf", { get: f12, set: f13 });
FuzzerInjectionPoint(11);
v9[0] = v10;
FuzzerInjectionPoint(12);
undefined ?? undefined;
FuzzerInjectionPoint(13);
new Uint16Array(0);
FuzzerInjectionPoint(14);
const v19 = new Uint32Array(14, 0, Uint16Array, Uint32Array);
FuzzerInjectionPoint(15);
-3.0 >> -3.0;
FuzzerInjectionPoint(16);
function f23() {
FuzzerInjectionPoint(17);
    new Array(v19);
FuzzerInjectionPoint(18);
    const v27 = Array(122);
FuzzerInjectionPoint(19);
    v27.toSorted(Array);
FuzzerInjectionPoint(20);
    v27[109] = 122;
FuzzerInjectionPoint(21);
}
FuzzerInjectionPoint(22);
new Float64Array(Uint16Array, f23, undefined);
FuzzerInjectionPoint(23);
const v33 = new Float64Array(256);
FuzzerInjectionPoint(24);
try { BigInt64Array(); } catch (e) {}
FuzzerInjectionPoint(25);
const v37 = BigInt64Array.byteLength;
FuzzerInjectionPoint(26);
const v38 = new BigInt64Array(129);
FuzzerInjectionPoint(27);
const v39 = v38?.constructor;
FuzzerInjectionPoint(28);
try { new v39(256, Float64Array, v33); } catch (e) {}
FuzzerInjectionPoint(29);
const v43 = new Uint32Array(1000);
FuzzerInjectionPoint(30);
v43.b = v43;
FuzzerInjectionPoint(31);
[-256,236065840,4,1073741825,1,4096,16,-4294967296,-58123,-1024];
FuzzerInjectionPoint(32);
const v45 = [-2147483649,10,128,0,-9007199254740990,-3,4,-1398681169,-65537];
FuzzerInjectionPoint(33);
const v46 = [-4294967297,-65535];
FuzzerInjectionPoint(34);
let v47;
FuzzerInjectionPoint(35);
try { v47 = v39(v37, ...v38, ...v46, ...v45, ...v43); } catch (e) {}
FuzzerInjectionPoint(36);
v47 ?? v47;
FuzzerInjectionPoint(37);
function f49() {
FuzzerInjectionPoint(38);
    const v59 = {

        p(a51, a52) {
FuzzerInjectionPoint(40);
            a51 ?? a51;
FuzzerInjectionPoint(41);
            const v55 = ([4,-61572,9,1957989437,1073741824,128,-2])?.constructor;
FuzzerInjectionPoint(42);
            try { new v55(); } catch (e) {}
FuzzerInjectionPoint(43);
            constructor.bind(constructor);
FuzzerInjectionPoint(44);
            return a52;
FuzzerInjectionPoint(45);
        },

    };
FuzzerInjectionPoint(47);
    const v60 = v59.p();
FuzzerInjectionPoint(48);
    v60 ?? v60;
FuzzerInjectionPoint(49);
}
FuzzerInjectionPoint(50);
const v63 = f49();
FuzzerInjectionPoint(51);
function f64(a65, a66) {
FuzzerInjectionPoint(52);
}
FuzzerInjectionPoint(53);
const v67 = %WasmArray();
FuzzerInjectionPoint(54);
const v68 = [-671837870];
FuzzerInjectionPoint(55);
[268435456,536870887,10,-889758798,-15,-6868,-12913170];
FuzzerInjectionPoint(56);
let v70;
FuzzerInjectionPoint(57);
try { v70 = v46.keys(); } catch (e) {}
FuzzerInjectionPoint(58);
const v71 = v70?.filter;
FuzzerInjectionPoint(59);
try { new v71(v37); } catch (e) {}
FuzzerInjectionPoint(60);
function f75() {
FuzzerInjectionPoint(61);
    const v76 = [-1.7976931348623157e+308,3.9057291015670597,-2.0,8.967077158478727,-372963.5471694883,-1000000.0,-953.4816129683481,-510052.8882779016,1000000000000.0,-0.8199139420072488];
FuzzerInjectionPoint(62);
    let v77;
FuzzerInjectionPoint(63);
    try { v77 = v76.slice(v33, v33); } catch (e) {}
FuzzerInjectionPoint(64);
    const v78 = v77?.findIndex;
FuzzerInjectionPoint(65);
    try { new v78(v77); } catch (e) {}
FuzzerInjectionPoint(66);
    const v80 = v76[2];
FuzzerInjectionPoint(67);
    new Date();
FuzzerInjectionPoint(68);
    try {
FuzzerInjectionPoint(69);
        Date.prototype &= 0;
FuzzerInjectionPoint(70);
    } catch(e84) {
FuzzerInjectionPoint(71);
        const v85 = e84.stack;
FuzzerInjectionPoint(72);
        try { v85.split(v46, 1.3129976578560819e+308); } catch (e) {}
FuzzerInjectionPoint(73);
    }
FuzzerInjectionPoint(74);
    class C87 {

    }
FuzzerInjectionPoint(76);
    C87.name = C87;
FuzzerInjectionPoint(77);
    function f88() {
FuzzerInjectionPoint(78);
        const v89 = [9007199254740990,-9007199254740990,256];
FuzzerInjectionPoint(79);
        f23(v89, {});
FuzzerInjectionPoint(80);
        function f92() {
FuzzerInjectionPoint(81);
            for (let v93 = 0; v93 < 5; v93++) {
FuzzerInjectionPoint(82);
                v93 + v93;
FuzzerInjectionPoint(83);
            }
FuzzerInjectionPoint(84);
            return f92;
FuzzerInjectionPoint(85);
        }
FuzzerInjectionPoint(86);
        f92.arguments;
FuzzerInjectionPoint(87);
        try { new Uint8ClampedArray(v63, v63, Uint32Array); } catch (e) {}
FuzzerInjectionPoint(88);
        const v98 = [];
FuzzerInjectionPoint(89);
        function f99(a100) {
FuzzerInjectionPoint(90);
            return { ...v98, 4147777986: a100 };
FuzzerInjectionPoint(91);
        }
FuzzerInjectionPoint(92);
        new Uint8ClampedArray(1);
FuzzerInjectionPoint(93);
        return C87;
FuzzerInjectionPoint(94);
    }
FuzzerInjectionPoint(95);
    const v105 = f88()?.constructor;
FuzzerInjectionPoint(96);
    try { v105(v2); } catch (e) {}
FuzzerInjectionPoint(97);
    %OptimizeMaglevOnNextCall(f88);
FuzzerInjectionPoint(98);
    let v107;
FuzzerInjectionPoint(99);
    try { v107 = v80.toString(v77, v45, v67, v77, v68); } catch (e) {}
FuzzerInjectionPoint(100);
    v107 ?? v107;
FuzzerInjectionPoint(101);
    const v111 = -35634 && (v80 / -35634);
FuzzerInjectionPoint(102);
    const v112 = f88();
FuzzerInjectionPoint(103);
    v80 * -38163;
FuzzerInjectionPoint(104);
    v112[v111];
FuzzerInjectionPoint(105);
}
FuzzerInjectionPoint(106);
f75.arguments;
FuzzerInjectionPoint(107);
f75();
FuzzerInjectionPoint(108);
const v118 = f75();
FuzzerInjectionPoint(109);
v118 ?? v118;
FuzzerInjectionPoint(110);
%OptimizeMaglevOnNextCall(f75);
FuzzerInjectionPoint(111);
const v120 = f75();
FuzzerInjectionPoint(112);
v120 ?? v120;