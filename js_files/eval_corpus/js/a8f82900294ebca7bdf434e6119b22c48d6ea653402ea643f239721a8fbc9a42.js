
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C3 {

    #m(a5) {

        const v8 = { maxByteLength: 1073741825 };
FuzzerInjectionPoint(4);
        const v10 = new ArrayBuffer(256, v8);
FuzzerInjectionPoint(5);
        new Uint16Array(v10);
FuzzerInjectionPoint(6);
        return v8;
FuzzerInjectionPoint(7);
    }

    static #g;

}
FuzzerInjectionPoint(10);
C3.length;
FuzzerInjectionPoint(11);
C3.d = C3;
FuzzerInjectionPoint(12);
const v14 = new C3();
FuzzerInjectionPoint(13);
const v15 = v14?.constructor;
FuzzerInjectionPoint(14);
try { new v15(); } catch (e) {}
FuzzerInjectionPoint(15);
let v17;
FuzzerInjectionPoint(16);
try { v17 = new v15(); } catch (e) {}
FuzzerInjectionPoint(17);
const v18 = new C3();
FuzzerInjectionPoint(18);
const v19 = new C3();
FuzzerInjectionPoint(19);
const v20 = v19?.constructor;
FuzzerInjectionPoint(20);
let v21;
FuzzerInjectionPoint(21);
try { v21 = new v20(); } catch (e) {}
FuzzerInjectionPoint(22);
const v22 = v21?.constructor;
FuzzerInjectionPoint(23);
try { new v22(); } catch (e) {}
FuzzerInjectionPoint(24);
const t23 = "xh2k";
FuzzerInjectionPoint(25);
t23[1] = "xh2k";
FuzzerInjectionPoint(26);
const v27 = /w6/dvgi;
FuzzerInjectionPoint(27);
v27.lastIndex;
FuzzerInjectionPoint(28);
v27.sticky = v27;
FuzzerInjectionPoint(29);
/(?<=a)/mudsy;
FuzzerInjectionPoint(30);
/h[xyz]f+/musy;
FuzzerInjectionPoint(31);
try { Int16Array.of(); } catch (e) {}
FuzzerInjectionPoint(32);
const v34 = /\cj\cJ\ci\cI\ck\cK[\cZ]/mudgy;
FuzzerInjectionPoint(33);
v34.lastIndex = v34;
FuzzerInjectionPoint(34);
let v36;
FuzzerInjectionPoint(35);
try { v36 = new Float32Array(v18, "dUmZZ", "dUmZZ"); } catch (e) {}
FuzzerInjectionPoint(36);
try { v36.entries(); } catch (e) {}
FuzzerInjectionPoint(37);
try { new Array(v21); } catch (e) {}
FuzzerInjectionPoint(38);
const v40 = Array();
FuzzerInjectionPoint(39);
let v41;
FuzzerInjectionPoint(40);
try { v41 = v40.findLast(v40); } catch (e) {}
FuzzerInjectionPoint(41);
function f43() {
FuzzerInjectionPoint(42);
    let v44 = -163530867;
FuzzerInjectionPoint(43);
    v44--;
FuzzerInjectionPoint(44);
    function f46(a47) {
FuzzerInjectionPoint(45);
        a47 ?? a47;
FuzzerInjectionPoint(46);
    }
FuzzerInjectionPoint(47);
    function f49(a50, a51, a52) {

        a50 ?? a50;
FuzzerInjectionPoint(49);
        a52 ?? a52;
FuzzerInjectionPoint(50);
        const v55 = a50 ?? a50;
FuzzerInjectionPoint(51);
        v55 ?? v55;
FuzzerInjectionPoint(52);
        a52 ?? a52;
FuzzerInjectionPoint(53);
        const v59 = f46 * 23588;
FuzzerInjectionPoint(54);
        v59 ** v59;
FuzzerInjectionPoint(55);
    }
FuzzerInjectionPoint(56);
    try { f49(0.6605149937330983, v41, f49); } catch (e) {}
FuzzerInjectionPoint(57);
    const v62 = f49();
FuzzerInjectionPoint(58);
    let v63;
FuzzerInjectionPoint(59);
    try { v63 = v40(); } catch (e) {}
FuzzerInjectionPoint(60);
    v63 ?? v63;
FuzzerInjectionPoint(61);
    class C65 {

        constructor(a67, a68) {
FuzzerInjectionPoint(63);
            (this / -15) % -15;
FuzzerInjectionPoint(64);
        }

        [v17] = v62;

        [0.6605149937330983];

        31;

        209 = f46;

        static [Float32Array] = f43;

    }
FuzzerInjectionPoint(71);
    const v72 = f46();
FuzzerInjectionPoint(72);
    v72 ?? v72;
FuzzerInjectionPoint(73);
}
FuzzerInjectionPoint(74);
f43();
FuzzerInjectionPoint(75);
f43();
FuzzerInjectionPoint(76);
%OptimizeMaglevOnNextCall(f43);
FuzzerInjectionPoint(77);
const v76 = f43();
FuzzerInjectionPoint(78);
v76 ?? v76;