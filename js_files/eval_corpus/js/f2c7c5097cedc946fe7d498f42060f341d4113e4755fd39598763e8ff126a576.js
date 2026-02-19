
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    function f2(a3, a4) {
FuzzerInjectionPoint(3);
        class C7 {

            [135.54224513105692] = -2147483647;

        }
FuzzerInjectionPoint(6);
        function f8() {
FuzzerInjectionPoint(7);
            const v9 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(8);
            v9[f8];
FuzzerInjectionPoint(9);
            return v9;
FuzzerInjectionPoint(10);
        }
FuzzerInjectionPoint(11);
        function f11(a12, a13) {
FuzzerInjectionPoint(12);
            return gc(a3);
FuzzerInjectionPoint(13);
        }
FuzzerInjectionPoint(14);
        Object.defineProperty(f8, Symbol.toPrimitive, { enumerable: true, value: f11 });
FuzzerInjectionPoint(15);
        f8();
FuzzerInjectionPoint(16);
    }
FuzzerInjectionPoint(17);
    const v20 = new Promise(f2);
FuzzerInjectionPoint(18);
    return v20;
FuzzerInjectionPoint(19);
}
FuzzerInjectionPoint(20);
const v21 = f0(f0);
FuzzerInjectionPoint(21);
f0(f0);
FuzzerInjectionPoint(22);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(23);
f0(v21);