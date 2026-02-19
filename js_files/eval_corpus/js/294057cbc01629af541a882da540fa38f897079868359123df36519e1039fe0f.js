
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
!false;
FuzzerInjectionPoint(2);
([-1.0,-2.2250738585072014e-308,2.2250738585072014e-308,1e-15,-2.2250738585072014e-308,0.4782094134938567,4.0])[5];
FuzzerInjectionPoint(3);
class C4 {

    static n(a6, a7) {
FuzzerInjectionPoint(5);
    }

}
FuzzerInjectionPoint(7);
try {
FuzzerInjectionPoint(8);
const t0 = 1000;
FuzzerInjectionPoint(9);
t0(1000, C4, -2147483648, 1000, -9223372036854775807);
FuzzerInjectionPoint(10);
} catch (e) {}
FuzzerInjectionPoint(11);
class C13 {

    [536870889] = 536870889;

}
FuzzerInjectionPoint(14);
function F14(a16, a17) {
FuzzerInjectionPoint(15);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
const v18 = F14?.bind;
FuzzerInjectionPoint(18);
C13.g = v18;
FuzzerInjectionPoint(19);
for (let i21 = 0, i22 = 10;

    i21;

    (() => {
FuzzerInjectionPoint(22);
        class C25 {

        }
FuzzerInjectionPoint(24);
    })()) {
FuzzerInjectionPoint(25);
}
FuzzerInjectionPoint(26);
let v28;
FuzzerInjectionPoint(27);
try { v28 = v18(); } catch (e) {}
FuzzerInjectionPoint(28);
class C32 extends Date().constructor {

}
FuzzerInjectionPoint(30);
class C33 {

    constructor(a35, a36) {
FuzzerInjectionPoint(32);
        try {
FuzzerInjectionPoint(33);
            super.p();
FuzzerInjectionPoint(34);
        } catch(e38) {
FuzzerInjectionPoint(35);
            e38.stack.localeCompare();
FuzzerInjectionPoint(36);
        }
FuzzerInjectionPoint(37);
    }

}
FuzzerInjectionPoint(39);
new C33(v28, C32);