
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [1073741825,-3,9007199254740992,4294967296,64,62516,-65537];
FuzzerInjectionPoint(2);
let v1;
FuzzerInjectionPoint(3);
try { v1 = v0.keys(); } catch (e) {}
FuzzerInjectionPoint(4);
function f3() {
FuzzerInjectionPoint(5);
    const v5 = { 129: undefined };
FuzzerInjectionPoint(6);
    let v6 = -51685;
FuzzerInjectionPoint(7);
    function f7(a8, a9) {
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    function f10(a11, a12, a13) {
FuzzerInjectionPoint(10);
        const v15 = ([-1000000000000.0,-367.81301734010196,-476.74454452527516,-2.6076772957175923e+306,1.7976931348623157e+308,0.11176331082589741,Infinity,1000000.0]).reduceRight(f7);
FuzzerInjectionPoint(11);
        v6 /= v15 / v15;
FuzzerInjectionPoint(12);
        return a12;
FuzzerInjectionPoint(13);
    }
FuzzerInjectionPoint(14);
    f10(f10, f10, f7);
FuzzerInjectionPoint(15);
    const v18 = f10();
FuzzerInjectionPoint(16);
    %OptimizeFunctionOnNextCall(f10);
FuzzerInjectionPoint(17);
    f10(v18, v6);
FuzzerInjectionPoint(18);
    return Math.clz32(v1);
FuzzerInjectionPoint(19);
}
FuzzerInjectionPoint(20);
class C21 {

    constructor(a23, a24) {
FuzzerInjectionPoint(22);
        %OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(23);
        f3();
FuzzerInjectionPoint(24);
    }

}
FuzzerInjectionPoint(26);
const v26 = new C21();
FuzzerInjectionPoint(27);
new C21(v26, f3);