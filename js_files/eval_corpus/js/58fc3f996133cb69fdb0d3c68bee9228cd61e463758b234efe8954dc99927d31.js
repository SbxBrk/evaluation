
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C2 {

    static a;

}
FuzzerInjectionPoint(4);
const v4 = 128 & 128;
FuzzerInjectionPoint(5);
const v8 = new BigInt64Array(4);
FuzzerInjectionPoint(6);
let v9;
FuzzerInjectionPoint(7);
try { v9 = v8.slice(128, Float64Array); } catch (e) {}
FuzzerInjectionPoint(8);
const v10 = [-5.0,1.258608627440243e+308,1000.0,-633.7865656586104,0.8736029730996737,-1.5682883909614458e+308,0.19349254048427067,-4.0];
FuzzerInjectionPoint(9);
v10 ?? v10;
FuzzerInjectionPoint(10);
const v12 = [952465.3911457958,1e-15,0.6814294952479815,-2.0,-939.7627223374459,1.0153169574399944e+308,-981.8504500169121,-4.017155264412988];
FuzzerInjectionPoint(11);
v12[442140007] = v12;
FuzzerInjectionPoint(12);
const v13 = [1e-15,-2.195065659035464,-841.4980461158923,1000.0,-0.6058284563805785,-2.0,-1000000000000.0,-9.390139329126033,1e-15];
FuzzerInjectionPoint(13);
v13[7] = v13;
FuzzerInjectionPoint(14);
0.876497329080581 - 0.876497329080581;
FuzzerInjectionPoint(15);
-1.6960429857373498e+308 != -1.6960429857373498e+308;
FuzzerInjectionPoint(16);
function f19() {
FuzzerInjectionPoint(17);
    const v20 = [536870912,4];
FuzzerInjectionPoint(18);
    v20.keys();
FuzzerInjectionPoint(19);
    for (let [i27, i28] = (() => {
FuzzerInjectionPoint(20);
            0 >>> 4;
FuzzerInjectionPoint(21);
            0 !== 0;
FuzzerInjectionPoint(22);
            10 ^ 10;
FuzzerInjectionPoint(23);
            return [0, 10];
FuzzerInjectionPoint(24);
        })();

        (() => {
FuzzerInjectionPoint(26);
            i28 + v4;
FuzzerInjectionPoint(27);
            i28 + i28;
FuzzerInjectionPoint(28);
            const v31 = i27 + i27;
FuzzerInjectionPoint(29);
            v31 || v31;
FuzzerInjectionPoint(30);
            i27 && i27;
FuzzerInjectionPoint(31);
            return i27;
FuzzerInjectionPoint(32);
        })();

        ) {
FuzzerInjectionPoint(34);
    }
FuzzerInjectionPoint(35);
    const v38 = v20[7];
FuzzerInjectionPoint(36);
    const v39 = v38 ?? v38;
FuzzerInjectionPoint(37);
    v39 ?? v39;
FuzzerInjectionPoint(38);
    const v42 = v39 ** (v38 - v38);
FuzzerInjectionPoint(39);
    v42 / -1771486321;
FuzzerInjectionPoint(40);
    v42 + v42;
FuzzerInjectionPoint(41);
    function f45() {
FuzzerInjectionPoint(42);
    }
FuzzerInjectionPoint(43);
    const v47 = [162419025,-5978,-4294967296];
FuzzerInjectionPoint(44);
    [57916,-7591];
FuzzerInjectionPoint(45);
    const v49 = [-6,536870889];
FuzzerInjectionPoint(46);
    try { v49.concat(null); } catch (e) {}
FuzzerInjectionPoint(47);
    class C52 {

        static #p(a54, a55, a56) {
FuzzerInjectionPoint(49);
        }

        #n(a58, a59, a60, a61) {
FuzzerInjectionPoint(51);
            const t50 = "A";
FuzzerInjectionPoint(52);
            t50(v47);
FuzzerInjectionPoint(53);
            f45();
FuzzerInjectionPoint(54);
            return C52;
FuzzerInjectionPoint(55);
        }

    }
FuzzerInjectionPoint(57);
    try { C52.apply(null, C52); } catch (e) {}
FuzzerInjectionPoint(58);
    new C52();
FuzzerInjectionPoint(59);
    const v66 = C2?.__defineSetter__;
FuzzerInjectionPoint(60);
    try { v66(C52, C52); } catch (e) {}
FuzzerInjectionPoint(61);
    const v68 = new C52();
FuzzerInjectionPoint(62);
    const v69 = v68?.constructor;
FuzzerInjectionPoint(63);
    let v70;
FuzzerInjectionPoint(64);
    try { v70 = new v69(); } catch (e) {}
FuzzerInjectionPoint(65);
    new C52();
FuzzerInjectionPoint(66);
    const v72 = [-865879.4747004735];
FuzzerInjectionPoint(67);
    try { v9.flat(); } catch (e) {}
FuzzerInjectionPoint(68);
    new Uint32Array();
FuzzerInjectionPoint(69);
    function f76() {
FuzzerInjectionPoint(70);
        const v78 = ([4,-61572,9,1957989437,1073741824,128,-2]).at();
FuzzerInjectionPoint(71);
        v78 >= v78;
FuzzerInjectionPoint(72);
        for (let v80 = 0; v80 < 5; v80++) {
FuzzerInjectionPoint(73);
            v80 - v80;
FuzzerInjectionPoint(74);
            let v82 = v70[v80];
FuzzerInjectionPoint(75);
            v82++;
FuzzerInjectionPoint(76);
            [];
FuzzerInjectionPoint(77);
        }
FuzzerInjectionPoint(78);
        const v87 = {

            ...v72,

            set b(a86) {
FuzzerInjectionPoint(81);
            },

        };
FuzzerInjectionPoint(83);
        v87[0] = v87;
FuzzerInjectionPoint(84);
    }
FuzzerInjectionPoint(85);
    f76();
FuzzerInjectionPoint(86);
    f76();
FuzzerInjectionPoint(87);
    %OptimizeMaglevOnNextCall(f76);
FuzzerInjectionPoint(88);
    const v90 = f76();
FuzzerInjectionPoint(89);
    v90 ?? v90;
FuzzerInjectionPoint(90);
    return f19;
FuzzerInjectionPoint(91);
}
FuzzerInjectionPoint(92);
f19();
FuzzerInjectionPoint(93);
const v93 = f19();
FuzzerInjectionPoint(94);
%OptimizeMaglevOnNextCall(f19);
FuzzerInjectionPoint(95);
v93();