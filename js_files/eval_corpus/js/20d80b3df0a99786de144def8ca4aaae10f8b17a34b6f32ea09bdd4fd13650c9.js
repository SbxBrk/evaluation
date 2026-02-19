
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
    const v6 = Math.clz32(v1);
FuzzerInjectionPoint(7);
    class C7 {

    }
FuzzerInjectionPoint(9);
    return v6;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
class C8 {

    constructor(a10, a11) {
FuzzerInjectionPoint(13);
        %OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(14);
        f3();
FuzzerInjectionPoint(15);
    }

}
FuzzerInjectionPoint(17);
new C8();
FuzzerInjectionPoint(18);
new C8();