
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    function f2(a3) {
FuzzerInjectionPoint(4);
        return f2;
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
const v4 = new F0();
FuzzerInjectionPoint(8);
const v5 = new F0();
FuzzerInjectionPoint(9);
const v6 = new F0();
FuzzerInjectionPoint(10);
let v7;
FuzzerInjectionPoint(11);
try { v7 = v4(v6, v5, v5); } catch (e) {}
FuzzerInjectionPoint(12);
Math.tan(v7);
FuzzerInjectionPoint(13);
13 ^ (v4 / v7);
FuzzerInjectionPoint(14);
!v6;
FuzzerInjectionPoint(15);
function f14() {
FuzzerInjectionPoint(16);
    return v5;
FuzzerInjectionPoint(17);
}
FuzzerInjectionPoint(18);
let v17;
FuzzerInjectionPoint(19);
try { v17 = Array.apply(Array, 3878); } catch (e) {}
FuzzerInjectionPoint(20);
[255,8,-4,1,1318086974];
FuzzerInjectionPoint(21);
const v21 = {

    valueOf() {
FuzzerInjectionPoint(23);
        const t0 = "dNd";
FuzzerInjectionPoint(24);
        t0[2699094064] -= v17;
FuzzerInjectionPoint(25);
        return F0;
FuzzerInjectionPoint(26);
    },

};
FuzzerInjectionPoint(28);
class C22 {

    m(a24, a25) {
FuzzerInjectionPoint(30);
    }

}