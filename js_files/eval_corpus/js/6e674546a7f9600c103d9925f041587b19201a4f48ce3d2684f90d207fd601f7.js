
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
    return Math.clz32(v1);
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
class C5 {

    constructor(a7, a8) {
FuzzerInjectionPoint(9);
        %OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(10);
        f3();
FuzzerInjectionPoint(11);
    }

}
FuzzerInjectionPoint(13);
new C5(f3, v0);
FuzzerInjectionPoint(14);
new C5(v0, v0);