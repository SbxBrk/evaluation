
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C3 {

}
FuzzerInjectionPoint(3);
C3.length;
FuzzerInjectionPoint(4);
C3.d = C3;
FuzzerInjectionPoint(5);
const v5 = C3?.constructor;
FuzzerInjectionPoint(6);
try { new v5(); } catch (e) {}
FuzzerInjectionPoint(7);
let v7;
FuzzerInjectionPoint(8);
try { v7 = new v5(); } catch (e) {}
FuzzerInjectionPoint(9);
const v8 = new C3();
FuzzerInjectionPoint(10);
const v9 = new C3();
FuzzerInjectionPoint(11);
const v10 = v9?.constructor;
FuzzerInjectionPoint(12);
let v11;
FuzzerInjectionPoint(13);
try { v11 = new v10(); } catch (e) {}
FuzzerInjectionPoint(14);
v11?.constructor;
FuzzerInjectionPoint(15);
const v16 = /w6/dvgi;
FuzzerInjectionPoint(16);
v16.lastIndex;
FuzzerInjectionPoint(17);
v16.sticky = v16;
FuzzerInjectionPoint(18);
/(?<=a)/mudsy;
FuzzerInjectionPoint(19);
/h[xyz]f+/musy;
FuzzerInjectionPoint(20);
try { Int16Array.of(); } catch (e) {}
FuzzerInjectionPoint(21);
const v23 = /\cj\cJ\ci\cI\ck\cK[\cZ]/mudgy;
FuzzerInjectionPoint(22);
v23.lastIndex = v23;
FuzzerInjectionPoint(23);
let v25;
FuzzerInjectionPoint(24);
try { v25 = new Float32Array(v8, "dUmZZ", "dUmZZ"); } catch (e) {}
FuzzerInjectionPoint(25);
try { v25.entries(); } catch (e) {}
FuzzerInjectionPoint(26);
try { new Array(v11); } catch (e) {}
FuzzerInjectionPoint(27);
const v29 = Array();
FuzzerInjectionPoint(28);
let v30;
FuzzerInjectionPoint(29);
try { v30 = v29.findLast(v29); } catch (e) {}
FuzzerInjectionPoint(30);
function f32() {
FuzzerInjectionPoint(31);
    function f34(a35) {
FuzzerInjectionPoint(32);
        a35 ?? a35;
FuzzerInjectionPoint(33);
    }
FuzzerInjectionPoint(34);
    function f37(a38, a39, a40) {
FuzzerInjectionPoint(35);
        a38 ?? a38;
FuzzerInjectionPoint(36);
        a40 ?? a40;
FuzzerInjectionPoint(37);
        const v43 = a38 ?? a38;
FuzzerInjectionPoint(38);
        v43 ?? v43;
FuzzerInjectionPoint(39);
        a40 ?? a40;
FuzzerInjectionPoint(40);
        const v47 = f34 * 23588;
FuzzerInjectionPoint(41);
        v47 ** v47;
FuzzerInjectionPoint(42);
    }
FuzzerInjectionPoint(43);
    try { f37(0.6605149937330983, v30, f37); } catch (e) {}
FuzzerInjectionPoint(44);
    const v50 = f37();
FuzzerInjectionPoint(45);
    let v51;
FuzzerInjectionPoint(46);
    try { v51 = v29(); } catch (e) {}
FuzzerInjectionPoint(47);
    v51 ?? v51;
FuzzerInjectionPoint(48);
    class C53 {

        constructor(a55, a56) {
FuzzerInjectionPoint(50);
            (this / -15) % -15;
FuzzerInjectionPoint(51);
        }

        [v7] = v50;

        [0.6605149937330983];

        31;

        209 = f34;

        static [Float32Array] = f32;

    }
FuzzerInjectionPoint(58);
    const v60 = f34();
FuzzerInjectionPoint(59);
    v60 ?? v60;
FuzzerInjectionPoint(60);
}
FuzzerInjectionPoint(61);
f32();
FuzzerInjectionPoint(62);
f32();
FuzzerInjectionPoint(63);
%OptimizeMaglevOnNextCall(f32);
FuzzerInjectionPoint(64);
const v64 = f32();
FuzzerInjectionPoint(65);
v64 ?? v64;
FuzzerInjectionPoint(66);
function f69(a70, a71, a72, a73) {
FuzzerInjectionPoint(67);
    const v76 = {

        h: "string",

        [a70]: "string",

        set d(a75) {
FuzzerInjectionPoint(71);
        },

    };
FuzzerInjectionPoint(73);
    return v76;
FuzzerInjectionPoint(74);
}
FuzzerInjectionPoint(75);
f69(268435440);
FuzzerInjectionPoint(76);
const v78 = f69();
FuzzerInjectionPoint(77);
[-2.220446049250313e-16];
FuzzerInjectionPoint(78);
const v82 = {};
FuzzerInjectionPoint(79);
v82.f = v78;
FuzzerInjectionPoint(80);
v82.b = -1353212514n;
FuzzerInjectionPoint(81);
const t80 = {};
FuzzerInjectionPoint(82);
t80.f = v78;