
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [10000,536870912,-636121154,-43364,64715,-536870912,268435440,-1095841675,-40870,1550291021];
FuzzerInjectionPoint(2);
const v1 = [-43777,-64274,-1073741824,1073741825,-256,-1329156219,-29398];
FuzzerInjectionPoint(3);
const v2 = [-18449,37698,-3855];
FuzzerInjectionPoint(4);
function f3(a4, a5, a6, a7) {
FuzzerInjectionPoint(5);
    a7[1] = a7;
FuzzerInjectionPoint(6);
    const v11 = {

        set g(a9) {
FuzzerInjectionPoint(8);
            const v10 = %WasmStruct();
FuzzerInjectionPoint(9);
            v2.toString = v10;
FuzzerInjectionPoint(10);
        },

        __proto__: v2,

    };
FuzzerInjectionPoint(13);
    v11.g = v11;
FuzzerInjectionPoint(14);
    return a5;
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
f3(v2, v0, v1, v2);
FuzzerInjectionPoint(17);
f3(v0, v2, v0, v0);
FuzzerInjectionPoint(18);
f3(v2, v2, v2, v1);