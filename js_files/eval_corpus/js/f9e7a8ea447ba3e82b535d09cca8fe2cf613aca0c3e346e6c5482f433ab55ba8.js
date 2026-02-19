
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-2.220446049250313e-16,3.0,2.0,-984769.681807458,-679183.3514550518,9.651937411315693,-2.2250738585072014e-308];
FuzzerInjectionPoint(2);
const v1 = [2.220446049250313e-16,-1000.0,5.911038345373992,2.7465488788161743,-1000000000000.0,5.0];
FuzzerInjectionPoint(3);
function F2(a4) {
FuzzerInjectionPoint(4);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(5);
    const v5 = this.constructor;
FuzzerInjectionPoint(6);
    try { new v5(a4); } catch (e) {}
FuzzerInjectionPoint(7);
    a4[5];
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
new F2(v0);
FuzzerInjectionPoint(10);
new F2(v1);
FuzzerInjectionPoint(11);
function f10() {
FuzzerInjectionPoint(12);
    let v12 = "n";
FuzzerInjectionPoint(13);
    const v15 = {

        [55000](a14) {
FuzzerInjectionPoint(15);
            v12 &= v12;
FuzzerInjectionPoint(16);
        },

    };
FuzzerInjectionPoint(18);
}
FuzzerInjectionPoint(19);
-9223372036854775807 >>> -9223372036854775807;
FuzzerInjectionPoint(20);
const v21 = new Set();
FuzzerInjectionPoint(21);
const v22 = v21.values();
FuzzerInjectionPoint(22);
function f23() {
FuzzerInjectionPoint(23);
}
FuzzerInjectionPoint(24);
f23.prototype = f23;
FuzzerInjectionPoint(25);
class C24 extends f23 {

}
FuzzerInjectionPoint(27);
const v25 = new C24();
FuzzerInjectionPoint(28);
try { v25.bind(); } catch (e) {}
FuzzerInjectionPoint(29);
const v29 = new Uint32Array();
FuzzerInjectionPoint(30);
try { v29.toSorted(v22); } catch (e) {}