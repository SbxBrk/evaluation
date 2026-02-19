
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = /abc?/musg;
FuzzerInjectionPoint(2);
/ab\b\d\bcd/mvsgi;
FuzzerInjectionPoint(3);
function f4(a5, a6) {
FuzzerInjectionPoint(4);
    function F7(a9, a10, a11) {
FuzzerInjectionPoint(5);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(6);
        this.f = a9;
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    const v12 = new F7(v2);
FuzzerInjectionPoint(9);
    v12.c = v12;
FuzzerInjectionPoint(10);
    const v13 = v12.f;
FuzzerInjectionPoint(11);
    v13.b = v13;
FuzzerInjectionPoint(12);
    return f4;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
const v15 = new Uint16Array(v2, f4, -1n);
FuzzerInjectionPoint(15);
v15.buffer.transfer();
FuzzerInjectionPoint(16);
f4(Uint16Array, Uint16Array);
FuzzerInjectionPoint(17);
f4(v2);
FuzzerInjectionPoint(18);
%OptimizeMaglevOnNextCall(f4);
FuzzerInjectionPoint(19);
f4();
FuzzerInjectionPoint(20);