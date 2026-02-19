
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Uint8Array(ArrayBuffer, Uint8Array, ArrayBuffer);
FuzzerInjectionPoint(2);
function f3(a4) {
FuzzerInjectionPoint(3);
    for (let [i9, i10] = (() => {
FuzzerInjectionPoint(4);
            for (let v5 = 0; v5 < 5; v5++) {
FuzzerInjectionPoint(5);
                let v6;
FuzzerInjectionPoint(6);
                try { v6 = ArrayBuffer.isView(v2); } catch (e) {}
FuzzerInjectionPoint(7);
                const v7 = { value: v6 };
FuzzerInjectionPoint(8);
            }
FuzzerInjectionPoint(9);
            return [10, 10];
FuzzerInjectionPoint(10);
        })();

        i10;

        i10--) {
FuzzerInjectionPoint(13);
    }
FuzzerInjectionPoint(14);
    return a4;
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
const t15 = f3(f3);
FuzzerInjectionPoint(17);
t15();
FuzzerInjectionPoint(18);
%OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(19);
f3();