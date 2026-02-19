
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = [449.38450831539944,-1000000000.0,59.53626402819964,3.0,-1e-15,209053.91153648333];
FuzzerInjectionPoint(2);
function f3() {
FuzzerInjectionPoint(3);
    let v4 = -663532.7850352083;
FuzzerInjectionPoint(4);
    class C5 {

    }
FuzzerInjectionPoint(6);
    function f7(a8) {
FuzzerInjectionPoint(7);
        Object.defineProperty(Int32Array, 11, { writable: true, configurable: true, value: C5 });
FuzzerInjectionPoint(8);
        Int32Array[11] = Array;
FuzzerInjectionPoint(9);
        Int32Array[11] **= 256;
FuzzerInjectionPoint(10);
        return Array;
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    f7();
FuzzerInjectionPoint(13);
    f7();
FuzzerInjectionPoint(14);
    %OptimizeFunctionOnNextCall(f7);
FuzzerInjectionPoint(15);
    f7();
FuzzerInjectionPoint(16);
    v4++;
FuzzerInjectionPoint(17);
    const v15 = -v4;
FuzzerInjectionPoint(18);
    const v22 = {

        3735770665: v4,

        n(a17, a18, a19, a20) {
FuzzerInjectionPoint(21);
            v2.splice(v15);
FuzzerInjectionPoint(22);
            return 1711;
FuzzerInjectionPoint(23);
        },

        [990]: 990,

        [990]: 1711,

        h: v2,

        __proto__: v2,

    };
FuzzerInjectionPoint(29);
}
FuzzerInjectionPoint(30);
f3();
FuzzerInjectionPoint(31);
f3();
FuzzerInjectionPoint(32);
%OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(33);
f3();