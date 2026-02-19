
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v1 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(3);
    for (let v2 = 0; v2 < 5; v2++) {
FuzzerInjectionPoint(4);
        function f4() {
FuzzerInjectionPoint(5);
            const v7 = new Float32Array(129);
FuzzerInjectionPoint(6);
            const v8 = v7[58];
FuzzerInjectionPoint(7);
            const v10 = new Uint16Array();
FuzzerInjectionPoint(8);
            v10.valueOf = v8;
FuzzerInjectionPoint(9);
            v7[8] = Uint32Array;
FuzzerInjectionPoint(10);
        }
FuzzerInjectionPoint(11);
        f4();
FuzzerInjectionPoint(12);
        f4();
FuzzerInjectionPoint(13);
        v1[v2];
FuzzerInjectionPoint(14);
    }
FuzzerInjectionPoint(15);
    function f14(a15, a16) {
FuzzerInjectionPoint(16);
    }
FuzzerInjectionPoint(17);
    for (const v17 in f14) {
FuzzerInjectionPoint(18);
    }
FuzzerInjectionPoint(19);
}
FuzzerInjectionPoint(20);
f0();
FuzzerInjectionPoint(21);
f0();
FuzzerInjectionPoint(22);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(23);
f0();
FuzzerInjectionPoint(24);