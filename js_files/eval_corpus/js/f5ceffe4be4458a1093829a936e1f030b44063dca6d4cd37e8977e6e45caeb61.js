
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = /abc?/musg;
FuzzerInjectionPoint(2);
const v2 = /W/dsgi;
FuzzerInjectionPoint(3);
const v3 = /ab\b\d\bcd/mvsgi;
FuzzerInjectionPoint(4);
function f4(a5, a6) {
FuzzerInjectionPoint(5);
    function F7(a9, a10, a11) {
FuzzerInjectionPoint(6);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(7);
        this.f = a10.dotAll;
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    const v13 = new F7(v1, a6);
FuzzerInjectionPoint(10);
    const v14 = v13.f;
FuzzerInjectionPoint(11);
    v14.dotAll;
FuzzerInjectionPoint(12);
    v14.b = v14;
FuzzerInjectionPoint(13);
    return v1;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
Object.defineProperty(f4, "dotAll", { writable: true, enumerable: true, value: 1 });
FuzzerInjectionPoint(16);
f4(v2, v2);
FuzzerInjectionPoint(17);
f4(v1, f4);
FuzzerInjectionPoint(18);
%OptimizeMaglevOnNextCall(f4);
FuzzerInjectionPoint(19);
f4(v3, v1);
FuzzerInjectionPoint(20);