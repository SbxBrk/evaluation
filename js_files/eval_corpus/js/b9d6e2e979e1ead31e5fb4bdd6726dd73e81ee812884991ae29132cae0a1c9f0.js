
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    function F1(a3) {
FuzzerInjectionPoint(3);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
    const v7 = new Uint8ClampedArray(4096, 4096);
FuzzerInjectionPoint(6);
    new Float32Array(F1, ...v7, 4096);
FuzzerInjectionPoint(7);
    for (let [i12, i13] = (() => {
FuzzerInjectionPoint(8);
            0 != 0;
FuzzerInjectionPoint(9);
            return [0, 10];
FuzzerInjectionPoint(10);
        })();

        (() => {
FuzzerInjectionPoint(12);
            let v14 = i13 % i13;
FuzzerInjectionPoint(13);
            v14--;
FuzzerInjectionPoint(14);
            return i12;
FuzzerInjectionPoint(15);
        })();

        ) {
FuzzerInjectionPoint(17);
    }
FuzzerInjectionPoint(18);
    return f0;
FuzzerInjectionPoint(19);
}
FuzzerInjectionPoint(20);
f0();
FuzzerInjectionPoint(21);
f0();
FuzzerInjectionPoint(22);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(23);
f0();