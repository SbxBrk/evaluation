
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = [64n];
FuzzerInjectionPoint(2);
const v3 = { __proto__: v2 };
FuzzerInjectionPoint(3);
const v4 = [1073741824n];
FuzzerInjectionPoint(4);
function f5() {
FuzzerInjectionPoint(5);
    const v6 = v2.__proto__;
FuzzerInjectionPoint(6);
    function F7(a9, a10, a11, a12) {
FuzzerInjectionPoint(7);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(8);
        a10[1];
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    new F7(v2, v2);
FuzzerInjectionPoint(11);
    new F7(v2, v6);
FuzzerInjectionPoint(12);
    new F7(v2, v4);
FuzzerInjectionPoint(13);
    return v3;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
f5();
FuzzerInjectionPoint(16);
f5();
FuzzerInjectionPoint(17);
%OptimizeFunctionOnNextCall(f5);
FuzzerInjectionPoint(18);
f5();
FuzzerInjectionPoint(19);