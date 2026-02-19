
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [268435456,33944,3,268435456,-536870912,-1738388153,-54265];
FuzzerInjectionPoint(2);
const v1 = [12,8,-14,9007199254740990,255,536870912];
FuzzerInjectionPoint(3);
class C2 {

}
FuzzerInjectionPoint(5);
const v3 = [7472,-9007199254740991,1073741823,-24552234,4096,-3,0,1890944909,-1073741824];
FuzzerInjectionPoint(6);
const v10 = {

    d: v1,

    [v0](a6, a7, a8, a9) {
FuzzerInjectionPoint(9);
    },

    [C2]: undefined,

    g: v3,

};
FuzzerInjectionPoint(13);
const v11 = [NaN,-4.0];
FuzzerInjectionPoint(14);
function* f12(a13, a14, a15) {
FuzzerInjectionPoint(15);
    const v17 = {};
FuzzerInjectionPoint(16);
    Math.b = v17;
FuzzerInjectionPoint(17);
    v17.d = v11;
FuzzerInjectionPoint(18);
    return undefined;
FuzzerInjectionPoint(19);
}
FuzzerInjectionPoint(20);
const v18 = f12(undefined, v3, C2);
FuzzerInjectionPoint(21);
v18.toArray(v11, v18, v1, v18);
FuzzerInjectionPoint(22);
%OptimizeMaglevOnNextCall(f12);
FuzzerInjectionPoint(23);
f12(v1, f12, v10);