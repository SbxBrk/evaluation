
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    try {
FuzzerInjectionPoint(3);
        function f3() {
FuzzerInjectionPoint(4);
            return f3;
FuzzerInjectionPoint(5);
        }
FuzzerInjectionPoint(6);
    } catch(e4) {
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    function F5(a7) {
FuzzerInjectionPoint(9);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
    Uint8ClampedArray <= Float64Array;
FuzzerInjectionPoint(12);
    "copyWithin" - -25511625;
FuzzerInjectionPoint(13);
    const v14 = new Uint8ClampedArray(4096);
FuzzerInjectionPoint(14);
    new Float32Array(F5, ...v14, 4096);
FuzzerInjectionPoint(15);
    const v16 = [11,-46062,11,8402];
FuzzerInjectionPoint(16);
    for (let v17 = 0; v17 < 5; v17++) {
FuzzerInjectionPoint(17);
        v16[v17];
FuzzerInjectionPoint(18);
    }
FuzzerInjectionPoint(19);
    function f20(a21) {
FuzzerInjectionPoint(20);
        return f1;
FuzzerInjectionPoint(21);
    }
FuzzerInjectionPoint(22);
    f20(-4294967295);
FuzzerInjectionPoint(23);
}
FuzzerInjectionPoint(24);
f1();
FuzzerInjectionPoint(25);
f1();
FuzzerInjectionPoint(26);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(27);
f1();
FuzzerInjectionPoint(28);