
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
    const v4 = Math.clz32(v1);
FuzzerInjectionPoint(6);
    function F5() {
FuzzerInjectionPoint(7);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    class C7 extends F5 {

    }
FuzzerInjectionPoint(11);
    return v4;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
class C8 {

    constructor(a10, a11) {
FuzzerInjectionPoint(15);
        %OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(16);
        f3();
FuzzerInjectionPoint(17);
    }

}
FuzzerInjectionPoint(19);
new C8(v1, v0);
FuzzerInjectionPoint(20);
new C8();