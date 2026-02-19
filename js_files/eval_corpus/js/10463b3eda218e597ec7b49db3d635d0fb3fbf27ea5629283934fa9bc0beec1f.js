
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C2 {

    g = "symbol";

    ["symbol"];

}
FuzzerInjectionPoint(5);
function F3(a5, a6, a7) {
FuzzerInjectionPoint(6);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(7);
    this.h = C2;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
[-4294967296,-4294967295,1073741824,1903053285,7,7,19010];
FuzzerInjectionPoint(10);
try { JSON.parse(); } catch (e) {}
FuzzerInjectionPoint(11);
const v18 = {

    [Number](a16, a17) {
FuzzerInjectionPoint(13);
    },

};
FuzzerInjectionPoint(15);
function f19() {
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
new F3();
FuzzerInjectionPoint(18);
const v22 = {};
FuzzerInjectionPoint(19);
function F23(a25, a26, a27) {
FuzzerInjectionPoint(20);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(21);
}
FuzzerInjectionPoint(22);
function f28() {
FuzzerInjectionPoint(23);
    const v29 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(24);
    v29[1] = v29;
FuzzerInjectionPoint(25);
    function f31() {
FuzzerInjectionPoint(26);
        const v32 = [11,-46062,11,8402];
FuzzerInjectionPoint(27);
        for (let v33 = 0; v33 < 5; v33++) {
FuzzerInjectionPoint(28);
            v32[v33];
FuzzerInjectionPoint(29);
            v32[128] -= v32;
FuzzerInjectionPoint(30);
        }
FuzzerInjectionPoint(31);
    }
FuzzerInjectionPoint(32);
    f31();
FuzzerInjectionPoint(33);
    %OptimizeMaglevOnNextCall(f31);
FuzzerInjectionPoint(34);
}
FuzzerInjectionPoint(35);
f28();
FuzzerInjectionPoint(36);
f28();
FuzzerInjectionPoint(37);
%OptimizeMaglevOnNextCall(f28);
FuzzerInjectionPoint(38);
f28();