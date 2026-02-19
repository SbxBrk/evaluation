
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function f4() {
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
class C5 extends f4 {

    p() {
FuzzerInjectionPoint(8);
        function f7(a8, a9) {
FuzzerInjectionPoint(9);
            let v10 = -65537;
FuzzerInjectionPoint(10);
            while (v10 < 4) {
FuzzerInjectionPoint(11);
                function f13() {
FuzzerInjectionPoint(12);
                    return f13;
FuzzerInjectionPoint(13);
                }
FuzzerInjectionPoint(14);
                const v14 = f13();
FuzzerInjectionPoint(15);
                function f15(a16, a17) {
FuzzerInjectionPoint(16);
                    %OptimizeFunctionOnNextCall(v14);
FuzzerInjectionPoint(17);
                }
FuzzerInjectionPoint(18);
                v10++;
FuzzerInjectionPoint(19);
            }
FuzzerInjectionPoint(20);
            a9.toReversed();
FuzzerInjectionPoint(21);
            Float32Array();
FuzzerInjectionPoint(22);
            [-21603.41681207728,0.0,1.0,-4.0,-3.1704553645229616,-2.220446049250313e-16,8.539133097682312e+307,-460.6081428209417];
FuzzerInjectionPoint(23);
            return a9;
FuzzerInjectionPoint(24);
        }
FuzzerInjectionPoint(25);
        f7(f4, f7);

    }

}
FuzzerInjectionPoint(28);
const v25 = new C5(F0);
FuzzerInjectionPoint(29);
const v29 = new Date();

v29["setTime"](-1201652531);
FuzzerInjectionPoint(31);
v25.c = Uint8Array;
FuzzerInjectionPoint(32);
Math.cos(-8.667501055480269);
FuzzerInjectionPoint(33);
function f36(a37, a38, a39) {
FuzzerInjectionPoint(34);
    return f36;
FuzzerInjectionPoint(35);
}
FuzzerInjectionPoint(36);
([-4.783644909727003,f36])[1];

("dotAll")[4];

Math.clz32([-Infinity]);

const t35 = "dotAll";
FuzzerInjectionPoint(40);
t35.__proto__ = C5;
FuzzerInjectionPoint(41);
try { v25.p(); } catch (e) {}