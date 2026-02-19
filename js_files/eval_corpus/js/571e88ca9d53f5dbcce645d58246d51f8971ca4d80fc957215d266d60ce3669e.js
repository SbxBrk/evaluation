
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = /abc?/musg;
FuzzerInjectionPoint(2);
const v1 = /W/dsgi;
FuzzerInjectionPoint(3);
function f2(a3, a4) {
FuzzerInjectionPoint(4);
    const v5 = a3.flags;
FuzzerInjectionPoint(5);
    v5.lastIndexOf(a3, f2, v1, v1, v5);
FuzzerInjectionPoint(6);
    function F7(a9, a10, a11) {
FuzzerInjectionPoint(7);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(8);
        v5.dotAll;
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    return f2;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
f2(v1);
FuzzerInjectionPoint(13);
f2(v0.__proto__);
FuzzerInjectionPoint(14);
%OptimizeMaglevOnNextCall(f2);
FuzzerInjectionPoint(15);
f2(v1);
FuzzerInjectionPoint(16);