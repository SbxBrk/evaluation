
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C3 {

    static b;

    static get f() {
FuzzerInjectionPoint(4);
        let v5;
FuzzerInjectionPoint(5);
        try { v5 = this.find(1073741825); } catch (e) {}
FuzzerInjectionPoint(6);
        for (let v6 = 0; v6 < 32; v6++) {
FuzzerInjectionPoint(7);
            v5["p" + v6] = v6;
FuzzerInjectionPoint(8);
        }
FuzzerInjectionPoint(9);
        return -2147483649;
FuzzerInjectionPoint(10);
    }

    static [-2147483649];

    2768124947;

}
FuzzerInjectionPoint(14);
const v9 = new C3();
FuzzerInjectionPoint(15);
v9[2768124947] = v9;
FuzzerInjectionPoint(16);
v9[2768124947] = v9;
FuzzerInjectionPoint(17);
const v10 = new C3();
FuzzerInjectionPoint(18);
const v12 = Symbol.toStringTag;
FuzzerInjectionPoint(19);
v10[v12] = -2147483649;
FuzzerInjectionPoint(20);
v10[2768124947] = v10;
FuzzerInjectionPoint(21);
const v13 = v10[2768124947];
FuzzerInjectionPoint(22);
v13 >>> v13;
FuzzerInjectionPoint(23);
const v15 = new C3();
FuzzerInjectionPoint(24);
v15[2768124947] = v15;
FuzzerInjectionPoint(25);
65536 === 65536;
FuzzerInjectionPoint(26);
let v21;
FuzzerInjectionPoint(27);
try { v21 = Date.parse(); } catch (e) {}
FuzzerInjectionPoint(28);
new Date();
FuzzerInjectionPoint(29);
-4294967297 >> -4294967297;
FuzzerInjectionPoint(30);
Uint16Array.length = Uint16Array;
FuzzerInjectionPoint(31);
new Uint16Array();
FuzzerInjectionPoint(32);
const v31 = ("toPrimitive")?.constructor;
FuzzerInjectionPoint(33);
try { new v31(); } catch (e) {}
FuzzerInjectionPoint(34);
try { ("toPrimitive").charCodeAt(); } catch (e) {}
FuzzerInjectionPoint(35);
function f34() {
FuzzerInjectionPoint(36);
    const v37 = {

        set h(a36) {
FuzzerInjectionPoint(38);
        },

    };
FuzzerInjectionPoint(40);
    const v38 = v37?.constructor;
FuzzerInjectionPoint(41);
    try { new v38(); } catch (e) {}
FuzzerInjectionPoint(42);
    return v37;
FuzzerInjectionPoint(43);
}
FuzzerInjectionPoint(44);
f34.g = "toPrimitive";
FuzzerInjectionPoint(45);
const v41 = f34().h;
FuzzerInjectionPoint(46);
v41 ?? v41;
FuzzerInjectionPoint(47);
class C43 extends f34 {

}
FuzzerInjectionPoint(49);
Object.defineProperty(C43, "g", { writable: true, configurable: true, enumerable: true, value: v12 });
FuzzerInjectionPoint(50);
C43.g = C43;
FuzzerInjectionPoint(51);
C43.arguments = C43;
FuzzerInjectionPoint(52);
const v45 = ~-1000000000.0;
FuzzerInjectionPoint(53);
const v46 = v45 - v45;
FuzzerInjectionPoint(54);
~-1000000000.0;
FuzzerInjectionPoint(55);
let v48 = -3.0;
FuzzerInjectionPoint(56);
-v48;
FuzzerInjectionPoint(57);
v10[153] = v13;
FuzzerInjectionPoint(58);
new ArrayBuffer(791, { maxByteLength: 791 });
FuzzerInjectionPoint(59);
Int32Array.name = Int32Array;
FuzzerInjectionPoint(60);
const v56 = new Int32Array();
FuzzerInjectionPoint(61);
v56.g = v21;
FuzzerInjectionPoint(62);
v56.g = v56;
FuzzerInjectionPoint(63);
const v57 = v48--;
FuzzerInjectionPoint(64);
v57 !== v57;
FuzzerInjectionPoint(65);
function f61(a62, a63, a64) {
FuzzerInjectionPoint(66);
    a63 ?? a63;
FuzzerInjectionPoint(67);
    const v66 = a62 ?? a62;
FuzzerInjectionPoint(68);
    v66 ?? v66;
FuzzerInjectionPoint(69);
    a63 ?? a63;
FuzzerInjectionPoint(70);
    const v69 = a63 ?? f61;
FuzzerInjectionPoint(71);
    v69.name = v69;
FuzzerInjectionPoint(72);
    const v70 = v69.prototype;
FuzzerInjectionPoint(73);
    v70.name = v46;
FuzzerInjectionPoint(74);
    try { v70.constructor("-44590", v70); } catch (e) {}
FuzzerInjectionPoint(75);
    function f73() {
FuzzerInjectionPoint(76);
    }
FuzzerInjectionPoint(77);
    10 % 10;
FuzzerInjectionPoint(78);
    const v77 = {

        [Symbol]() {
FuzzerInjectionPoint(80);
        },

    };
FuzzerInjectionPoint(82);
    v77.g = v77;
FuzzerInjectionPoint(83);
    const v78 = [-225867.51840773143,-383690.18876909756,0.0,-305.93887023942807,Infinity,-4.703174283849844e+307,-425064.2530632904,Infinity,-903.8478512334274];
FuzzerInjectionPoint(84);
    v78[4] = v78;
FuzzerInjectionPoint(85);
    const v79 = [341.48219581297667,-Infinity,-4.0,0.12241744615521422,-538616.9441243806,-2.220446049250313e-16];
FuzzerInjectionPoint(86);
    function f80(a81, a82, a83, a84) {
FuzzerInjectionPoint(87);
        a82++;
FuzzerInjectionPoint(88);
        a82++;
FuzzerInjectionPoint(89);
        const v87 = a84 ?? a84;
FuzzerInjectionPoint(90);
        v87 ?? v87;
FuzzerInjectionPoint(91);
    }
FuzzerInjectionPoint(92);
    for (let v89 = 0; v89 < 25; v89++) {
FuzzerInjectionPoint(93);
        const v95 = {

            toString(a91, a92, a93, a94) {
FuzzerInjectionPoint(95);
            },

        };
FuzzerInjectionPoint(97);
        try { v95.toLocaleString(); } catch (e) {}
FuzzerInjectionPoint(98);
        const t97 = {};
FuzzerInjectionPoint(99);
        t97.d = v56;
FuzzerInjectionPoint(100);
        const v98 = {};
FuzzerInjectionPoint(101);
        const v99 = {};
FuzzerInjectionPoint(102);
        const v100 = v79 + v89;
FuzzerInjectionPoint(103);
        try { v100.isWellFormed(); } catch (e) {}
FuzzerInjectionPoint(104);
        try { v100.isWellFormed(); } catch (e) {}
FuzzerInjectionPoint(105);
    }
FuzzerInjectionPoint(106);
    const v103 = {};
FuzzerInjectionPoint(107);
    class C104 {

    }
FuzzerInjectionPoint(109);
}
FuzzerInjectionPoint(110);
f61();
FuzzerInjectionPoint(111);
%OptimizeFunctionOnNextCall(f61);
FuzzerInjectionPoint(112);
f61();