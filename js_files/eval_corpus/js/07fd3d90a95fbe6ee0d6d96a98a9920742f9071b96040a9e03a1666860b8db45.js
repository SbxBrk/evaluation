
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
new WeakMap();
FuzzerInjectionPoint(2);
function f4() {
FuzzerInjectionPoint(3);
    const v5 = {};
FuzzerInjectionPoint(4);
    function f6() {
FuzzerInjectionPoint(5);
        const v7 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(6);
        for (let v8 = 0; v8 < 5; v8++) {
FuzzerInjectionPoint(7);
            v7[v8];
FuzzerInjectionPoint(8);
        }
FuzzerInjectionPoint(9);
        try { new Symbol(); } catch (e) {}
FuzzerInjectionPoint(10);
        1 >= 1;
FuzzerInjectionPoint(11);
        const v14 = new Uint8ClampedArray(1);
FuzzerInjectionPoint(12);
        function f15(a16, a17) {
FuzzerInjectionPoint(13);
        }
FuzzerInjectionPoint(14);
        for (const v18 in f15) {
FuzzerInjectionPoint(15);
        }
FuzzerInjectionPoint(16);
        v14[0] = v14;
FuzzerInjectionPoint(17);
    }
FuzzerInjectionPoint(18);
    f6();
FuzzerInjectionPoint(19);
    f6();
FuzzerInjectionPoint(20);
    %OptimizeMaglevOnNextCall(f6);
FuzzerInjectionPoint(21);
    f6();
FuzzerInjectionPoint(22);
}
FuzzerInjectionPoint(23);
f4();
FuzzerInjectionPoint(24);
f4();
FuzzerInjectionPoint(25);