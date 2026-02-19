
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    let v1 = -4294967295;
FuzzerInjectionPoint(3);
    ~(v1--);
FuzzerInjectionPoint(4);
    Int16Array.name = Int16Array;
FuzzerInjectionPoint(5);
    Uint8ClampedArray.BYTES_PER_ELEMENT = Uint8ClampedArray;
FuzzerInjectionPoint(6);
    function f6(a7) {
FuzzerInjectionPoint(7);
        return f6;
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    function f8(a9, a10, a11) {
FuzzerInjectionPoint(10);
        f6 * 23588;
FuzzerInjectionPoint(11);
        return a10;
FuzzerInjectionPoint(12);
    }
FuzzerInjectionPoint(13);
    return f0;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
f0();
FuzzerInjectionPoint(16);
f0();
FuzzerInjectionPoint(17);
const v17 = 9007199254740992n * 9007199254740992n;
FuzzerInjectionPoint(18);
v17 * v17;
FuzzerInjectionPoint(19);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(20);
f0();
FuzzerInjectionPoint(21);