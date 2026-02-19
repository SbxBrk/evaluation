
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
    return Math.clz32(v1);
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
class C7 {

    constructor(a9, a10) {
FuzzerInjectionPoint(10);
        %OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(11);
        f3();
FuzzerInjectionPoint(12);
    }

}
FuzzerInjectionPoint(14);
new C7();
FuzzerInjectionPoint(15);
new C7(Math, C7);