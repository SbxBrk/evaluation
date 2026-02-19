
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new WeakSet();
FuzzerInjectionPoint(2);
let v4;
FuzzerInjectionPoint(3);
try { v4 = new Uint32Array(Uint32Array, WeakSet, v1); } catch (e) {}
FuzzerInjectionPoint(4);
new Uint32Array(87);
FuzzerInjectionPoint(5);
v4[1] = v4;
FuzzerInjectionPoint(6);
const v8 = { maxByteLength: 3270 };
FuzzerInjectionPoint(7);
255 / 255;
FuzzerInjectionPoint(8);
const v10 = Uint32Array >> Uint32Array;
FuzzerInjectionPoint(9);
function f11() {
FuzzerInjectionPoint(10);
    return v10;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
Math.g = Math;
FuzzerInjectionPoint(13);
f11 ?? 4096;
FuzzerInjectionPoint(14);
const v16 = f11 << 22575;
FuzzerInjectionPoint(15);
4096 * 4096;
FuzzerInjectionPoint(16);
Math.cbrt(22575);
FuzzerInjectionPoint(17);
const v19 = Math.abs(v16);
FuzzerInjectionPoint(18);
Int32Array.c = Int32Array;
FuzzerInjectionPoint(19);
const v21 = new Int32Array(255);
FuzzerInjectionPoint(20);
const v25 = new Set();
FuzzerInjectionPoint(21);
function f26() {
FuzzerInjectionPoint(22);
    (3n).valueOf(v25.has(v25));
FuzzerInjectionPoint(23);
    return f26;
FuzzerInjectionPoint(24);
}
FuzzerInjectionPoint(25);
%OptimizeFunctionOnNextCall(f26());
FuzzerInjectionPoint(26);
175 + 175;
FuzzerInjectionPoint(27);
Uint32Array.length;
FuzzerInjectionPoint(28);
const v33 = new Uint32Array(175);
FuzzerInjectionPoint(29);
const v34 = [Uint32Array,255,Uint32Array,v33];
FuzzerInjectionPoint(30);
try { v34.keys(); } catch (e) {}
FuzzerInjectionPoint(31);
v21[65536] = v19;
FuzzerInjectionPoint(32);
let {"b":v36,"length":v37,...v38} = v33;
FuzzerInjectionPoint(33);
const v41 = Int16Array?.constructor;
FuzzerInjectionPoint(34);
try { new v41(v21); } catch (e) {}
FuzzerInjectionPoint(35);
const v43 = new Int16Array(6);
FuzzerInjectionPoint(36);
const v44 = v43?.constructor;
FuzzerInjectionPoint(37);
try { new v44(Uint32Array, v36, Uint32Array); } catch (e) {}
FuzzerInjectionPoint(38);
const v48 = new Uint16Array(122);
FuzzerInjectionPoint(39);
3 & 3;
FuzzerInjectionPoint(40);
function f51(a52, a53, a54) {
FuzzerInjectionPoint(41);
    for (let v55 = 0; v55 < 5; v55++) {
FuzzerInjectionPoint(42);
        v55--;
FuzzerInjectionPoint(43);
        v55++;
FuzzerInjectionPoint(44);
        class C58 {

        }
FuzzerInjectionPoint(46);
        function f59() {
FuzzerInjectionPoint(47);
            const v61 = {

                get f() {
FuzzerInjectionPoint(49);
                    return f59;
FuzzerInjectionPoint(50);
                },

            };
FuzzerInjectionPoint(52);
            return f51;
FuzzerInjectionPoint(53);
        }
FuzzerInjectionPoint(54);
        class C62 {

        }
FuzzerInjectionPoint(56);
        for (let v63 = 0; v63 < 5; v63++) {
FuzzerInjectionPoint(57);
            C62["p" + v63] = v63;
FuzzerInjectionPoint(58);
        }
FuzzerInjectionPoint(59);
        Symbol.for(C58);
FuzzerInjectionPoint(60);
    }
FuzzerInjectionPoint(61);
    return a52;
FuzzerInjectionPoint(62);
}
FuzzerInjectionPoint(63);
f51(f51, f51, f51);
FuzzerInjectionPoint(64);
new Int32Array(3);
FuzzerInjectionPoint(65);
const v71 = [Int32Array];
FuzzerInjectionPoint(66);
const v74 = new Uint32Array(255);
FuzzerInjectionPoint(67);
v74.f;
FuzzerInjectionPoint(68);
class C76 {

    static {
FuzzerInjectionPoint(70);
    }

}
FuzzerInjectionPoint(72);
try { JSON.rawJSON(C76); } catch (e) {}
FuzzerInjectionPoint(73);
const v80 = [v71];
FuzzerInjectionPoint(74);
let v81;
FuzzerInjectionPoint(75);
try { v81 = v80.flat(); } catch (e) {}
FuzzerInjectionPoint(76);
v81[0];
FuzzerInjectionPoint(77);
function F83() {
FuzzerInjectionPoint(78);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(79);
}
FuzzerInjectionPoint(80);
const v85 = F83?.bind;
FuzzerInjectionPoint(81);
try { new v85(v48); } catch (e) {}
FuzzerInjectionPoint(82);
function f87(a88) {
FuzzerInjectionPoint(83);
    return arguments[0]?.constructor;
FuzzerInjectionPoint(84);
}
FuzzerInjectionPoint(85);
F83.f = F83;
FuzzerInjectionPoint(86);
function f93() {
FuzzerInjectionPoint(87);
    const v94 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(88);
    for (let v95 = 0; v95 < 5; v95++) {
FuzzerInjectionPoint(89);
        const v96 = v94[v95];
FuzzerInjectionPoint(90);
        const v97 = v96 * v96;
FuzzerInjectionPoint(91);
        -v96;
FuzzerInjectionPoint(92);
        let v99 = !v96;
FuzzerInjectionPoint(93);
        ++v99;
FuzzerInjectionPoint(94);
        let v101 = !v96;
FuzzerInjectionPoint(95);
        const t94 = [268435456,1029167494,268435456,-1,-5163,1000];
FuzzerInjectionPoint(96);
        t94.length = 3698;
FuzzerInjectionPoint(97);
        const v107 = {

            [v97](a105, a106) {
FuzzerInjectionPoint(99);
            },

        };
FuzzerInjectionPoint(101);
        const v109 = -(v101++);
FuzzerInjectionPoint(102);
        v109 + v109;
FuzzerInjectionPoint(103);
        const v111 = v109 / v109;
FuzzerInjectionPoint(104);
        v111 / v111;
FuzzerInjectionPoint(105);
        const v113 = [v96];
FuzzerInjectionPoint(106);
        let v114;
FuzzerInjectionPoint(107);
        try { v114 = v113.findLastIndex(v96); } catch (e) {}
FuzzerInjectionPoint(108);
        v114 ?? v114;
FuzzerInjectionPoint(109);
        const v116 = v94.flat();
FuzzerInjectionPoint(110);
        v116[2] = v116;
FuzzerInjectionPoint(111);
    }
FuzzerInjectionPoint(112);
}
FuzzerInjectionPoint(113);
f93.caller = f93;
FuzzerInjectionPoint(114);
f93();
FuzzerInjectionPoint(115);
%OptimizeMaglevOnNextCall(f93);
FuzzerInjectionPoint(116);
f93();