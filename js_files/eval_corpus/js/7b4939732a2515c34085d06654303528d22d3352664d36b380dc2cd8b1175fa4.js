
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C2 {

}
FuzzerInjectionPoint(3);
class C3 extends C2 {

}
FuzzerInjectionPoint(5);
function f4(a5, a6) {
FuzzerInjectionPoint(6);
    const v12 = {

        e: C3,

        ["a"](a8, a9, a10, a11) {
FuzzerInjectionPoint(9);
        },

    };
FuzzerInjectionPoint(11);
    v12.e;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
f4();
FuzzerInjectionPoint(14);
function f20(a21, a22) {
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
function f23() {
FuzzerInjectionPoint(17);
    return f20;
FuzzerInjectionPoint(18);
}
FuzzerInjectionPoint(19);
Float64Array.constructor = f23;
FuzzerInjectionPoint(20);
function f24(a25, a26) {
FuzzerInjectionPoint(21);
    a25[72];
FuzzerInjectionPoint(22);
    const v57 = {

        set g(a29) {
FuzzerInjectionPoint(24);
            function F30(a32, a33, a34, a35) {
FuzzerInjectionPoint(25);
                if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(26);
                a34 / a34;
FuzzerInjectionPoint(27);
                function f37() {
FuzzerInjectionPoint(28);
                }
FuzzerInjectionPoint(29);
                f37.h = f37;
FuzzerInjectionPoint(30);
                function f39(a40) {
FuzzerInjectionPoint(31);
                    for (let i43 = 0, i44 = 10;

                        (() => {
FuzzerInjectionPoint(33);
                            const v45 = i43 < i44;
FuzzerInjectionPoint(34);
                            v45 && v45;
FuzzerInjectionPoint(35);
                            return v45;
FuzzerInjectionPoint(36);
                        })();

                        (() => {
FuzzerInjectionPoint(38);
                            const v50 = i43++ >= "x2Ik";
FuzzerInjectionPoint(39);
                            v50 !== v50;
FuzzerInjectionPoint(40);
                        })()) {
FuzzerInjectionPoint(41);
                    }
FuzzerInjectionPoint(42);
                }
FuzzerInjectionPoint(43);
                f39();
FuzzerInjectionPoint(44);
            }
FuzzerInjectionPoint(45);
            const v55 = new F30(6, Uint16Array, a25, 6);
FuzzerInjectionPoint(46);
            new F30(139, v55);
FuzzerInjectionPoint(47);
        },

    };
FuzzerInjectionPoint(49);
    return v57;
FuzzerInjectionPoint(50);
}
FuzzerInjectionPoint(51);
f24(128);
FuzzerInjectionPoint(52);
function F59() {
FuzzerInjectionPoint(53);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(54);
}
FuzzerInjectionPoint(55);
const v62 = constructor();
FuzzerInjectionPoint(56);
const v63 = v62.Intl;
FuzzerInjectionPoint(57);
let v64;
FuzzerInjectionPoint(58);
try { v64 = v63.v8BreakIterator(); } catch (e) {}
FuzzerInjectionPoint(59);
v64.breakType();
FuzzerInjectionPoint(60);
const v66 = v63.PluralRules;
FuzzerInjectionPoint(61);
function F67(a69, a70, a71) {
FuzzerInjectionPoint(62);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(63);
}
FuzzerInjectionPoint(64);
const v72 = new v66(v66, v66, v62);
FuzzerInjectionPoint(65);
const v73 = v72.resolvedOptions;
FuzzerInjectionPoint(66);
try { v73(); } catch (e) {}
FuzzerInjectionPoint(67);
try { v72.selectRange(); } catch (e) {}
FuzzerInjectionPoint(68);
v63.Segmenter;