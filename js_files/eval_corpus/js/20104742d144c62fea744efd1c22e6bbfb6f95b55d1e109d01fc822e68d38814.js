
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = /W/dsgi;
FuzzerInjectionPoint(2);
const v2 = /ab\b\d\bcd/mvsgi;
FuzzerInjectionPoint(3);
function f3(a4, a5) {
FuzzerInjectionPoint(4);
    a4.flags.charCodeAt(v1);
FuzzerInjectionPoint(5);
    function F8(a10, a11, a12) {
FuzzerInjectionPoint(6);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(7);
        const v13 = a10.constructor;
FuzzerInjectionPoint(8);
        try { v13(a4, a4); } catch (e) {}
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    const v15 = new F8(v1);
FuzzerInjectionPoint(11);
    const t10 = v15.constructor;
FuzzerInjectionPoint(12);
    const v17 = new t10(-1856185337);
FuzzerInjectionPoint(13);
    const t12 = v17.constructor;
FuzzerInjectionPoint(14);
    new t12(f3);
FuzzerInjectionPoint(15);
    return a5;
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
try { f3.call(); } catch (e) {}
FuzzerInjectionPoint(18);
f3(v1);
FuzzerInjectionPoint(19);
%OptimizeMaglevOnNextCall(f3);
FuzzerInjectionPoint(20);
f3(v2);
FuzzerInjectionPoint(21);