
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = 8;
FuzzerInjectionPoint(2);
const v1 = v0--;
FuzzerInjectionPoint(3);
function f2(a3, a4, a5) {
FuzzerInjectionPoint(4);
    function f6() {
FuzzerInjectionPoint(5);
        const v8 = { [-663532.7850352083]: f6 };
FuzzerInjectionPoint(6);
        const v12 = {

            h: v0,

            get a() {
FuzzerInjectionPoint(9);
                Proxy(v8);
FuzzerInjectionPoint(10);
                return f6;
FuzzerInjectionPoint(11);
            },

        };
FuzzerInjectionPoint(13);
        return v0;
FuzzerInjectionPoint(14);
    }
FuzzerInjectionPoint(15);
    f6();
FuzzerInjectionPoint(16);
    const v18 = new SharedArrayBuffer(491, { maxByteLength: 3721665499 });
FuzzerInjectionPoint(17);
    const v20 = new Uint8ClampedArray(v18);
FuzzerInjectionPoint(18);
    v20[461] = v20;
FuzzerInjectionPoint(19);
    return f2;
FuzzerInjectionPoint(20);
}
FuzzerInjectionPoint(21);
f2(f2(f2, v0, v0), f2, v1);
FuzzerInjectionPoint(22);
%OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(23);
f2(v0, v0, v1);