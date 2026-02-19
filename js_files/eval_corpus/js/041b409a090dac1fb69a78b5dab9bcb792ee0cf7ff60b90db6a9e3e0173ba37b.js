
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [2147483647,3846,-12679,-4,10000,-679060808,0,129];
FuzzerInjectionPoint(2);
const v1 = [-3,-37405,53520,1720898162,-2147483649,5,-18073];
FuzzerInjectionPoint(3);
let v2 = 0.006747058553866703;
FuzzerInjectionPoint(4);
({"h":v2,} = v0);
FuzzerInjectionPoint(5);
try { (-2.2250738585072014e-308).__defineGetter__(-2.2250738585072014e-308, -2.2250738585072014e-308); } catch (e) {}
FuzzerInjectionPoint(6);
new Int16Array(3984);
FuzzerInjectionPoint(7);
const v8 = [9007199254740990,2,-268435456];
FuzzerInjectionPoint(8);
function f9() {
FuzzerInjectionPoint(9);
    return v8;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
new Set();
FuzzerInjectionPoint(12);
function f12(a13, a14, a15) {
FuzzerInjectionPoint(13);
    const v27 = {

        e: v0,

        p(a17, a18, a19, a20) {
FuzzerInjectionPoint(16);
            function f21(a22) {
FuzzerInjectionPoint(17);
            }
FuzzerInjectionPoint(18);
            class C23 extends f21 {

                static 1426117605 = a17;

                static g;

                static [3984];

                static {
FuzzerInjectionPoint(23);
                    try {
FuzzerInjectionPoint(24);
                        super.p();
FuzzerInjectionPoint(25);
                    } catch(e26) {
FuzzerInjectionPoint(26);
                    }
FuzzerInjectionPoint(27);
                }

                d = a19;

            }
FuzzerInjectionPoint(30);
            return this;
FuzzerInjectionPoint(31);
        },

        g: f9,

        [a13]: Set,

        4: a14,

    };
FuzzerInjectionPoint(36);
    return v27;
FuzzerInjectionPoint(37);
}
FuzzerInjectionPoint(38);
f12(v0, v1, v1);
FuzzerInjectionPoint(39);
f12(v8, f12(v0, v1, v8), v8);
FuzzerInjectionPoint(40);
const v33 = new Set();
FuzzerInjectionPoint(41);
function f34() {
FuzzerInjectionPoint(42);
    let [v35] = v33;
FuzzerInjectionPoint(43);
    const v36 = {};
FuzzerInjectionPoint(44);
    const v37 = [f34,f34];
FuzzerInjectionPoint(45);
    const v38 = [v37,v37];
FuzzerInjectionPoint(46);
    try { v38.some(); } catch (e) {}
FuzzerInjectionPoint(47);
    v37[128] = v36;
FuzzerInjectionPoint(48);
    return f34;
FuzzerInjectionPoint(49);
}
FuzzerInjectionPoint(50);
f34();
FuzzerInjectionPoint(51);
f34();
FuzzerInjectionPoint(52);
function f47() {
FuzzerInjectionPoint(53);
    const v48 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(54);
    const v49 = {};
FuzzerInjectionPoint(55);
    v49.g = v49;
FuzzerInjectionPoint(56);
    for (let v50 = 0; v50 < 5; v50++) {
FuzzerInjectionPoint(57);
        let v51;
FuzzerInjectionPoint(58);
        try { v51 = ("-1024").trim(); } catch (e) {}
FuzzerInjectionPoint(59);
        function f52() {
FuzzerInjectionPoint(60);
            return v51;
FuzzerInjectionPoint(61);
        }
FuzzerInjectionPoint(62);
        function f53(a54, a55, a56) {
FuzzerInjectionPoint(63);
            function F57() {
FuzzerInjectionPoint(64);
                if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(65);
                this.f = 536870887;
FuzzerInjectionPoint(66);
                this.d = 536870887;
FuzzerInjectionPoint(67);
            }
FuzzerInjectionPoint(68);
            const v60 = new F57();
FuzzerInjectionPoint(69);
            for (const v61 in v60) {
FuzzerInjectionPoint(70);
                v61 in v60;
FuzzerInjectionPoint(71);
            }
FuzzerInjectionPoint(72);
            return v60;
FuzzerInjectionPoint(73);
        }
FuzzerInjectionPoint(74);
        f53();
FuzzerInjectionPoint(75);
        v48[v50];
FuzzerInjectionPoint(76);
    }
FuzzerInjectionPoint(77);
    return v48;
FuzzerInjectionPoint(78);
}
FuzzerInjectionPoint(79);
f47();
FuzzerInjectionPoint(80);
([[1073741823,4294967297,-1837239968,30512,-2009818497,-15,268435441,16853,1935601407]]).concat("string");
FuzzerInjectionPoint(81);
function F70(a72) {
FuzzerInjectionPoint(82);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(83);
}
FuzzerInjectionPoint(84);
const v76 = new Uint8ClampedArray(4096);
FuzzerInjectionPoint(85);
new Float32Array(F70, ...v76, 4096);
FuzzerInjectionPoint(86);
f47();
FuzzerInjectionPoint(87);
%OptimizeMaglevOnNextCall(f47);
FuzzerInjectionPoint(88);
f47();