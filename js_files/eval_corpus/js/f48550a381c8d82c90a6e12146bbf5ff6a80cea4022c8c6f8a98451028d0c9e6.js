
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function F2(a4, a5) {
FuzzerInjectionPoint(5);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
new F2();
FuzzerInjectionPoint(8);
const v7 = [-455.42421195048814];
FuzzerInjectionPoint(9);
function f8(a9, a10, a11) {
FuzzerInjectionPoint(10);
    const v16 = {

        [a9](a13, a14) {
FuzzerInjectionPoint(12);
            try { this.undefined(v7); } catch (e) {}
FuzzerInjectionPoint(13);
        },

    };
FuzzerInjectionPoint(15);
    v16.undefined();
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
f8();
FuzzerInjectionPoint(18);
f8();